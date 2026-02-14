import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useApp } from '../../context/AppContext';
import subjects from '../../data/subjects';
import { getSubjectProgress } from '../../utils/helpers';
import { subjectIcons } from '../../data/subjects';

export default function SubjectProgressCards() {
    const { state } = useApp();
    const isDark = state.theme === 'dark';
    const navigate = useNavigate();

    return (
        <div className={`rounded-2xl p-6 ${isDark ? 'bg-surface-card border border-white/5' : 'bg-white border border-gray-200'} card-shadow`}>
            <div className="flex items-center justify-between mb-4">
                <h3 className={`text-sm font-semibold ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Subject Progress</h3>
                <button onClick={() => navigate('/subjects')} className="text-xs text-primary-400 hover:text-primary-300 font-medium">View All →</button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {subjects.map((subject, i) => {
                    const progress = getSubjectProgress(state.completedVideos, subject, state.subjectPlaylists);
                    return (
                        <motion.button
                            key={subject.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.05 }}
                            onClick={() => navigate(`/subjects/${subject.id}`)}
                            className={`p-3 rounded-xl text-left transition-all hover:scale-[1.02] ${isDark ? 'bg-white/5 hover:bg-white/10 border border-white/5' : 'bg-gray-50 hover:bg-gray-100 border border-gray-200'}`}
                        >
                            <div className="flex items-center gap-2 mb-2">
                                <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ backgroundColor: subject.color + '20' }}>
                                    <span style={{ color: subject.color }} className="text-xs">●</span>
                                </div>
                                <span className={`text-xs font-medium truncate ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{subject.shortName}</span>
                            </div>
                            <div className={`w-full h-1.5 rounded-full ${isDark ? 'bg-white/5' : 'bg-gray-200'}`}>
                                <motion.div
                                    className="h-full rounded-full"
                                    style={{ backgroundColor: subject.color }}
                                    initial={{ width: 0 }}
                                    animate={{ width: `${progress}%` }}
                                    transition={{ duration: 1, delay: i * 0.05 }}
                                />
                            </div>
                            <p className={`text-xs mt-1 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>{progress}%</p>
                        </motion.button>
                    );
                })}
            </div>
        </div>
    );
}
