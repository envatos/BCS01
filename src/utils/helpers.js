export function formatDuration(minutes) {
    if (minutes < 60) return `${minutes}m`;
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

export function getCompletionPercent(completedVideos, videoIds) {
    if (!videoIds || videoIds.length === 0) return 0;
    const completed = videoIds.filter(id => completedVideos[id]).length;
    return Math.round((completed / videoIds.length) * 100);
}

// Get all videos from both static subjects and imported playlists
function getAllVideosFromSubject(subject, subjectPlaylists) {
    const allVideoIds = [];
    // Static topics
    subject.topics.forEach(topic => {
        topic.playlists.forEach(pl => {
            pl.videos.forEach(v => allVideoIds.push(v.id));
        });
    });
    // Imported playlists
    const imported = subjectPlaylists?.[subject.id] || [];
    imported.forEach(pl => {
        pl.videos.forEach(v => allVideoIds.push(v.id));
    });
    return allVideoIds;
}

export function getSubjectProgress(completedVideos, subject, subjectPlaylists) {
    // Support both old call with merged subject and new call with subjectPlaylists
    const allVideoIds = [];
    subject.topics.forEach(topic => {
        topic.playlists.forEach(pl => {
            pl.videos.forEach(v => allVideoIds.push(v.id));
        });
    });
    if (subjectPlaylists) {
        const imported = subjectPlaylists[subject.id] || [];
        imported.forEach(pl => {
            pl.videos.forEach(v => allVideoIds.push(v.id));
        });
    }
    return getCompletionPercent(completedVideos, allVideoIds);
}

export function getOverallProgress(completedVideos, subjects, subjectPlaylists) {
    const allVideoIds = [];
    subjects.forEach(subject => {
        subject.topics.forEach(topic => {
            topic.playlists.forEach(pl => {
                pl.videos.forEach(v => allVideoIds.push(v.id));
            });
        });
        if (subjectPlaylists) {
            const imported = subjectPlaylists[subject.id] || [];
            imported.forEach(pl => {
                pl.videos.forEach(v => allVideoIds.push(v.id));
            });
        }
    });
    return getCompletionPercent(completedVideos, allVideoIds);
}

export function getTotalVideos(subjects, subjectPlaylists) {
    let count = 0;
    subjects.forEach(subject => {
        subject.topics.forEach(topic => {
            topic.playlists.forEach(pl => {
                count += pl.videos.length;
            });
        });
        if (subjectPlaylists) {
            const imported = subjectPlaylists[subject.id] || [];
            imported.forEach(pl => {
                count += pl.videos.length;
            });
        }
    });
    return count;
}

export function getRecentlyWatched(completedVideos, subjects, subjectPlaylists, limit = 6) {
    const entries = Object.entries(completedVideos)
        .sort((a, b) => b[1] - a[1])
        .slice(0, limit);

    const allVideos = [];
    subjects.forEach(subject => {
        subject.topics.forEach(topic => {
            topic.playlists.forEach(pl => {
                pl.videos.forEach(v => {
                    allVideos.push({ ...v, subjectName: subject.name, playlistTitle: pl.title });
                });
            });
        });
        if (subjectPlaylists) {
            const imported = subjectPlaylists[subject.id] || [];
            imported.forEach(pl => {
                pl.videos.forEach(v => {
                    allVideos.push({ ...v, subjectName: subject.name, playlistTitle: pl.title });
                });
            });
        }
    });

    return entries.map(([id]) => allVideos.find(v => v.id === id)).filter(Boolean);
}

export function getLeastStudiedSubjects(completedVideos, subjects, subjectPlaylists) {
    return subjects
        .map(s => ({ ...s, progress: getSubjectProgress(completedVideos, s, subjectPlaylists) }))
        .sort((a, b) => a.progress - b.progress)
        .slice(0, 3);
}

export function generateStudySchedule(subjects) {
    const days = ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
    return days.map((day, i) => ({
        day,
        subjects: [subjects[i % subjects.length]?.name, subjects[(i + 3) % subjects.length]?.name].filter(Boolean),
        hours: day === 'Friday' ? 2 : 3,
    }));
}
