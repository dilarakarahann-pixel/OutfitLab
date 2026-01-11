import { Star, ArrowRight, Sparkles, Heart, Shirt, Check, Palette, Eye, MonitorSmartphone } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
    return (
        <>
            {/* Hero Section */}
            <header className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
                {/* Decorative elements - reimplemented with absolute positioning and SVGs */}
                <div className="absolute top-24 left-[10%] text-pink-400 w-10 h-10 animate-pulse">
                    <Sparkles className="w-full h-full" />
                </div>
                <div className="absolute top-40 right-[15%] text-rose-300 w-14 h-14 opacity-80 animate-bounce">
                    <Sparkles className="w-full h-full" />
                </div>
                <div className="absolute bottom-32 left-[20%] text-pink-200 w-8 h-8">
                    <Sparkles className="w-full h-full" />
                </div>

                <div className="absolute inset-0 z-0 opacity-40 dark:opacity-20 pointer-events-none">
                    <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-pink-400/20 to-transparent rounded-bl-full transform translate-x-1/4 -translate-y-1/4 blur-3xl"></div>
                    <div className="absolute bottom-0 left-0 w-1/2 h-full bg-gradient-to-r from-rose-300/30 to-transparent rounded-tr-full transform -translate-x-1/4 translate-y-1/4 blur-3xl"></div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center max-w-3xl mx-auto">
                        <span className="inline-flex items-center gap-2 py-2 px-5 rounded-full bg-white/80 dark:bg-pink-900/40 text-pink-600 dark:text-pink-200 text-xs font-bold tracking-wide uppercase mb-8 shadow-sm border border-pink-200 dark:border-pink-800 backdrop-blur-sm animate-bounce">
                            <Sparkles className="w-4 h-4" />
                            Sparkle & Shine Your Style
                            <Sparkles className="w-4 h-4" />
                        </span>
                        <h1 className="font-serif text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-8 leading-tight drop-shadow-sm">
                            Curate Your Style, <br /><span className="bg-clip-text text-transparent bg-gradient-to-r from-pink-400 via-pink-400 to-rose-300 italic">With a Little Sparkle</span>
                        </h1>
                        <p className="text-xl text-gray-600 dark:text-pink-100 mb-10 leading-relaxed font-light">
                            Say goodbye to closet chaos. OutfitLab brings a magical, heart-warming touch to organizing your wardrobe and planning your cutest looks.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-5 justify-center">
                            <Link to="/login" className="group bg-white dark:bg-zinc-800 text-pink-600 dark:text-pink-200 border-2 border-pink-200 dark:border-pink-700 px-8 py-4 rounded-full text-lg font-bold hover:bg-pink-50 dark:hover:bg-pink-900/30 transition-all duration-300 flex items-center justify-center gap-2 shadow-sm hover:shadow-pink-200/50">
                                <span>Sign Up Now</span>
                                <Star className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" />
                            </Link>
                            <Link to="/outfit-creator" className="group bg-gradient-to-br from-pink-400 to-rose-300 text-white px-8 py-4 rounded-full text-lg font-bold shadow-lg shadow-pink-300/50 hover:shadow-xl hover:shadow-pink-400/50 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2 relative overflow-hidden">
                                <span className="relative z-10">Create Outfit</span>
                                <Sparkles className="w-4 h-4 relative z-10" />
                                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 rounded-full"></div>
                            </Link>
                        </div>
                        <div className="mt-10 flex justify-center items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                            <span className="flex h-3 w-3 relative">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-3 w-3 bg-pink-500"></span>
                            </span>
                            <span className="font-medium text-pink-600 dark:text-pink-300 flex items-center gap-1">
                                Start organizing your dream closet today
                                <Heart className="w-3 h-3 fill-current" />
                            </span>
                        </div>
                    </div>
                </div>
            </header>

            {/* Why OutfitLab Section */}
            <section className="py-20 bg-white dark:bg-zinc-800 rounded-t-[3rem] relative z-20 shadow-lg shadow-pink-100/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                        <div className="relative order-2 md:order-1 group">
                            <div className="absolute inset-0 bg-gradient-to-tr from-rose-300/30 to-pink-400/30 rounded-2xl transform rotate-3 scale-105 transition-transform group-hover:rotate-1 blur-sm"></div>
                            <img
                                alt="Disorganized pile of clothes vs organized wardrobe"
                                className="relative rounded-2xl shadow-2xl w-full object-cover h-[500px] border-4 border-white dark:border-zinc-700"
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuByKoWTXlNeQa6tfMV8gJltndsGGK6eKB_nQjRx0ujag06NxCHvfLhJRqSK0eQsmV3mNk2XDIrDVmRqp2k9d-T-ZIbWLpl40BdwNHzn1QSwonXX0PJREbNntlLrnrVk7aANoXfYy3S88RKNkzeKAPInVW4G1dpPOz9Vot9ipVk7MrmfE9KI5SENBLmcy2oBJYn2HSh67oEj8PXGDqEm08Hzq0GQGN1em5arwhKQC26CYMCG9Dn2VVPbpxB-Pkgb7tzds3hvZjmoHjLz"
                            />
                        </div>
                        <div className="order-1 md:order-2">
                            <h2 className="font-serif text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
                                Why OutfitLab?
                                <Sparkles className="text-pink-400 animate-pulse" />
                            </h2>
                            <p className="text-gray-600 dark:text-gray-300 mb-6 text-lg">
                                Choosing daily outfit combinations can be time-consuming and disorganized. Our sweet pink theme isn't just for show—it's designed to make planning your day feel magical and stress-free.
                            </p>
                            <p className="text-gray-600 dark:text-gray-300 mb-8 text-lg">
                                The motivation behind <strong className="text-pink-500 font-serif italic">OutfitLab</strong> is to solve this real-life problem by providing a simple, visual, and aesthetic digital wardrobe system that sparkles with joy.
                            </p>
                            <ul className="space-y-4">
                                {[
                                    "Save time getting dressed in the morning",
                                    "Rediscover items hidden in your closet",
                                    "Plan outfits visually without the mess"
                                ].map((item, index) => (
                                    <li key={index} className="flex items-start bg-pink-50 dark:bg-pink-900/20 p-4 rounded-xl hover:bg-pink-100 transition-colors">
                                        <div className="bg-white dark:bg-zinc-800 p-1.5 rounded-full mr-3 shadow-sm text-pink-500">
                                            <Star className="w-4 h-4 fill-current" />
                                        </div>
                                        <span className="text-gray-700 dark:text-gray-200 font-medium">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-24 bg-pink-50 dark:bg-zinc-900 relative overflow-hidden" id="features">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center mb-16">
                        <h2 className="font-serif text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">Core Features</h2>
                        <p className="text-gray-600 dark:text-pink-200 max-w-2xl mx-auto">
                            Designed with a frontend-focused approach to help you organize daily outfit combinations in a visually structured way.
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            { title: "Digital Wardrobe", desc: "Add clothing items to your personal wardrobe. Categorize them as tops, bottoms, and shoes for easy access.", icon: Shirt, color: "pink" },
                            { title: "Outfit Creation", desc: "Mix and match items visually. Create and preview outfit combinations on a digital canvas before you wear them.", icon: Check, color: "rose" },
                            { title: "Smart Filtering", desc: "Filter clothing items based on category and color. Find exactly what you need in seconds.", icon: Palette, color: "fuchsia" },
                        ].map((feature, index) => (
                            <div key={index} className="bg-white dark:bg-zinc-800 p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-pink-100 dark:border-pink-900/50 hover:border-pink-400 group hover:-translate-y-1">
                                <div className={`w-14 h-14 bg-${feature.color}-100 dark:bg-${feature.color}-900/40 rounded-xl flex items-center justify-center mb-6 group-hover:bg-pink-400 group-hover:text-white transition-all duration-300 group-hover:scale-110`}>
                                    <feature.icon className={`text-${feature.color}-500 dark:text-${feature.color}-300 w-6 h-6 group-hover:text-white`} />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-pink-500 transition-colors">{feature.title}</h3>
                                <p className="text-gray-600 dark:text-gray-400">
                                    {feature.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="py-20 bg-pink-50/50 dark:bg-zinc-900 relative" id="team">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center mb-16">
                        <h2 className="font-serif text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">Meet the Team</h2>
                        <p className="text-gray-600 dark:text-gray-400">The minds behind OutfitLab's frontend development.</p>
                    </div>
                    <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        {/* Team Member 1 */}
                        <div className="bg-white dark:bg-zinc-800 p-8 rounded-2xl shadow-sm text-center border border-pink-100 dark:border-pink-900/30 hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden group">
                            <div className="w-24 h-24 mx-auto bg-gradient-to-br from-pink-400 to-orange-300 rounded-full mb-6 p-1 shadow-lg shadow-pink-200 dark:shadow-none relative">
                                <img alt="Yağmur Gülhan" className="w-full h-full object-cover rounded-full border-4 border-white dark:border-zinc-700 relative z-10" src="/images/yagmur_real.jpg" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white">Yağmur Gülhan</h3>
                            <p className="text-pink-500 text-sm font-medium mb-4">220408025</p>
                            <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2 text-left bg-pink-50 dark:bg-zinc-800/50 p-4 rounded-lg border border-pink-100 dark:border-pink-900/20">
                                <li>• Application architecture design</li>
                                <li>• State management & logic</li>
                                <li>• Outfit creation functionality</li>
                                <li>• Component integration</li>
                            </ul>
                        </div>
                        {/* Team Member 2 */}
                        <div className="bg-white dark:bg-zinc-800 p-8 rounded-2xl shadow-sm text-center border border-pink-100 dark:border-pink-900/30 hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden group">
                            <div className="w-24 h-24 mx-auto bg-gradient-to-br from-rose-300 to-green-300 rounded-full mb-6 p-1 shadow-lg shadow-pink-200 dark:shadow-none relative">
                                <img alt="Dilara Karahan" className="w-full h-full object-cover rounded-full border-4 border-white dark:border-zinc-700 relative z-10" src="/images/dilara_real.png" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white">Dilara Karahan</h3>
                            <p className="text-pink-500 text-sm font-medium mb-4">220408039</p>
                            <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2 text-left bg-pink-50 dark:bg-zinc-800/50 p-4 rounded-lg border border-pink-100 dark:border-pink-900/20">
                                <li>• User interface & visual design</li>
                                <li>• Reusable UI components</li>
                                <li>• Responsive layout implementation</li>
                                <li>• Styling optimization</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
