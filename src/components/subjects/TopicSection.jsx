import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronDown, FaVideo, FaClock, FaTrash } from 'react-icons/fa6';
import { useApp } from '../../context/AppContext';
import { formatDuration, getCompletionPercent } from '../../utils/helpers';
import VideoCard from '../playlist/VideoCard';

export default function TopicSection({ topic, subjectColor, subjectId }) {
    const [isOpen, setIsOpen] = useState(true);
    const { state, dispatch } = useApp();
    const isDark = state.theme === 'dark';

    const handleDeletePlaylist = (playlistId, e) => {
        e.stopPropagation();
        if (confirm('Delete this playlist? Your progress data will be preserved.')) {
            dispatch({ type: 'DELETE_SUBJECT_PLAYLIST', payload: { subjectId, playlistId } });
        }
    };

    return (
        <div className={`rounded-2xl overflow-hidden ${isDark ? 'bg-surface-card border border-white/5' : 'bg-white border border-gray-200'} card-shadow`}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`w-full flex items-center justify-between p-5 text-left transition-colors
          ${isDark ? 'hover:bg-white/5' : 'hover:bg-gray-50'}`}
            >
                <div className="flex items-center gap-3">
                    <div className="w-1 h-8 rounded-full" style={{ backgroundColor: subjectColor }} />
                    <div>
                        <h3 className={`font-semibold text-base ${isDark ? 'text-white' : 'text-gray-900'}`}>{topic.title}</h3>
                        <p className={`text-xs mt-0.5 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                            {topic.playlists.length} playlist{topic.playlists.length > 1 ? 's' : ''}
                        </p>
                    </div>
                </div>
                <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
                    <FaChevronDown className={`${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
                </motion.div>
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                    >
                        <div className="px-5 pb-5 space-y-4">
                            {topic.playlists.map((playlist) => {
                                const videoIds = playlist.videos.map(v => v.id);
                                const progress = getCompletionPercent(state.completedVideos, videoIds);
                                const isImported = playlist.id.startsWith('imported-');

                                return (
                                    <div key={playlist.id} className={`rounded-xl p-4 ${isDark ? 'bg-white/[0.03] border border-white/5' : 'bg-gray-50 border border-gray-100'}`}>
                                        {/* Playlist header */}
                                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                                            <div className="flex-1 min-w-0">
                                                <h4 className={`font-semibold text-sm ${isDark ? 'text-white' : 'text-gray-900'}`}>{playlist.title}</h4>
                                                <p className={`text-xs mt-0.5 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>by {playlist.instructor}</p>
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <div className="flex items-center gap-1.5">
                                                    <FaVideo className="text-xs text-primary-400" />
                                                    <span className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{playlist.videos.length} videos</span>
                                                </div>
                                                <div className="flex items-center gap-1.5">
                                                    <FaClock className="text-xs text-accent-400" />
                                                    <span className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{formatDuration(playlist.totalDuration)}</span>
                                                </div>
                                                {isImported && subjectId && (
                                                    <button
                                                        onClick={(e) => handleDeletePlaylist(playlist.id, e)}
                                                        className={`p-1.5 rounded-lg transition-colors ${isDark ? 'text-gray-600 hover:text-red-400 hover:bg-red-500/10' : 'text-gray-400 hover:text-red-500 hover:bg-red-50'}`}
                                                        title="Delete playlist"
                                                    >
                                                        <FaTrash className="text-xs" />
                                                    </button>
                                                )}
                                            </div>
                                        </div>

                                        {/* Progress bar */}
                                        <div className="mb-4">
                                            <div className="flex items-center justify-between mb-1">
                                                <span className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>Progress</span>
                                                <span className="text-xs font-bold" style={{ color: subjectColor }}>{progress}%</span>
                                            </div>
                                            <div className={`w-full h-1.5 rounded-full ${isDark ? 'bg-white/5' : 'bg-gray-200'}`}>
                                                <div className="h-full rounded-full transition-all duration-500" style={{ width: `${progress}%`, backgroundColor: subjectColor }} />
                                            </div>
                                        </div>

                                        {/* Video list */}
                                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                                            {playlist.videos.map((video, i) => (
                                                <VideoCard key={video.id} video={video} index={i} subjectColor={subjectColor} />
                                            ))}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
