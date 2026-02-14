import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaHouse, FaBookOpen, FaChartLine, FaClock, FaUser, FaBars, FaXmark, FaGraduationCap } from 'react-icons/fa6';
import { useApp } from '../../context/AppContext';

const navItems = [
    { path: '/', label: 'Dashboard', icon: FaHouse },
    { path: '/subjects', label: 'Subjects', icon: FaBookOpen },
    { path: '/analytics', label: 'Analytics', icon: FaChartLine },
    { path: '/study-tools', label: 'Study Tools', icon: FaClock },
    { path: '/profile', label: 'Profile', icon: FaUser },
];

export default function Sidebar() {
    const [isOpen, setIsOpen] = useState(false);
    const { state } = useApp();
    const isDark = state.theme === 'dark';
    const location = useLocation();

    return (
        <>
            {/* Mobile hamburger */}
            <button
                onClick={() => setIsOpen(true)}
                className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-xl bg-primary-600 text-white shadow-lg"
                aria-label="Open menu"
            >
                <FaBars size={20} />
            </button>

            {/* Mobile overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="lg:hidden fixed inset-0 bg-black/60 z-40"
                        onClick={() => setIsOpen(false)}
                    />
                )}
            </AnimatePresence>

            {/* Sidebar */}
            <motion.aside
                className={`fixed top-0 left-0 h-full z-50 flex flex-col
          w-[260px] lg:translate-x-0 transition-transform duration-300
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          ${isDark ? 'bg-surface-darker border-r border-white/5' : 'bg-white border-r border-gray-200'}`}
            >
                {/* Logo */}
                <div className="flex items-center gap-3 px-6 py-5 border-b border-white/5">
                    <div className="w-10 h-10 gradient-bg rounded-xl flex items-center justify-center shadow-lg">
                        <FaGraduationCap className="text-white text-lg" />
                    </div>
                    <div>
                        <h1 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Tori Fat</h1>
                        <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>Preparation Platform</p>
                    </div>
                    <button onClick={() => setIsOpen(false)} className="lg:hidden ml-auto text-gray-400 hover:text-white">
                        <FaXmark size={20} />
                    </button>
                </div>

                {/* Navigation */}
                <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
                    {navItems.map((item) => {
                        const isActive = location.pathname === item.path ||
                            (item.path !== '/' && location.pathname.startsWith(item.path));
                        return (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                onClick={() => setIsOpen(false)}
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200
                  ${isActive
                                        ? 'gradient-bg text-white shadow-lg shadow-primary-500/25'
                                        : isDark
                                            ? 'text-gray-400 hover:text-white hover:bg-white/5'
                                            : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                                    }`}
                            >
                                <item.icon size={18} />
                                {item.label}
                            </NavLink>
                        );
                    })}
                </nav>

                {/* Bottom card */}
                <div className="px-4 pb-4">
                    <div className={`p-4 rounded-xl ${isDark ? 'bg-primary-900/30 border border-primary-500/20' : 'bg-primary-50 border border-primary-200'}`}>
                        <p className={`text-xs font-semibold mb-1 ${isDark ? 'text-primary-300' : 'text-primary-700'}`}>Pro Tip</p>
                        <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                            Use the Pomodoro timer to study 25 min focused sessions!
                        </p>
                    </div>
                </div>
            </motion.aside>
        </>
    );
}
