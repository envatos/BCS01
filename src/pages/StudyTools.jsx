import { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { FaPlay, FaPause, FaRotateRight, FaForward, FaMugHot, FaBrain } from 'react-icons/fa6';
import { generateStudySchedule } from '../utils/helpers';
import subjects from '../data/subjects';

export default function StudyTools() {
    const { state, dispatch } = useApp();
    const isDark = state.theme === 'dark';

    // Pomodoro State
    const [mode, setMode] = useState('work'); // work, break, longBreak
    const [timeLeft, setTimeLeft] = useState(25 * 60);
    const [isRunning, setIsRunning] = useState(false);
    const [sessions, setSessions] = useState(0);
    const [focusMode, setFocusMode] = useState(false);
    const intervalRef = useRef(null);

    const modes = {
        work: { label: 'Focus', duration: 25 * 60, color: '#6366f1', icon: FaBrain },
        break_: { label: 'Break', duration: 5 * 60, color: '#06b6d4', icon: FaMugHot },
        longBreak: { label: 'Long Break', duration: 15 * 60, color: '#10b981', icon: FaMugHot },
    };

    const currentMode = modes[mode] || modes.work;

    useEffect(() => {
        if (isRunning && timeLeft > 0) {
            intervalRef.current = setInterval(() => setTimeLeft(t => t - 1), 1000);
        } else if (timeLeft === 0) {
            clearInterval(intervalRef.current);
            setIsRunning(false);
            if (mode === 'work') {
                const newSessions = sessions + 1;
                setSessions(newSessions);
                dispatch({ type: 'ADD_STUDY_SESSION', payload: { date: new Date().toISOString(), duration: 25 } });
                if (newSessions % 4 === 0) {
                    setMode('longBreak');
                    setTimeLeft(15 * 60);
                } else {
                    setMode('break_');
                    setTimeLeft(5 * 60);
                }
            } else {
                setMode('work');
                setTimeLeft(25 * 60);
            }
        }
        return () => clearInterval(intervalRef.current);
    }, [isRunning, timeLeft]);

    const toggleTimer = () => setIsRunning(!isRunning);
    const resetTimer = () => {
        setIsRunning(false);
        setTimeLeft(mode === 'work' ? 25 * 60 : mode === 'break_' ? 5 * 60 : 15 * 60);
    };
    const skipMode = () => {
        setIsRunning(false);
        if (mode === 'work') {
            setMode('break_');
            setTimeLeft(5 * 60);
        } else {
            setMode('work');
            setTimeLeft(25 * 60);
        }
    };

    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    const progress = 1 - timeLeft / (mode === 'work' ? 25 * 60 : mode === 'break_' ? 5 * 60 : 15 * 60);
    const radius = 90;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference * (1 - progress);

    const schedule = generateStudySchedule(subjects);

    if (focusMode) {
        return (
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="fixed inset-0 z-50 bg-surface-darker flex flex-col items-center justify-center"
            >
                <button onClick={() => setFocusMode(false)} className="absolute top-6 right-6 text-gray-500 hover:text-white text-sm">
                    Exit Focus Mode ×
                </button>
                <div className="relative w-64 h-64 mb-8">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 200 200">
                        <circle cx="100" cy="100" r={radius} fill="none" stroke="#1e293b" strokeWidth="8" />
                        <circle cx="100" cy="100" r={radius} fill="none" stroke={currentMode.color} strokeWidth="8" strokeLinecap="round"
                            strokeDasharray={circumference} strokeDashoffset={strokeDashoffset} style={{ transition: 'stroke-dashoffset 1s linear' }} />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <p className="text-6xl font-bold text-white font-mono">{String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}</p>
                        <p className="text-gray-500 text-sm mt-2">{currentMode.label} Session</p>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <button onClick={resetTimer} className="p-3 rounded-xl bg-white/5 text-gray-400 hover:text-white">
                        <FaRotateRight />
                    </button>
                    <button onClick={toggleTimer} className="w-16 h-16 rounded-full flex items-center justify-center text-white shadow-lg" style={{ backgroundColor: currentMode.color }}>
                        {isRunning ? <FaPause size={20} /> : <FaPlay size={20} className="ml-1" />}
                    </button>
                    <button onClick={skipMode} className="p-3 rounded-xl bg-white/5 text-gray-400 hover:text-white">
                        <FaForward />
                    </button>
                </div>
            </motion.div>
        );
    }

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <div>
                <h1 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Study Tools</h1>
                <p className={`text-sm mt-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Boost your productivity with smart study features</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Pomodoro Timer */}
                <div className={`rounded-2xl p-6 ${isDark ? 'bg-surface-card border border-white/5' : 'bg-white border border-gray-200'} card-shadow`}>
                    <div className="flex items-center justify-between mb-6">
                        <h3 className={`text-sm font-semibold ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Pomodoro Timer</h3>
                        <button
                            onClick={() => setFocusMode(true)}
                            className="text-xs text-primary-400 hover:text-primary-300 font-medium"
                        >
                            Focus Mode →
                        </button>
                    </div>

                    {/* Mode selector */}
                    <div className="flex gap-2 mb-6">
                        {Object.entries(modes).map(([key, m]) => (
                            <button
                                key={key}
                                onClick={() => { setMode(key); setIsRunning(false); setTimeLeft(m.duration); }}
                                className={`flex-1 py-2 rounded-xl text-xs font-medium transition-all
                  ${mode === key ? 'text-white shadow-lg' : isDark ? 'bg-white/5 text-gray-400' : 'bg-gray-100 text-gray-500'}`}
                                style={mode === key ? { backgroundColor: m.color } : {}}
                            >
                                {m.label}
                            </button>
                        ))}
                    </div>

                    {/* Timer display */}
                    <div className="flex justify-center mb-6">
                        <div className="relative w-48 h-48">
                            <svg className="w-full h-full -rotate-90" viewBox="0 0 200 200">
                                <circle cx="100" cy="100" r={radius} fill="none" stroke={isDark ? '#1e293b' : '#f1f5f9'} strokeWidth="8" />
                                <circle cx="100" cy="100" r={radius} fill="none" stroke={currentMode.color} strokeWidth="8" strokeLinecap="round"
                                    strokeDasharray={circumference} strokeDashoffset={strokeDashoffset} style={{ transition: 'stroke-dashoffset 1s linear' }} />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <p className={`text-4xl font-bold font-mono ${isDark ? 'text-white' : 'text-gray-900'}`}>
                                    {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
                                </p>
                                <p className={`text-xs mt-1 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>{currentMode.label}</p>
                            </div>
                        </div>
                    </div>

                    {/* Controls */}
                    <div className="flex items-center justify-center gap-4">
                        <button onClick={resetTimer} className={`p-3 rounded-xl ${isDark ? 'bg-white/5 text-gray-400 hover:text-white' : 'bg-gray-100 text-gray-500 hover:text-gray-900'} transition-colors`}>
                            <FaRotateRight />
                        </button>
                        <button
                            onClick={toggleTimer}
                            className="w-14 h-14 rounded-full flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-all"
                            style={{ backgroundColor: currentMode.color }}
                        >
                            {isRunning ? <FaPause size={18} /> : <FaPlay size={18} className="ml-0.5" />}
                        </button>
                        <button onClick={skipMode} className={`p-3 rounded-xl ${isDark ? 'bg-white/5 text-gray-400 hover:text-white' : 'bg-gray-100 text-gray-500 hover:text-gray-900'} transition-colors`}>
                            <FaForward />
                        </button>
                    </div>

                    <div className="text-center mt-4">
                        <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>Sessions completed today: {sessions}</p>
                    </div>
                </div>

                {/* Study Schedule */}
                <div className={`rounded-2xl p-6 ${isDark ? 'bg-surface-card border border-white/5' : 'bg-white border border-gray-200'} card-shadow`}>
                    <h3 className={`text-sm font-semibold mb-4 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Weekly Study Plan</h3>
                    <div className="space-y-2">
                        {schedule.map((day, i) => {
                            const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
                            const isToday = day.day === today;
                            return (
                                <motion.div
                                    key={day.day}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.05 }}
                                    className={`flex items-center gap-3 p-3 rounded-xl transition-colors
                    ${isToday
                                            ? 'gradient-bg text-white'
                                            : isDark ? 'bg-white/[0.03] hover:bg-white/5' : 'bg-gray-50 hover:bg-gray-100'
                                        }`}
                                >
                                    <div className={`w-10 text-xs font-bold ${isToday ? 'text-white' : isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                                        {day.day.slice(0, 3)}
                                    </div>
                                    <div className="flex-1">
                                        <p className={`text-xs font-medium ${isToday ? 'text-white' : isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                                            {day.subjects.join(' • ')}
                                        </p>
                                    </div>
                                    <span className={`text-xs ${isToday ? 'text-white/70' : isDark ? 'text-gray-600' : 'text-gray-400'}`}>{day.hours}h</span>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
