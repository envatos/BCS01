import { motion } from 'framer-motion';
import ProgressOverview from '../components/dashboard/ProgressOverview';
import StudyStreak from '../components/dashboard/StudyStreak';
import WeeklyChart from '../components/dashboard/WeeklyChart';
import RecentlyWatched from '../components/dashboard/RecentlyWatched';
import SubjectProgressCards from '../components/dashboard/SubjectProgressCards';
import StudyRecommendations from '../components/dashboard/StudyRecommendations';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { FaArrowRight, FaCalendarDays } from 'react-icons/fa6';
import { generateStudySchedule } from '../utils/helpers';
import subjects from '../data/subjects';

export default function Dashboard() {
    const { state } = useApp();
    const isDark = state.theme === 'dark';
    const navigate = useNavigate();
    const schedule = generateStudySchedule(subjects);
    const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
    const todaySchedule = schedule.find(s => s.day === today);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
        >
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className={`text-2xl lg:text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        Welcome back, <span className="gradient-text">{state.user.name}</span> 👋
                    </h1>
                    <p className={`text-sm mt-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                        {todaySchedule ? `Today's focus: ${todaySchedule.subjects.join(' & ')}` : 'Let\'s continue your BCS preparation!'}
                    </p>
                </div>
                <button
                    onClick={() => navigate('/subjects')}
                    className="gradient-bg px-5 py-2.5 rounded-xl text-white text-sm font-medium flex items-center gap-2 hover:shadow-lg hover:shadow-primary-500/25 transition-all self-start"
                >
                    Continue Learning <FaArrowRight className="text-xs" />
                </button>
            </div>

            {/* Top row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <ProgressOverview />
                <StudyStreak />
                <div className={`rounded-2xl p-6 ${isDark ? 'bg-surface-card border border-white/5' : 'bg-white border border-gray-200'} card-shadow`}>
                    <div className="flex items-center gap-2 mb-4">
                        <FaCalendarDays className="text-primary-400" />
                        <h3 className={`text-sm font-semibold ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Today's Schedule</h3>
                    </div>
                    {todaySchedule ? (
                        <div className="space-y-3">
                            {todaySchedule.subjects.map((subj, i) => (
                                <div key={i} className={`p-3 rounded-xl ${isDark ? 'bg-white/5' : 'bg-gray-50'}`}>
                                    <p className={`text-sm font-medium ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>{subj}</p>
                                    <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>{todaySchedule.hours}h planned</p>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className={`text-sm ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>No schedule for today</p>
                    )}
                </div>
            </div>

            {/* Charts row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <WeeklyChart />
                <RecentlyWatched />
            </div>

            {/* Bottom row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <SubjectProgressCards />
                <StudyRecommendations />
            </div>
        </motion.div>
    );
}
