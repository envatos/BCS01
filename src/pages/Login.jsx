import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaGoogle, FaEnvelope, FaLock, FaEye, FaEyeSlash, FaGraduationCap } from 'react-icons/fa6';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';

export default function Login() {
    const { dispatch } = useApp();
    const navigate = useNavigate();
    const [isLogin, setIsLogin] = useState(true);
    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch({
            type: 'LOGIN',
            payload: { name: name || email.split('@')[0] || 'BCS Aspirant', email, avatar: null },
        });
        navigate('/');
    };

    const handleGoogleLogin = () => {
        dispatch({
            type: 'LOGIN',
            payload: { name: 'BCS Aspirant', email: 'student@gmail.com', avatar: null },
        });
        navigate('/');
    };

    return (
        <div className="min-h-screen bg-surface-darker flex items-center justify-center p-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md"
            >
                {/* Logo */}
                <div className="text-center mb-8">
                    <div className="w-16 h-16 gradient-bg rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-primary-500/25">
                        <FaGraduationCap className="text-white text-2xl" />
                    </div>
                    <h1 className="text-2xl font-bold text-white">BCS Preparation Hub</h1>
                    <p className="text-sm text-gray-500 mt-1">{isLogin ? 'Welcome back!' : 'Create your account'}</p>
                </div>

                <div className="bg-surface-card rounded-2xl p-6 border border-white/5 card-shadow">
                    {/* Google Login */}
                    <button
                        onClick={handleGoogleLogin}
                        className="w-full flex items-center justify-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm font-medium hover:bg-white/10 transition-colors mb-4"
                    >
                        <FaGoogle className="text-red-400" /> Continue with Google
                    </button>

                    <div className="flex items-center gap-3 my-4">
                        <div className="flex-1 h-px bg-white/10" />
                        <span className="text-xs text-gray-500">or</span>
                        <div className="flex-1 h-px bg-white/10" />
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {!isLogin && (
                            <div>
                                <label className="text-xs text-gray-400 mb-1.5 block">Full Name</label>
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Your Name"
                                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm outline-none focus:border-primary-500/50 placeholder-gray-600"
                                />
                            </div>
                        )}
                        <div>
                            <label className="text-xs text-gray-400 mb-1.5 block">Email</label>
                            <div className="relative">
                                <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 text-sm" />
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="you@example.com"
                                    className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm outline-none focus:border-primary-500/50 placeholder-gray-600"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="text-xs text-gray-400 mb-1.5 block">Password</label>
                            <div className="relative">
                                <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 text-sm" />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full pl-11 pr-11 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm outline-none focus:border-primary-500/50 placeholder-gray-600"
                                />
                                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-400">
                                    {showPassword ? <FaEyeSlash size={14} /> : <FaEye size={14} />}
                                </button>
                            </div>
                        </div>

                        <button type="submit" className="w-full gradient-bg text-white py-3 rounded-xl text-sm font-medium hover:shadow-lg hover:shadow-primary-500/25 transition-all">
                            {isLogin ? 'Sign In' : 'Create Account'}
                        </button>
                    </form>

                    <p className="text-center text-xs text-gray-500 mt-4">
                        {isLogin ? "Don't have an account? " : 'Already have an account? '}
                        <button onClick={() => setIsLogin(!isLogin)} className="text-primary-400 hover:text-primary-300 font-medium">
                            {isLogin ? 'Sign Up' : 'Sign In'}
                        </button>
                    </p>
                </div>
            </motion.div>
        </div>
    );
}
