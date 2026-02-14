import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaXmark, FaLink, FaSpinner, FaCheck, FaVideo, FaKey, FaTriangleExclamation, FaTrash } from 'react-icons/fa6';
import { useApp } from '../../context/AppContext';

function extractPlaylistId(url) {
    try {
        const u = new URL(url);
        return u.searchParams.get('list');
    } catch {
        const match = url.match(/[?&]list=([^&]+)/);
        return match ? match[1] : null;
    }
}

function parseDuration(iso) {
    const match = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
    if (!match) return 0;
    const h = parseInt(match[1] || 0);
    const m = parseInt(match[2] || 0);
    const s = parseInt(match[3] || 0);
    return h * 60 + m + (s >= 30 ? 1 : 0);
}

async function fetchPlaylistData(apiKey, playlistId) {
    const videos = [];
    let nextPageToken = '';
    let playlistTitle = '';

    // Fetch playlist metadata
    const plRes = await fetch(
        `https://www.googleapis.com/youtube/v3/playlists?part=snippet&id=${playlistId}&key=${apiKey}`
    );
    if (!plRes.ok) {
        const err = await plRes.json();
        throw new Error(err.error?.message || 'Failed to fetch playlist');
    }
    const plData = await plRes.json();
    if (plData.items && plData.items.length > 0) {
        playlistTitle = plData.items[0].snippet.title;
    }

    // Fetch all playlist items (paginated)
    do {
        const res = await fetch(
            `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&maxResults=50&playlistId=${playlistId}&pageToken=${nextPageToken}&key=${apiKey}`
        );
        if (!res.ok) {
            const err = await res.json();
            throw new Error(err.error?.message || 'Failed to fetch videos');
        }
        const data = await res.json();
        for (const item of data.items) {
            const snippet = item.snippet;
            if (snippet.title === 'Private video' || snippet.title === 'Deleted video') continue;
            videos.push({
                videoId: snippet.resourceId.videoId,
                title: snippet.title,
                thumbnail: snippet.thumbnails?.medium?.url || snippet.thumbnails?.default?.url || `https://i.ytimg.com/vi/${snippet.resourceId.videoId}/mqdefault.jpg`,
                position: snippet.position,
            });
        }
        nextPageToken = data.nextPageToken || '';
    } while (nextPageToken);

    // Fetch durations in batches of 50
    for (let i = 0; i < videos.length; i += 50) {
        const batch = videos.slice(i, i + 50);
        const ids = batch.map(v => v.videoId).join(',');
        const res = await fetch(
            `https://www.googleapis.com/youtube/v3/videos?part=contentDetails&id=${ids}&key=${apiKey}`
        );
        if (res.ok) {
            const data = await res.json();
            for (const item of data.items) {
                const video = videos.find(v => v.videoId === item.id);
                if (video) {
                    video.duration = parseDuration(item.contentDetails.duration);
                }
            }
        }
    }

    return {
        title: playlistTitle || 'Imported Playlist',
        videos: videos.sort((a, b) => a.position - b.position).map(v => ({
            id: `yt-${v.videoId}`,
            title: v.title,
            duration: v.duration || 0,
            thumbnail: v.thumbnail,
            youtubeUrl: `https://www.youtube.com/watch?v=${v.videoId}`,
        })),
    };
}

