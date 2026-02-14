import { motion } from 'framer-motion';
import { FaPlay, FaCheck, FaArrowUpRightFromSquare } from 'react-icons/fa6';
import { useApp } from '../../context/AppContext';
import { formatDuration } from '../../utils/helpers';

export default function VideoCard({ video, index, subjectColor }) {
    const { state, dispatch } = useApp();
    const isDark = state.theme === 'dark';
    const isCompleted = !!state.completedVideos[video.id];

    const handleToggleComplete = (e) => {
        e.stopPropagation();
        dispatch({ type: 'TOGGLE_VIDEO_COMPLETE', payload: video.id });
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.04 }}
            className={`group rounded-xl overflow-hidden transition-all hover:scale-[1.02]
        ${isDark
                    ? `bg-surface-darker border ${isCompleted ? 'border-green-500/30' : 'border-white/5 hover:border-white/10'}`
                    : `bg-white border ${isCompleted ? 'border-green-500/30' : 'border-gray-200 hover:border-gray-300'}`
                }`}
        >
            {/* Thumbnail */}
            <div className="relative aspect-video">
                <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <a
                        href={video.youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-colors"
                    >
                        <FaPlay className="text-white text-lg ml-0.5" />
                    </a>
                </div>
                {/* Duration badge */}
                <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded-md bg-black/80 text-white text-[10px] font-medium">
                    {formatDuration(video.duration)}
                </div>
                {/* Completed badge */}
                {isCompleted && (
                    <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-green-500 flex items-center justify-center shadow-lg">
                        <FaCheck className="text-white text-[10px]" />
                    </div>
                )}
            </div>

            {/* Details */}
            <div className="p-3">
                <h4 className={`text-xs font-medium line-clamp-2 mb-2 ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>
                    {video.title}
                </h4>
                <div className="flex items-center gap-2">
                    <button
                        onClick={handleToggleComplete}
                        className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[10px] font-medium transition-all
              ${isCompleted
                                ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                                : isDark
                                    ? 'bg-white/5 text-gray-400 border border-white/10 hover:border-primary-500/30'
                                    : 'bg-gray-100 text-gray-500 border border-gray-200 hover:border-primary-500/30'
                            }`}
                    >
                        <div className={`w-3.5 h-3.5 rounded border flex items-center justify-center
              ${isCompleted ? 'bg-green-500 border-green-500' : isDark ? 'border-gray-600' : 'border-gray-300'}`}>
                            {isCompleted && <FaCheck className="text-white text-[7px]" />}
                        </div>
                        {isCompleted ? 'Done' : 'Mark Done'}
                    </button>
                    <a
                        href={video.youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[10px] font-medium transition-all
              ${isDark ? 'bg-white/5 text-gray-400 border border-white/10 hover:text-red-400' : 'bg-gray-100 text-gray-500 border border-gray-200 hover:text-red-500'}`}
                    >
                        <FaArrowUpRightFromSquare className="text-[8px]" /> YouTube
                    </a>
                </div>
            </div>
        </motion.div>
    );
}
