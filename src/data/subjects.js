import { FaBookOpen, FaGlobe, FaFlask, FaCalculator, FaLaptopCode, FaBrain, FaLanguage, FaLandmark, FaEarthAsia } from 'react-icons/fa6';

const subjects = [
    {
        id: 'bangla',
        name: 'বাংলা (Bangla)',
        shortName: 'Bangla',
        icon: 'FaBookOpen',
        color: '#ef4444',
        gradient: 'from-red-500 to-rose-600',
        topics: [],
    },
    {
        id: 'english',
        name: 'English',
        shortName: 'English',
        icon: 'FaLanguage',
        color: '#3b82f6',
        gradient: 'from-blue-500 to-indigo-600',
        topics: [],
    },
    {
        id: 'gk',
        name: 'General Knowledge',
        shortName: 'GK',
        icon: 'FaBrain',
        color: '#8b5cf6',
        gradient: 'from-violet-500 to-purple-600',
        topics: [],
    },
    {
        id: 'bd-affairs',
        name: 'Bangladesh Affairs',
        shortName: 'BD Affairs',
        icon: 'FaLandmark',
        color: '#10b981',
        gradient: 'from-emerald-500 to-teal-600',
        topics: [],
    },
    {
        id: 'intl-affairs',
        name: 'International Affairs',
        shortName: 'Intl Affairs',
        icon: 'FaEarthAsia',
        color: '#f59e0b',
        gradient: 'from-amber-500 to-orange-600',
        topics: [],
    },
    {
        id: 'science',
        name: 'Science',
        shortName: 'Science',
        icon: 'FaFlask',
        color: '#ec4899',
        gradient: 'from-pink-500 to-rose-600',
        topics: [],
    },
    {
        id: 'math',
        name: 'Mathematics',
        shortName: 'Math',
        icon: 'FaCalculator',
        color: '#06b6d4',
        gradient: 'from-cyan-500 to-teal-600',
        topics: [],
    },
    {
        id: 'ict',
        name: 'ICT',
        shortName: 'ICT',
        icon: 'FaLaptopCode',
        color: '#6366f1',
        gradient: 'from-indigo-500 to-violet-600',
        topics: [],
    },
    {
        id: 'mental',
        name: 'Mental Ability',
        shortName: 'Mental',
        icon: 'FaBrain',
        color: '#f97316',
        gradient: 'from-orange-500 to-amber-600',
        topics: [],
    },
];

export default subjects;

export const subjectIcons = {
    FaBookOpen, FaGlobe, FaFlask, FaCalculator, FaLaptopCode, FaBrain, FaLanguage, FaLandmark, FaEarthAsia
};
