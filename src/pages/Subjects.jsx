import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import subjects from '../data/subjects';
import SubjectCard from '../components/subjects/SubjectCard';

export default function Subjects() {
    const { state } = useApp();
    const isDark = state.theme === 'dark';

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <div>
                <h1 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Subjects</h1>
                <p className={`text-sm mt-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>All BCS exam subjects organized for your preparation</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {subjects.map((subject, i) => (
                    <SubjectCard key={subject.id} subject={subject} index={i} />
                ))}
            </div>
        </motion.div>
    );
}
