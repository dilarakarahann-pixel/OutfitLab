import { Github, Heart, Sparkles } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-white dark:bg-zinc-900 border-t border-pink-100 dark:border-pink-900/30 pt-12 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-4 gap-8 mb-8">
                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center gap-2 mb-4 group cursor-default">
                            <Heart className="text-pink-500 w-6 h-6 fill-current group-hover:animate-ping" />
                            <span className="font-serif font-bold text-xl text-gray-900 dark:text-white">OutfitLab</span>
                        </div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            A sweet frontend-based web application to help you plan, organize, and visualize your daily style with love and sparkles.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-bold text-gray-900 dark:text-white mb-4">Product</h4>
                        <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                            <li><a href="#" className="hover:text-pink-500 transition-colors hover:translate-x-1 inline-block transform">Wardrobe</a></li>
                            <li><a href="#" className="hover:text-pink-500 transition-colors hover:translate-x-1 inline-block transform">Outfit Planner</a></li>
                            <li><a href="#" className="hover:text-pink-500 transition-colors hover:translate-x-1 inline-block transform">Style Stats</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold text-gray-900 dark:text-white mb-4">Project</h4>
                        <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                            <li><a href="#" className="hover:text-pink-500 transition-colors hover:translate-x-1 inline-block transform">Objectives</a></li>
                            <li><a href="#" className="hover:text-pink-500 transition-colors hover:translate-x-1 inline-block transform">Scope</a></li>
                            <li><a href="#" className="hover:text-pink-500 transition-colors hover:translate-x-1 inline-block transform">Methodology</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold text-gray-900 dark:text-white mb-4">Technologies</h4>
                        <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                            <li>React.js</li>
                            <li>Tailwind CSS</li>
                            <li>HTML5 / CSS3</li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-pink-100 dark:border-pink-900/30 pt-8 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 md:mb-0 flex items-center gap-1">
                        © 2023 OutfitLab Project. Crafted with <Heart className="w-3 h-3 text-pink-500 fill-current" /> and <Sparkles className="w-3 h-3 text-rose-300" />
                    </p>
                    <div className="flex space-x-6">
                        <a href="#" className="text-gray-400 hover:text-pink-500 transition-colors">
                            <span className="sr-only">GitHub</span>
                            <Github className="w-5 h-5" />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
