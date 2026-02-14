import { createContext, useContext, useReducer, useEffect } from 'react';

const AppContext = createContext();

const defaultState = {
    theme: 'dark',
    user: { name: 'BCS Aspirant', email: '', avatar: null, loggedIn: false },
    completedVideos: {},
    watchProgress: {},
    studyStreak: { current: 0, lastDate: null, best: 0 },
    studySessions: [],
    pomodoroSettings: { work: 25, break_: 5, longBreak: 15 },
    subjectPlaylists: {},
    youtubeApiKey: '',
    studySchedule: [],
    weeklyData: [
        { day: 'Sat', videos: 0 },
        { day: 'Sun', videos: 0 },
        { day: 'Mon', videos: 0 },
        { day: 'Tue', videos: 0 },
        { day: 'Wed', videos: 0 },
        { day: 'Thu', videos: 0 },
        { day: 'Fri', videos: 0 },
    ],
};

const getInitialState = () => {
    try {
        const saved = localStorage.getItem('bcs-hub-state');
        if (saved) {
            const parsed = JSON.parse(saved);
            // Migrate old importedPlaylists to subjectPlaylists
            if (parsed.importedPlaylists && !parsed.subjectPlaylists) {
                parsed.subjectPlaylists = {};
                delete parsed.importedPlaylists;
            }
            return { ...defaultState, ...parsed };
        }
    } catch (e) { /* ignore */ }
    return defaultState;
};

function appReducer(state, action) {
    switch (action.type) {
        case 'TOGGLE_THEME':
            return { ...state, theme: state.theme === 'dark' ? 'light' : 'dark' };
        case 'TOGGLE_VIDEO_COMPLETE': {
            const key = action.payload;
            const completed = { ...state.completedVideos };
            if (completed[key]) delete completed[key];
            else completed[key] = Date.now();
            const today = new Date().toLocaleDateString('en-US', { weekday: 'short' });
            const dayMap = { Sat: 0, Sun: 1, Mon: 2, Tue: 3, Wed: 4, Thu: 5, Fri: 6 };
            const weeklyData = [...state.weeklyData];
            if (dayMap[today] !== undefined) {
                const completedToday = Object.values(completed).filter(ts => {
                    const d = new Date(ts);
                    const n = new Date();
                    return d.toDateString() === n.toDateString();
                }).length;
                weeklyData[dayMap[today]] = { ...weeklyData[dayMap[today]], videos: completedToday };
            }
            const todayStr = new Date().toDateString();
            let streak = { ...state.studyStreak };
            if (streak.lastDate !== todayStr) {
                const yesterday = new Date();
                yesterday.setDate(yesterday.getDate() - 1);
                if (streak.lastDate === yesterday.toDateString()) {
                    streak = { current: streak.current + 1, lastDate: todayStr, best: Math.max(streak.best, streak.current + 1) };
                } else {
                    streak = { current: 1, lastDate: todayStr, best: Math.max(streak.best, 1) };
                }
            }
            return { ...state, completedVideos: completed, weeklyData, studyStreak: streak };
        }
        case 'SET_WATCH_PROGRESS':
            return { ...state, watchProgress: { ...state.watchProgress, [action.payload.id]: action.payload.progress } };
        case 'ADD_STUDY_SESSION':
            return { ...state, studySessions: [...state.studySessions, action.payload] };
        case 'SET_YOUTUBE_API_KEY':
            return { ...state, youtubeApiKey: action.payload };
        case 'IMPORT_SUBJECT_PLAYLIST': {
            const { subjectId, playlist } = action.payload;
            const existing = state.subjectPlaylists[subjectId] || [];
            return {
                ...state,
                subjectPlaylists: {
                    ...state.subjectPlaylists,
                    [subjectId]: [...existing, playlist],
                },
            };
        }
        case 'DELETE_SUBJECT_PLAYLIST': {
            const { subjectId, playlistId } = action.payload;
            const existing = state.subjectPlaylists[subjectId] || [];
            return {
                ...state,
                subjectPlaylists: {
                    ...state.subjectPlaylists,
                    [subjectId]: existing.filter(p => p.id !== playlistId),
                },
            };
        }
        case 'SET_USER':
            return { ...state, user: { ...state.user, ...action.payload } };
        case 'LOGIN':
            return { ...state, user: { ...action.payload, loggedIn: true } };
        case 'LOGOUT':
            return { ...state, user: { ...defaultState.user } };
        default:
            return state;
    }
}

export function AppProvider({ children }) {
    const [state, dispatch] = useReducer(appReducer, null, getInitialState);

    useEffect(() => {
        localStorage.setItem('bcs-hub-state', JSON.stringify(state));
    }, [state]);

    useEffect(() => {
        document.documentElement.classList.toggle('dark', state.theme === 'dark');
    }, [state.theme]);

    return (
        <AppContext.Provider value={{ state, dispatch }}>
            {children}
        </AppContext.Provider>
    );
}

export function useApp() {
    const ctx = useContext(AppContext);
    if (!ctx) throw new Error('useApp must be used within AppProvider');
    return ctx;
}

export default AppContext;
