import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { getSubjectProgress, formatDuration } from '../../utils/helpers';
import { FaPlay, FaVideo } from 'react-icons/fa6';

export default function SubjectCard({ subject, index }) {
    const { state } = useApp();
    const isDark = state.theme === 'dark';
    const navigate = useNavigate();
    const progress = getSubjectProgress(state.completedVideos, subject, state.subjectPlaylists);

    let totalVideos = 0;
    let totalDuration = 0;
    subject.topics.forEach(t => {
        t.playlists.forEach(p => {
            totalVideos += p.videos.length;
            totalDuration += p.totalDuration;
        });
    });
    // Include imported playlists
    const imported = state.subjectPlaylists?.[subject.id] || [];
    imported.forEach(p => {
        totalVideos += p.videos.length;
        totalDuration += p.totalDuration;
    });

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.07, duration: 0.4 }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            onClick={() => navigate(`/subjects/${subject.id}`)}
            className={`cursor-pointer rounded-2xl overflow-hidden ${isDark ? 'bg-surface-card border border-white/5 hover:border-white/10' : 'bg-white border border-gray-200 hover:border-gray-300'} card-shadow hover:card-shadow-lg transition-all`}
        >
            {/* Gradient top bar */}
            <div className={`h-2 bg-gradient-to-r ${subject.gradient}`} />

            <div className="p-5">
                {/* Icon + Name */}
                <div className="flex items-start gap-3 mb-4">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center shadow-lg" style={{ backgroundColor: subject.color + '20' }}>
                        <span style={{ color: subject.color }} className="text-xl font-bold">{subject.shortName.charAt(0)}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                        <h3 className={`font-bold text-base ${isDark ? 'text-white' : 'text-gray-900'}`}>{subject.name}</h3>
                        <p className={`text-xs mt-0.5 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                            {totalVideos > 0
                                ? `${imported.length + subject.topics.reduce((a, t) => a + t.playlists.length, 0)} playlists · ${totalVideos} videos`
                                : 'No playlists yet — tap to import'
                            }
                        </p>
                    </div>
                </div>

                {/* Stats row */}
                {totalVideos > 0 && (
                    <div className="flex items-center gap-4 mb-4">
                        <div className="flex items-center gap-1.5">
                            <FaVideo className={`text-xs ${isDark ? 'text-gray-600' : 'text-gray-300'}`} />
                            <span className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{totalVideos} videos</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <FaPlay className={`text-xs ${isDark ? 'text-gray-600' : 'text-gray-300'}`} />
                            <span className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{formatDuration(totalDuration)}</span>
                        </div>
                    </div>
                )}

                {/* Progress bar */}
                <div>
                    <div className="flex items-center justify-between mb-1.5">
                        <span className={`text-xs font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Progress</span>
                        <span className="text-xs font-bold" style={{ color: subject.color }}>{progress}%</span>
                    </div>
                    <div className={`w-full h-2 rounded-full ${isDark ? 'bg-white/5' : 'bg-gray-100'}`}>
                        <motion.div
                            className="h-full rounded-full"
                            style={{ backgroundColor: subject.color }}
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                            transition={{ duration: 1, delay: index * 0.07 }}
                        />
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
