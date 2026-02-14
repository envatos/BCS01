import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import TopNav from './TopNav';
import { useApp } from '../../context/AppContext';

export default function AppLayout() {
    const { state } = useApp();
    const isDark = state.theme === 'dark';

    return (
        <div className={`min-h-screen ${isDark ? 'bg-surface-dark text-white' : 'bg-gray-50 text-gray-900'}`}>
            <Sidebar />
            <div className="lg:ml-[260px] min-h-screen flex flex-col">
                <TopNav />
                <main className="flex-1 p-4 lg:p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
