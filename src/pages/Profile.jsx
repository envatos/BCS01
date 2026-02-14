import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { FaUser, FaEnvelope, FaPalette, FaTrash, FaArrowRightFromBracket, FaShieldHalved, FaBell, FaCircleInfo } from 'react-icons/fa6';
import { useNavigate } from 'react-router-dom';

export default function Profile() {
    const { state, dispatch } = useApp();
    const isDark = state.theme === 'dark';
    const navigate = useNavigate();

    const handleLogout = () => {
        dispatch({ type: 'LOGOUT' });
        navigate('/login');
    };

    const handleClearData = () => {
        if (confirm('Are you sure you want to clear all progress data? This cannot be undone.')) {
            localStorage.removeItem('bcs-hub-state');
            window.location.reload();
        }
    };

    const settingsGroups = [
        {
            title: 'Account',
            items: [
                { icon: FaUser, label: 'Name', value: state.user.name, action: null },
                { icon: FaEnvelope, label: 'Email', value: state.user.email || 'Not set', action: null },
            ],
        },
        {
            title: 'Preferences',
            items: [
                { icon: FaPalette, label: 'Theme', value: isDark ? 'Dark Mode' : 'Light Mode', action: () => dispatch({ type: 'TOGGLE_THEME' }) },
                { icon: FaBell, label: 'Notifications', value: 'Enabled', action: null },
            ],
        },
        {
            title: 'Data',
            items: [
                {
                    icon: FaShieldHalved, label: 'Export Progress', value: 'Download JSON', action: () => {
                        const data = JSON.stringify(state, null, 2);
                        const blob = new Blob([data], { type: 'application/json' });
                        const url = URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url; a.download = 'bcs-hub-progress.json'; a.click();
                    }
                },
                { icon: FaTrash, label: 'Clear All Data', value: 'Reset progress', action: handleClearData, danger: true },
            ],
        },
    ];

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 max-w-2xl mx-auto">
            <div>
                <h1 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Profile & Settings</h1>
                <p className={`text-sm mt-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Manage your account and preferences</p>
            </div>

            {/* Avatar card */}
            <div className={`rounded-2xl p-6 ${isDark ? 'bg-surface-card border border-white/5' : 'bg-white border border-gray-200'} card-shadow`}>
                <div className="flex items-center gap-4">
                    <div className="w-16 h-16 gradient-bg rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-lg shadow-primary-500/25">
                        {state.user.name.charAt(0)}
                    </div>
                    <div>
                        <h2 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{state.user.name}</h2>
                        <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{state.user.email || 'BCS Aspirant'}</p>
                        <span className="inline-block mt-1 px-2 py-0.5 rounded-md text-[10px] font-medium bg-primary-500/10 text-primary-400 border border-primary-500/20">
                            Free Plan
                        </span>
                    </div>
                </div>
            </div>

            {/* Settings groups */}
            {settingsGroups.map((group) => (
                <div key={group.title} className={`rounded-2xl overflow-hidden ${isDark ? 'bg-surface-card border border-white/5' : 'bg-white border border-gray-200'} card-shadow`}>
                    <div className="px-5 py-3 border-b border-white/5">
                        <h3 className={`text-xs font-semibold uppercase tracking-wider ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>{group.title}</h3>
                    </div>
                    <div className="divide-y divide-white/5">
                        {group.items.map((item) => (
                            <button
                                key={item.label}
                                onClick={item.action || undefined}
                                disabled={!item.action}
                                className={`w-full flex items-center gap-3 px-5 py-4 text-left transition-colors
                  ${item.action ? (isDark ? 'hover:bg-white/5' : 'hover:bg-gray-50') : ''} 
                  ${!item.action ? 'cursor-default' : ''}`}
                            >
                                <item.icon className={`text-sm ${item.danger ? 'text-red-400' : isDark ? 'text-gray-500' : 'text-gray-400'}`} />
                                <span className={`flex-1 text-sm font-medium ${item.danger ? 'text-red-400' : isDark ? 'text-gray-300' : 'text-gray-700'}`}>{item.label}</span>
                                <span className={`text-xs ${item.danger ? 'text-red-400/60' : isDark ? 'text-gray-600' : 'text-gray-400'}`}>{item.value}</span>
                            </button>
                        ))}
                    </div>
                </div>
            ))}

            {/* Logout */}
            <button
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 p-3 rounded-xl border border-red-500/20 text-red-400 text-sm font-medium hover:bg-red-500/5 transition-colors"
            >
                <FaArrowRightFromBracket /> Sign Out
            </button>

            {/* Version */}
            <div className="text-center pb-8">
                <div className="flex items-center justify-center gap-1.5 text-gray-600 text-xs">
                    <FaCircleInfo className="text-[10px]" />
                    BCS Preparation Hub v1.0.0
                </div>
            </div>
        </motion.div>
    );
}
