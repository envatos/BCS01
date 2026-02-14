import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useApp } from '../../context/AppContext';

export default function WeeklyChart() {
    const { state } = useApp();
    const isDark = state.theme === 'dark';

    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            return (
                <div className={`px-3 py-2 rounded-lg text-xs font-medium shadow-lg ${isDark ? 'bg-surface-card text-white border border-white/10' : 'bg-white text-gray-900 border border-gray-200'}`}>
                    <p>{label}: {payload[0].value} videos</p>
                </div>
            );
        }
        return null;
    };

    return (
        <div className={`rounded-2xl p-6 ${isDark ? 'bg-surface-card border border-white/5' : 'bg-white border border-gray-200'} card-shadow`}>
            <h3 className={`text-sm font-semibold mb-4 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>This Week's Progress</h3>
            <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={state.weeklyData} barCategoryGap="30%">
                        <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#1e293b' : '#f1f5f9'} />
                        <XAxis dataKey="day" tick={{ fontSize: 12, fill: isDark ? '#64748b' : '#94a3b8' }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fontSize: 12, fill: isDark ? '#64748b' : '#94a3b8' }} axisLine={false} tickLine={false} allowDecimals={false} />
                        <Tooltip content={<CustomTooltip />} />
                        <defs>
                            <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#6366f1" />
                                <stop offset="100%" stopColor="#06b6d4" />
                            </linearGradient>
                        </defs>
                        <Bar dataKey="videos" fill="url(#barGrad)" radius={[6, 6, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
