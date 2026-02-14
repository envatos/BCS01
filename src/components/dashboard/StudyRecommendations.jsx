import { useApp } from '../../context/AppContext';
import subjects from '../../data/subjects';
import { getLeastStudiedSubjects } from '../../utils/helpers';
import { FaLightbulb, FaArrowRight } from 'react-icons/fa6';
import { useNavigate } from 'react-router-dom';

export default function StudyRecommendations() {
    const { state } = useApp();
    const isDark = state.theme === 'dark';
    const navigate = useNavigate();
    const leastStudied = getLeastStudiedSubjects(state.completedVideos, subjects, state.subjectPlaylists);

    return (
        <div className={`rounded-2xl p-6 ${isDark ? 'bg-surface-card border border-white/5' : 'bg-white border border-gray-200'} card-shadow`}>
            <div className="flex items-center gap-2 mb-4">
                <FaLightbulb className="text-yellow-400" />
                <h3 className={`text-sm font-semibold ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Recommended for You</h3>
            </div>
            <div className="space-y-3">
                {leastStudied.map((subject) => (
                    <button
                        key={subject.id}
                        onClick={() => navigate(`/subjects/${subject.id}`)}
                        className={`w-full flex items-center gap-3 p-3 rounded-xl transition-colors text-left
              ${isDark ? 'hover:bg-white/5' : 'hover:bg-gray-50'}`}
                    >
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: subject.color + '20' }}>
                            <span style={{ color: subject.color }} className="font-bold text-sm">{subject.shortName.charAt(0)}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className={`text-sm font-medium ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>{subject.shortName}</p>
                            <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>{subject.progress}% complete — needs attention</p>
                        </div>
                        <FaArrowRight className={`text-xs ${isDark ? 'text-gray-600' : 'text-gray-300'}`} />
                    </button>
                ))}
            </div>
        </div>
    );
}
