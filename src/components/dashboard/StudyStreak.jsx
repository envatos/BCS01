import { FaFire } from 'react-icons/fa6';
import { motion } from 'framer-motion';
import { useApp } from '../../context/AppContext';

export default function StudyStreak() {
    const { state } = useApp();
    const isDark = state.theme === 'dark';
    const { current, best } = state.studyStreak;

    return (
        <div className={`rounded-2xl p-6 ${isDark ? 'bg-surface-card border border-white/5' : 'bg-white border border-gray-200'} card-shadow`}>
            <h3 className={`text-sm font-semibold mb-4 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Study Streak</h3>
            <div className="flex items-center gap-4">
                <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center shadow-lg shadow-orange-500/25"
                >
                    <FaFire className="text-white text-2xl" />
                </motion.div>
                <div>
                    <p className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{current} <span className="text-sm font-normal text-gray-500">days</span></p>
                    <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>Best: {best} days</p>
                </div>
            </div>
            <div className="mt-4 flex gap-1">
                {[...Array(7)].map((_, i) => (
                    <div
                        key={i}
                        className={`flex-1 h-2.5 rounded-full transition-colors ${i < current % 7
                            ? 'bg-gradient-to-r from-orange-500 to-red-500'
                            : isDark ? 'bg-white/5' : 'bg-gray-100'
                            }`}
                    />
                ))}
            </div>
            <p className={`mt-2 text-xs ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>Complete a video today to keep your streak!</p>
        </div>
    );
}
