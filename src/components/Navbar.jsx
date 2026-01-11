import { Link } from "react-router-dom";
import { Heart, Sparkles, User, Sun, Moon, Menu } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Navbar() {
    const [darkMode, setDarkMode] = useState(() => {
        // Initialize state based on localStorage or system preference
        if (typeof window !== 'undefined') {
            const savedTheme = localStorage.getItem('theme');
            if (savedTheme) {
                return savedTheme === 'dark';
            }
            return window.matchMedia('(prefers-color-scheme: dark)').matches;
        }
        return false;
    });

    // Apply theme whenever darkMode state changes
    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    }, [darkMode]);

    const toggleDarkMode = () => {
        setDarkMode(prev => !prev);
    };

    return (
        <nav className="fixed w-full z-50 top-0 transition-all duration-300 backdrop-blur-md bg-white/70 dark:bg-zinc-900/70 border-b border-pink-100 dark:border-pink-900/30 text-pink-900 dark:text-pink-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    <Link to="/" className="flex-shrink-0 flex items-center gap-2 group">
                        <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center relative">
                            <div className="absolute inset-0 bg-pink-200 rounded-full animate-ping opacity-20 group-hover:opacity-40"></div>
                            <Heart className="w-6 h-6 text-pink-500 fill-current" />
                        </div>
                        <span className="font-serif font-bold text-2xl tracking-tight text-pink-900 dark:text-pink-100">OutfitLab</span>
                    </Link>

                    <div className="hidden md:flex items-center space-x-8">
                        <Link to="/features" className="text-sm font-medium hover:text-pink-500 transition-colors flex items-center gap-1 group">
                            Features
                            <Sparkles className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-pink-400" />
                        </Link>
                        <Link to="/" className="text-sm font-medium hover:text-pink-500 transition-colors flex items-center gap-1 group">
                            How it Works
                            <Sparkles className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-pink-400" />
                        </Link>
                        <Link to="/wardrobe" className="text-sm font-medium hover:text-pink-500 transition-colors flex items-center gap-1 group">
                            Wardrobe
                            <Sparkles className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-pink-400" />
                        </Link>
                        <Link to="/outfit-creator" className="text-sm font-medium hover:text-pink-500 transition-colors flex items-center gap-1 group">
                            Outfit Creator
                            <Sparkles className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-pink-400" />
                        </Link>

                        <div className="flex gap-3">
                            <Link to="/login" className="bg-white/80 dark:bg-zinc-800/80 border border-pink-200 dark:border-pink-800 text-pink-600 dark:text-pink-200 px-5 py-2.5 rounded-full text-sm font-medium hover:bg-pink-50 dark:hover:bg-pink-900/30 transition-colors shadow-sm flex items-center gap-2">
                                Log In
                            </Link>
                            <Link to="/wardrobe" className="bg-gradient-to-r from-pink-400 to-rose-300 hover:from-pink-500 hover:to-pink-400 text-white px-6 py-2.5 rounded-full text-sm font-medium transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 flex items-center gap-2">
                                <Sparkles className="w-4 h-4 animate-pulse" />
                                My Wardrobe
                            </Link>
                        </div>

                        <button onClick={toggleDarkMode} className="p-2 rounded-full hover:bg-pink-100 dark:hover:bg-pink-900/30 transition-colors">
                            {darkMode ? <Sun className="w-5 h-5 text-pink-300" /> : <Moon className="w-5 h-5 text-pink-400" />}
                        </button>
                    </div>

                    <div className="md:hidden flex items-center">
                        <button className="p-2 rounded-md hover:bg-pink-100 dark:hover:bg-pink-900/30">
                            <Menu className="w-6 h-6 text-pink-500" />
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}