export default function ImportPlaylist({ onClose, subjectId, subjectName, subjectColor }) {
    const { state, dispatch } = useApp();
    const isDark = state.theme === 'dark';
    const [url, setUrl] = useState('');
    const [apiKey, setApiKey] = useState(state.youtubeApiKey || '');
    const [showApiKeyInput, setShowApiKeyInput] = useState(!state.youtubeApiKey);
    const [loading, setLoading] = useState(false);
    const [imported, setImported] = useState(false);
    const [preview, setPreview] = useState(null);
    const [error, setError] = useState('');

    const handleSaveApiKey = () => {
        if (apiKey.trim()) {
            dispatch({ type: 'SET_YOUTUBE_API_KEY', payload: apiKey.trim() });
            setShowApiKeyInput(false);
        }
    };

    const handleExtract = async () => {
        if (!url.trim()) return;
        setError('');

        const playlistId = extractPlaylistId(url);
        if (!playlistId) {
            setError('Invalid YouTube playlist URL. Make sure it contains a playlist ID (list=...)');
            return;
        }

        const key = apiKey.trim() || state.youtubeApiKey;
        if (!key) {
            setShowApiKeyInput(true);
            setError('Please enter your YouTube API key first');
            return;
        }

        setLoading(true);
        try {
            const data = await fetchPlaylistData(key, playlistId);
            if (data.videos.length === 0) {
                setError('No videos found in this playlist (all may be private/deleted)');
                setLoading(false);
                return;
            }
            const totalDuration = data.videos.reduce((sum, v) => sum + v.duration, 0);
            setPreview({
                id: `imported-${Date.now()}`,
                title: data.title,
                instructor: 'YouTube',
                totalDuration,
                videos: data.videos,
                playlistUrl: url,
            });
        } catch (err) {
            setError(err.message || 'Failed to fetch playlist. Check your API key and URL.');
        } finally {
            setLoading(false);
        }
    };

    const confirmImport = () => {
        if (preview) {
            dispatch({
                type: 'IMPORT_SUBJECT_PLAYLIST',
                payload: { subjectId, playlist: preview },
            });
            setImported(true);
            setTimeout(() => onClose(), 1500);
        }
    };

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                onClick={onClose}
            >
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    onClick={(e) => e.stopPropagation()}
                    className={`w-full max-w-lg rounded-2xl overflow-hidden ${isDark ? 'bg-surface-card border border-white/10' : 'bg-white border border-gray-200'} card-shadow-lg`}
                >
                    {/* Header */}
                    <div className={`flex items-center justify-between p-5 border-b ${isDark ? 'border-white/5' : 'border-gray-100'}`}>
                        <div>
                            <h2 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Import YouTube Playlist</h2>
                            {subjectName && (
                                <p className="text-xs mt-0.5" style={{ color: subjectColor }}>
                                    Adding to {subjectName}
                                </p>
                            )}
                        </div>
                        <button onClick={onClose} className={`p-2 rounded-lg ${isDark ? 'hover:bg-white/5 text-gray-400' : 'hover:bg-gray-100 text-gray-500'}`}>
                            <FaXmark />
                        </button>
                    </div>

                    <div className="p-5 space-y-4 max-h-[70vh] overflow-y-auto">
                        {imported ? (
                            <div className="text-center py-8">
                                <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-3">
                                    <FaCheck className="text-green-400 text-2xl" />
                                </div>
                                <p className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>Playlist Imported!</p>
                                <p className={`text-sm mt-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Added {preview?.videos.length} videos to {subjectName}</p>
                            </div>
                        ) : (
                            <>
                                {/* API Key section */}
                                {showApiKeyInput && (
                                    <div className={`rounded-xl p-4 ${isDark ? 'bg-yellow-500/5 border border-yellow-500/20' : 'bg-yellow-50 border border-yellow-200'}`}>
                                        <div className="flex items-center gap-2 mb-2">
                                            <FaKey className="text-yellow-500 text-xs" />
                                            <span className={`text-sm font-medium ${isDark ? 'text-yellow-400' : 'text-yellow-700'}`}>YouTube API Key Required</span>
                                        </div>
                                        <p className={`text-xs mb-3 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                                            Get a free key from Google Cloud Console (YouTube Data API v3). Your key is saved locally.
                                        </p>
                                        <div className="flex gap-2">
                                            <input
                                                type="text"
                                                value={apiKey}
                                                onChange={(e) => setApiKey(e.target.value)}
                                                placeholder="Paste your API key..."
                                                className={`flex-1 bg-transparent text-sm outline-none px-3 py-2 rounded-lg ${isDark ? 'bg-white/5 border border-white/10 text-white placeholder-gray-600' : 'bg-white border border-gray-200 text-gray-900 placeholder-gray-400'}`}
                                            />
                                            <button
                                                onClick={handleSaveApiKey}
                                                disabled={!apiKey.trim()}
                                                className="px-4 py-2 rounded-lg text-sm font-medium gradient-bg text-white disabled:opacity-50"
                                            >
                                                Save
                                            </button>
                                        </div>
                                    </div>
                                )}

                                {/* Change API key toggle */}
                                {!showApiKeyInput && state.youtubeApiKey && (
                                    <button
                                        onClick={() => setShowApiKeyInput(true)}
                                        className={`text-xs flex items-center gap-1.5 ${isDark ? 'text-gray-500 hover:text-gray-300' : 'text-gray-400 hover:text-gray-600'} transition-colors`}
                                    >
                                        <FaKey className="text-[10px]" /> Change API Key
                                    </button>
                                )}

                                {/* URL input */}
                                <div>
                                    <label className={`text-sm font-medium mb-1.5 block ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Playlist URL</label>
                                    <div className={`flex items-center gap-2 px-4 py-3 rounded-xl ${isDark ? 'bg-white/5 border border-white/10' : 'bg-gray-50 border border-gray-200'}`}>
                                        <FaLink className={`text-sm ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
                                        <input
                                            type="url"
                                            value={url}
                                            onChange={(e) => { setUrl(e.target.value); setError(''); }}
                                            placeholder="https://www.youtube.com/playlist?list=..."
                                            className={`bg-transparent text-sm outline-none w-full ${isDark ? 'text-white placeholder-gray-600' : 'text-gray-900 placeholder-gray-400'}`}
                                        />
                                    </div>
                                </div>

                                {/* Error message */}
                                {error && (
                                    <div className={`flex items-start gap-2 p-3 rounded-xl text-sm ${isDark ? 'bg-red-500/10 text-red-400 border border-red-500/20' : 'bg-red-50 text-red-600 border border-red-200'}`}>
                                        <FaTriangleExclamation className="text-xs mt-0.5 shrink-0" />
                                        <span className="text-xs">{error}</span>
                                    </div>
                                )}

                                {!preview ? (
                                    <button
                                        onClick={handleExtract}
                                        disabled={loading || !url.trim()}
                                        className="w-full gradient-bg text-white py-3 rounded-xl text-sm font-medium flex items-center justify-center gap-2 disabled:opacity-50 hover:shadow-lg hover:shadow-primary-500/25 transition-all"
                                    >
                                        {loading ? (
                                            <><FaSpinner className="animate-spin" /> Fetching playlist videos...</>
                                        ) : (
                                            'Extract Playlist'
                                        )}
                                    </button>
                                ) : (
                                    <>
                                        <div className={`rounded-xl p-4 ${isDark ? 'bg-white/5' : 'bg-gray-50'}`}>
                                            <div className="flex items-start justify-between gap-2">
                                                <div>
                                                    <p className={`font-semibold text-sm ${isDark ? 'text-white' : 'text-gray-900'}`}>{preview.title}</p>
                                                    <p className={`text-xs mt-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{preview.videos.length} videos found</p>
                                                </div>
                                                <button
                                                    onClick={() => { setPreview(null); setUrl(''); }}
                                                    className={`p-1.5 rounded-lg ${isDark ? 'hover:bg-white/5 text-gray-500' : 'hover:bg-gray-100 text-gray-400'}`}
                                                >
                                                    <FaTrash className="text-xs" />
                                                </button>
                                            </div>
                                            <div className="mt-3 space-y-1.5 max-h-48 overflow-y-auto">
                                                {preview.videos.map((v, i) => (
                                                    <div key={i} className={`flex items-center gap-2.5 py-1.5 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                                                        <img src={v.thumbnail} alt="" className="w-12 h-7 rounded object-cover shrink-0" />
                                                        <span className="text-xs line-clamp-1 flex-1">{v.title}</span>
                                                        {v.duration > 0 && (
                                                            <span className={`text-[10px] shrink-0 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                                                                {v.duration}m
                                                            </span>
                                                        )}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                        <button
                                            onClick={confirmImport}
                                            className="w-full gradient-bg text-white py-3 rounded-xl text-sm font-medium hover:shadow-lg hover:shadow-primary-500/25 transition-all"
                                        >
                                            Import {preview.videos.length} Videos to {subjectName}
                                        </button>
                                    </>
                                )}
                            </>
                        )}
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}
