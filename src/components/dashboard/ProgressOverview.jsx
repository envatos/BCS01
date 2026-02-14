import { motion } from 'framer-motion';
import { useApp } from '../../context/AppContext';
import subjects from '../../data/subjects';
import { getOverallProgress, getTotalVideos } from '../../utils/helpers';

export default function ProgressOverview() {
    const { state } = useApp();
    const isDark = state.theme === 'dark';
    const progress = getOverallProgress(state.completedVideos, subjects, state.subjectPlaylists);
    const totalVideos = getTotalVideos(subjects, state.subjectPlaylists);
    const completedCount = Object.keys(state.completedVideos).length;
    const radius = 54;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (progress / 100) * circumference;

    return (
        <div className={`rounded-2xl p-6 ${isDark ? 'bg-surface-card border border-white/5' : 'bg-white border border-gray-200'} card-shadow`}>
            <h3 className={`text-sm font-semibold mb-4 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Overall Progress</h3>
            <div className="flex items-center gap-6">
                <div className="relative w-32 h-32 flex-shrink-0">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                        <circle cx="60" cy="60" r={radius} fill="none" stroke={isDark ? '#1e293b' : '#f1f5f9'} strokeWidth="10" />
                        <motion.circle
                            cx="60" cy="60" r={radius} fill="none"
                            stroke="url(#progressGrad)" strokeWidth="10" strokeLinecap="round"
                            strokeDasharray={circumference}
                            initial={{ strokeDashoffset: circumference }}
                            animate={{ strokeDashoffset }}
                            transition={{ duration: 1.5, ease: 'easeOut' }}
                        />
                        <defs>
                            <linearGradient id="progressGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" stopColor="#6366f1" />
                                <stop offset="100%" stopColor="#06b6d4" />
                            </linearGradient>
                        </defs>
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{progress}%</span>
                        <span className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>Complete</span>
                    </div>
                </div>
                <div className="space-y-3">
                    <div>
                        <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>Videos Completed</p>
                        <p className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{completedCount}<span className="text-sm font-normal text-gray-500">/{totalVideos}</span></p>
                    </div>
                    <div>
                        <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>Subjects</p>
                        <p className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{subjects.length}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
