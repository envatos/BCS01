import { FaSun, FaMoon, FaBell, FaMagnifyingGlass } from 'react-icons/fa6';
import { useApp } from '../../context/AppContext';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import subjects from '../../data/subjects';

export default function TopNav() {
    const { state, dispatch } = useApp();
    const isDark = state.theme === 'dark';
    const [searchOpen, setSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const navigate = useNavigate();

    const searchResults = searchQuery.length > 1
        ? subjects.filter(s => s.name.toLowerCase().includes(searchQuery.toLowerCase()) || s.shortName.toLowerCase().includes(searchQuery.toLowerCase()))
        : [];

    return (
        <header className={`sticky top-0 z-30 px-4 lg:px-8 py-3 flex items-center gap-4 
      ${isDark ? 'glass border-b border-white/5' : 'glass-light border-b border-gray-200'}`}>
            {/* Spacer for mobile hamburger */}
            <div className="w-10 lg:hidden" />

            {/* Search */}
            <div className="relative flex-1 max-w-md">
                <div className={`flex items-center gap-2 px-4 py-2.5 rounded-xl transition-all
          ${isDark ? 'bg-white/5 border border-white/10 focus-within:border-primary-500/50' : 'bg-gray-100 border border-gray-200 focus-within:border-primary-500'}`}>
                    <FaMagnifyingGlass className={`text-sm ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
                    <input
                        type="text"
                        placeholder="Search subjects, topics..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onFocus={() => setSearchOpen(true)}
                        onBlur={() => setTimeout(() => setSearchOpen(false), 200)}
                        className={`bg-transparent text-sm outline-none w-full ${isDark ? 'text-white placeholder-gray-500' : 'text-gray-900 placeholder-gray-400'}`}
                    />
                </div>
                {searchOpen && searchResults.length > 0 && (
                    <div className={`absolute top-full left-0 right-0 mt-2 rounded-xl overflow-hidden shadow-xl border
            ${isDark ? 'bg-surface-card border-white/10' : 'bg-white border-gray-200'}`}>
                        {searchResults.map(s => (
                            <button
                                key={s.id}
                                onMouseDown={() => { navigate(`/subjects/${s.id}`); setSearchQuery(''); }}
                                className={`w-full text-left px-4 py-3 text-sm flex items-center gap-3 transition-colors
                  ${isDark ? 'text-gray-300 hover:bg-white/5' : 'text-gray-700 hover:bg-gray-50'}`}
                            >
                                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: s.color }} />
                                {s.name}
                            </button>
                        ))}
                    </div>
                )}
            </div>

            {/* Right actions */}
            <div className="flex items-center gap-2">
                <button className={`relative p-2.5 rounded-xl transition-colors ${isDark ? 'hover:bg-white/5 text-gray-400' : 'hover:bg-gray-100 text-gray-500'}`}>
                    <FaBell size={16} />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
                </button>

                <button
                    onClick={() => dispatch({ type: 'TOGGLE_THEME' })}
                    className={`p-2.5 rounded-xl transition-all duration-300 ${isDark ? 'hover:bg-white/5 text-yellow-400' : 'hover:bg-gray-100 text-gray-600'}`}
                    aria-label="Toggle theme"
                >
                    {isDark ? <FaSun size={16} /> : <FaMoon size={16} />}
                </button>

                <div className="w-9 h-9 gradient-bg rounded-xl flex items-center justify-center text-white text-sm font-bold cursor-pointer"
                    onClick={() => navigate('/profile')}>
                    {state.user.name.charAt(0)}
                </div>
            </div>
        </header>
    );
}
