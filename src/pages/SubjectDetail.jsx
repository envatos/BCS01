import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import subjects from '../data/subjects';
import TopicSection from '../components/subjects/TopicSection';
import ImportPlaylist from '../components/playlist/ImportPlaylist';
import { getSubjectProgress, formatDuration } from '../utils/helpers';
import { FaArrowLeft, FaVideo, FaClock, FaChartLine, FaDownload, FaPlus } from 'react-icons/fa6';

export default function SubjectDetail() {
    const { subjectId } = useParams();
    const { state } = useApp();
    const isDark = state.theme === 'dark';
    const navigate = useNavigate();
    const subject = subjects.find(s => s.id === subjectId);
    const [showImport, setShowImport] = useState(false);

    if (!subject) {
        return (
            <div className="text-center py-20">
                <p className={`text-lg ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Subject not found</p>
                <button onClick={() => navigate('/subjects')} className="mt-4 text-primary-400 text-sm">← Back to subjects</button>
            </div>
        );
    }

    // Merge imported playlists into the subject data
    const importedPlaylists = state.subjectPlaylists[subjectId] || [];
    const mergedSubject = {
        ...subject,
        topics: [
            ...subject.topics,
            ...(importedPlaylists.length > 0
                ? [{
                    id: `${subjectId}-imported`,
                    title: 'Imported Playlists',
                    playlists: importedPlaylists,
                }]
                : []),
        ],
    };

    const progress = getSubjectProgress(state.completedVideos, mergedSubject);
    let totalVideos = 0, totalDuration = 0, completedCount = 0;
    mergedSubject.topics.forEach(t => {
        t.playlists.forEach(p => {
            p.videos.forEach(v => {
                totalVideos++;
                totalDuration += v.duration;
                if (state.completedVideos[v.id]) completedCount++;
            });
        });
    });

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            {/* Back + Header */}
            <button onClick={() => navigate('/subjects')} className={`flex items-center gap-2 text-sm ${isDark ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-900'} transition-colors`}>
                <FaArrowLeft className="text-xs" /> Back to Subjects
            </button>

            <div className={`rounded-2xl p-6 ${isDark ? 'bg-surface-card border border-white/5' : 'bg-white border border-gray-200'} card-shadow`}>
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg" style={{ backgroundColor: subject.color + '20' }}>
                        <span style={{ color: subject.color }} className="text-2xl font-bold">{subject.shortName.charAt(0)}</span>
                    </div>
                    <div className="flex-1">
                        <h1 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{subject.name}</h1>
                        <div className="flex flex-wrap items-center gap-4 mt-2">
                            <div className="flex items-center gap-1.5">
                                <FaVideo className="text-xs text-primary-400" />
                                <span className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{totalVideos} videos</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <FaClock className="text-xs text-accent-400" />
                                <span className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{formatDuration(totalDuration)}</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <FaChartLine className="text-xs text-green-400" />
                                <span className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{completedCount}/{totalVideos} completed</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => setShowImport(true)}
                            className="gradient-bg px-4 py-2.5 rounded-xl text-white text-sm font-medium flex items-center gap-2 hover:shadow-lg hover:shadow-primary-500/25 transition-all"
                        >
                            <FaPlus className="text-xs" /> Import Playlist
                        </button>
                        {totalVideos > 0 && (
                            <div className="text-right">
                                <p className="text-2xl font-bold" style={{ color: subject.color }}>{progress}%</p>
                                <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>Complete</p>
                            </div>
                        )}
                    </div>
                </div>
                {totalVideos > 0 && (
                    <div className="mt-4">
                        <div className={`w-full h-2 rounded-full ${isDark ? 'bg-white/5' : 'bg-gray-100'}`}>
                            <motion.div
                                className="h-full rounded-full"
                                style={{ backgroundColor: subject.color }}
                                initial={{ width: 0 }}
                                animate={{ width: `${progress}%` }}
                                transition={{ duration: 1 }}
                            />
                        </div>
                    </div>
                )}
            </div>

            {/* Topics / Playlists */}
            {mergedSubject.topics.length > 0 ? (
                <div className="space-y-4">
                    {mergedSubject.topics.map((topic) => (
                        <TopicSection key={topic.id} topic={topic} subjectColor={subject.color} subjectId={subjectId} />
                    ))}
                </div>
            ) : (
                <div className={`rounded-2xl p-12 text-center ${isDark ? 'bg-surface-card border border-white/5' : 'bg-white border border-gray-200'} card-shadow`}>
                    <div className="w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center" style={{ backgroundColor: subject.color + '15' }}>
                        <FaDownload className="text-2xl" style={{ color: subject.color }} />
                    </div>
                    <h3 className={`text-lg font-semibold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>No playlists yet</h3>
                    <p className={`text-sm mb-6 max-w-md mx-auto ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                        Import a YouTube playlist to start studying {subject.name}. All videos will appear here with progress tracking.
                    </p>
                    <button
                        onClick={() => setShowImport(true)}
                        className="gradient-bg px-6 py-3 rounded-xl text-white text-sm font-medium inline-flex items-center gap-2 hover:shadow-lg hover:shadow-primary-500/25 transition-all"
                    >
                        <FaPlus className="text-xs" /> Import Your First Playlist
                    </button>
                </div>
            )}

            {/* Import modal */}
            {showImport && (
                <ImportPlaylist
                    onClose={() => setShowImport(false)}
                    subjectId={subjectId}
                    subjectName={subject.name}
                    subjectColor={subject.color}
                />
            )}
        </motion.div>
    );
}
