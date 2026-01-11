import { Shirt, Check, Palette, Eye, Heart, MonitorSmartphone, Star, Zap, Layout } from 'lucide-react';

export default function Features() {
    return (
        <div className="pt-24 pb-20 min-h-screen bg-pink-50 dark:bg-zinc-900">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <span className="inline-flex items-center gap-2 py-2 px-4 rounded-full bg-white dark:bg-pink-900/30 text-pink-500 text-xs font-bold uppercase tracking-wider shadow-sm mb-6">
                        <Star className="w-3 h-3" />
                        Explore Capabilities
                        <Star className="w-3 h-3" />
                    </span>
                    <h1 className="font-serif text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                        Powerful Features, <br />
                        <span className="text-pink-500 italic">Beautifully Designed</span>
                    </h1>
                    <p className="text-xl text-gray-600 dark:text-pink-100 max-w-2xl mx-auto font-light leading-relaxed">
                        Discover how OutfitLab transforms your daily routine with smart, aesthetic, and functional tools.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[
                        {
                            title: "Digital Wardrobe",
                            desc: "Digitize your closet. Add items, categorize them, and keep track of everything you own in one beautiful place.",
                            icon: Shirt,
                            color: "pink"
                        },
                        {
                            title: "Outfit Creator",
                            desc: "The heart of OutfitLab. Drag and drop items onto a canvas to visualize your look before you wear it.",
                            icon: Check,
                            color: "rose"
                        },
                        {
                            title: "Smart Filtering",
                            desc: "Find that specific pink top instantly. Filter by category, color, or season with our intuitive search system.",
                            icon: Palette,
                            color: "fuchsia"
                        },
                        {
                            title: "Visual Aesthetic",
                            desc: "Enjoy a clutter-free, pastel-themed interface designed to spark joy and creativity every time you log in.",
                            icon: Eye,
                            color: "pink"
                        },
                        {
                            title: "Save Your Looks",
                            desc: "Create multiple outfits and save them. Build a library of go-to looks for work, dates, or casual days.",
                            icon: Heart,
                            color: "rose"
                        },
                        {
                            title: "Fully Responsive",
                            desc: "Access your wardrobe from anywhere. OutfitLab is perfectly optimized for desktop, tablet, and mobile.",
                            icon: MonitorSmartphone,
                            color: "fuchsia"
                        },
                        {
                            title: "Instant Search",
                            desc: "Real-time search capabilities let you find items by name or tag without reloading the page.",
                            icon: Zap,
                            color: "pink"
                        },
                        {
                            title: "Clean Layout",
                            desc: "No distractions. Just your clothes and your creativity, presented in a modern grid layout.",
                            icon: Layout,
                            color: "rose"
                        }
                    ].map((feature, index) => (
                        <div key={index} className="bg-white dark:bg-zinc-800 p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-pink-100 dark:border-pink-900/50 group hover:-translate-y-2">
                            <div className={`w-14 h-14 bg-${feature.color}-100 dark:bg-${feature.color}-900/40 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-pink-500 group-hover:text-white transition-all duration-300 group-hover:scale-110 shadow-sm`}>
                                <feature.icon className={`text-${feature.color}-500 dark:text-${feature.color}-300 w-7 h-7 group-hover:text-white transition-colors`} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-pink-500 transition-colors">
                                {feature.title}
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                                {feature.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
