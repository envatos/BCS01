import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { useApp } from '../context/AppContext';
import subjects from '../data/subjects';
import { getSubjectProgress, getTotalVideos } from '../utils/helpers';
import { FaVideo, FaFire, FaClock, FaTrophy } from 'react-icons/fa6';
import { useMemo } from 'react';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DAYS_IN_MONTH = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

export default function Analytics() {
    const { state } = useApp();
    const isDark = state.theme === 'dark';

    const subjectData = subjects.map(s => ({
        name: s.shortName,
        progress: getSubjectProgress(state.completedVideos, s),
        color: s.color,
    }));

    const totalVideos = getTotalVideos(subjects);
    const completedCount = Object.keys(state.completedVideos).length;

    const monthlyData = useMemo(() => {
        return MONTHS.map((m, i) => {
            const count = Object.values(state.completedVideos).filter(ts => {
                const d = new Date(ts);
                return d.getMonth() === i;
            }).length;
            return { month: m, videos: count };
        });
    }, [state.completedVideos]);

    // Heatmap data
    const heatmapData = useMemo(() => {
        const today = new Date();
        const data = [];
        for (let i = 364; i >= 0; i--) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            const dateStr = date.toDateString();
            const count = Object.values(state.completedVideos).filter(ts => new Date(ts).toDateString() === dateStr).length;
            data.push({ date: dateStr, count, dayOfWeek: date.getDay(), weekIndex: Math.floor((364 - i) / 7) });
        }
        return data;
    }, [state.completedVideos]);

    const stats = [
        { label: 'Total Completed', value: completedCount, icon: FaVideo, color: '#6366f1' },
        { label: 'Study Streak', value: `${state.studyStreak.current}d`, icon: FaFire, color: '#f97316' },
        { label: 'Study Hours', value: Math.round(completedCount * 0.45) + 'h', icon: FaClock, color: '#06b6d4' },
        { label: 'Best Streak', value: `${state.studyStreak.best}d`, icon: FaTrophy, color: '#eab308' },
    ];

    const pieData = [
        { name: 'Completed', value: completedCount, color: '#6366f1' },
        { name: 'Remaining', value: totalVideos - completedCount, color: isDark ? '#1e293b' : '#e2e8f0' },
    ];

    const CustomTooltip = ({ active, payload }) => {
        if (active && payload && payload.length) {
            return (
                <div className={`px-3 py-2 rounded-lg text-xs font-medium shadow-lg ${isDark ? 'bg-surface-card text-white border border-white/10' : 'bg-white text-gray-900 border'}`}>
                    <p>{payload[0]?.payload?.name || payload[0]?.payload?.month}: {payload[0].value}</p>
                </div>
            );
        }
        return null;
    };

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <div>
                <h1 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Analytics</h1>
                <p className={`text-sm mt-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Track your BCS preparation progress</p>
            </div>

            {/* Stats cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((s, i) => (
                    <motion.div
                        key={s.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className={`rounded-2xl p-5 ${isDark ? 'bg-surface-card border border-white/5' : 'bg-white border border-gray-200'} card-shadow`}
                    >
                        <div className="flex items-center gap-3 mb-3">
                            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: s.color + '20' }}>
                                <s.icon style={{ color: s.color }} />
                            </div>
                        </div>
                        <p className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{s.value}</p>
                        <p className={`text-xs mt-0.5 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>{s.label}</p>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Subject completion */}
                <div className={`rounded-2xl p-6 ${isDark ? 'bg-surface-card border border-white/5' : 'bg-white border border-gray-200'} card-shadow`}>
                    <h3 className={`text-sm font-semibold mb-4 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Subject Completion</h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={subjectData} layout="vertical" barCategoryGap="20%">
                                <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#1e293b' : '#f1f5f9'} horizontal={false} />
                                <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11, fill: isDark ? '#64748b' : '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis type="category" dataKey="name" width={60} tick={{ fontSize: 11, fill: isDark ? '#94a3b8' : '#64748b' }} axisLine={false} tickLine={false} />
                                <Tooltip content={<CustomTooltip />} />
                                <Bar dataKey="progress" radius={[0, 6, 6, 0]}>
                                    {subjectData.map((entry, i) => (
                                        <Cell key={i} fill={entry.color} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Completion pie */}
                <div className={`rounded-2xl p-6 ${isDark ? 'bg-surface-card border border-white/5' : 'bg-white border border-gray-200'} card-shadow`}>
                    <h3 className={`text-sm font-semibold mb-4 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Overall Completion</h3>
                    <div className="h-64 flex items-center justify-center">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={4} dataKey="value">
                                    {pieData.map((entry, i) => (
                                        <Cell key={i} fill={entry.color} stroke="none" />
                                    ))}
                                </Pie>
                                <Tooltip content={<CustomTooltip />} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="flex items-center justify-center gap-6 mt-2">
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-primary-500" />
                            <span className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Completed ({completedCount})</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className={`w-3 h-3 rounded-full ${isDark ? 'bg-surface-card' : 'bg-gray-200'}`} />
                            <span className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Remaining ({totalVideos - completedCount})</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Monthly trend */}
            <div className={`rounded-2xl p-6 ${isDark ? 'bg-surface-card border border-white/5' : 'bg-white border border-gray-200'} card-shadow`}>
                <h3 className={`text-sm font-semibold mb-4 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Monthly Progress</h3>
                <div className="h-48">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={monthlyData}>
                            <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#1e293b' : '#f1f5f9'} />
                            <XAxis dataKey="month" tick={{ fontSize: 11, fill: isDark ? '#64748b' : '#94a3b8' }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontSize: 11, fill: isDark ? '#64748b' : '#94a3b8' }} axisLine={false} tickLine={false} allowDecimals={false} />
                            <Tooltip content={<CustomTooltip />} />
                            <defs>
                                <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                                    <stop offset="0%" stopColor="#6366f1" />
                                    <stop offset="100%" stopColor="#06b6d4" />
                                </linearGradient>
                            </defs>
                            <Line type="monotone" dataKey="videos" stroke="url(#lineGrad)" strokeWidth={2.5} dot={{ fill: '#6366f1', r: 4 }} activeDot={{ r: 6 }} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Study heatmap */}
            <div className={`rounded-2xl p-6 ${isDark ? 'bg-surface-card border border-white/5' : 'bg-white border border-gray-200'} card-shadow`}>
                <h3 className={`text-sm font-semibold mb-4 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Study Heatmap</h3>
                <div className="overflow-x-auto hide-scrollbar">
                    <div className="flex gap-[3px] min-w-[700px]">
                        {Array.from({ length: 53 }, (_, weekIdx) => (
                            <div key={weekIdx} className="flex flex-col gap-[3px]">
                                {Array.from({ length: 7 }, (_, dayIdx) => {
                                    const cell = heatmapData.find(d => d.weekIndex === weekIdx && d.dayOfWeek === dayIdx);
                                    const count = cell?.count || 0;
                                    const intensity = count === 0 ? 0 : count <= 1 ? 1 : count <= 3 ? 2 : 3;
                                    const colors = isDark
                                        ? ['#0f172a', '#312e81', '#4f46e5', '#6366f1']
                                        : ['#f1f5f9', '#c7d2fe', '#818cf8', '#6366f1'];
                                    return (
                                        <div
                                            key={dayIdx}
                                            className="w-[11px] h-[11px] rounded-[2px]"
                                            style={{ backgroundColor: colors[intensity] }}
                                            title={cell ? `${cell.date}: ${count} videos` : ''}
                                        />
                                    );
                                })}
                            </div>
                        ))}
                    </div>
                </div>
                <div className="flex items-center gap-2 mt-3 justify-end">
                    <span className={`text-[10px] ${isDark ? 'text-gray-600' : 'text-gray-400'}`}>Less</span>
                    {(isDark ? ['#0f172a', '#312e81', '#4f46e5', '#6366f1'] : ['#f1f5f9', '#c7d2fe', '#818cf8', '#6366f1']).map((c, i) => (
                        <div key={i} className="w-[11px] h-[11px] rounded-[2px]" style={{ backgroundColor: c }} />
                    ))}
                    <span className={`text-[10px] ${isDark ? 'text-gray-600' : 'text-gray-400'}`}>More</span>
                </div>
            </div>
        </motion.div>
    );
}
