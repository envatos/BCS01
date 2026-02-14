import { useApp } from '../../context/AppContext';
import subjects from '../../data/subjects';
import { getRecentlyWatched } from '../../utils/helpers';
import { FaPlay } from 'react-icons/fa6';

export default function RecentlyWatched() {
    const { state } = useApp();
    const isDark = state.theme === 'dark';
    const recent = getRecentlyWatched(state.completedVideos, subjects, state.subjectPlaylists, 6);

    if (recent.length === 0) {
        return (
            <div className={`rounded-2xl p-6 ${isDark ? 'bg-surface-card border border-white/5' : 'bg-white border border-gray-200'} card-shadow`}>
                <h3 className={`text-sm font-semibold mb-4 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Recently Watched</h3>
                <div className="flex flex-col items-center justify-center py-8 text-center">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 flex items-center justify-center mb-3">
                        <FaPlay className="text-primary-400" />
                    </div>
                    <p className={`text-sm ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>No videos watched yet</p>
                    <p className={`text-xs mt-1 ${isDark ? 'text-gray-600' : 'text-gray-300'}`}>Start learning to see your progress here!</p>
                </div>
            </div>
        );
    }

    return (
        <div className={`rounded-2xl p-6 ${isDark ? 'bg-surface-card border border-white/5' : 'bg-white border border-gray-200'} card-shadow`}>
            <h3 className={`text-sm font-semibold mb-4 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Recently Watched</h3>
            <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2">
                {recent.map((video) => (
                    <div key={video.id} className={`flex-shrink-0 w-48 rounded-xl overflow-hidden ${isDark ? 'bg-white/5' : 'bg-gray-50'}`}>
                        <div className="relative">
                            <img src={video.thumbnail} alt={video.title} className="w-full h-24 object-cover" />
                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                                <FaPlay className="text-white text-sm" />
                            </div>
                        </div>
                        <div className="p-2.5">
                            <p className={`text-xs font-medium line-clamp-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{video.title}</p>
                            <p className={`text-xs mt-1 ${isDark ? 'text-gray-600' : 'text-gray-400'}`}>{video.subjectName}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
