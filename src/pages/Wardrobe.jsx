
import { useState } from 'react';
import { Plus, Heart, Search, Star, Edit, Trash2, Camera } from 'lucide-react';

const wardrobeItems = [
    {
        id: 1,
        name: "Pink Off-Shoulder Top",
        category: "Tops",
        image: "/images/pink_top.jpg"
    },
    {
        id: 2,
        name: "Straight Leg Blue Jeans",
        category: "Bottoms",
        image: "/images/blue_jeans.jpg"
    },
    {
        id: 3,
        name: "Givenchy Shark Boots",
        category: "Shoes",
        image: "/images/givenchy_boots.jpg"
    },
    {
        id: 4,
        name: "Navy Retro Sneakers",
        category: "Shoes",
        image: "/images/navy_sneakers.jpg"
    },
    {
        id: 5,
        name: "Chestnut Mini Boots",
        category: "Shoes",
        image: "/images/ugg_boots.jpg"
    },
    {
        id: 9,
        name: "Bottega Veneta Jodie Pink",
        category: "Accessories",
        image: "/images/bottega_pink.jpg"
    },
    {
        id: 10,
        name: "Bottega Veneta Jodie White",
        category: "Accessories",
        image: "/images/bottega_white.jpg"
    },
    {
        id: 11,
        name: "Chanel Flap Bag Brown",
        category: "Accessories",
        image: "/images/chanel_brown.jpg"
    },
    {
        id: 12,
        name: "Hermes Birkin Brown",
        category: "Accessories",
        image: "/images/hermes_brown.jpg"
    },
    {
        id: 13,
        name: "Brown Wool Coat",
        category: "Outerwear",
        image: "/images/wool_coat_brown.jpg"
    },
    {
        id: 14,
        name: "Beige Crop Jacket",
        category: "Outerwear",
        image: "/images/beige_crop_jacket.jpg"
    },
    {
        id: 15,
        name: "Olive Belted Jacket",
        category: "Outerwear",
        image: "/images/olive_belted_jacket.jpg"
    },
    {
        id: 16,
        name: "Black Mini Dress",
        category: "Dresses",
        image: "/images/black_mini_dress.jpg"
    },
    {
        id: 17,
        name: "Dark Wide Leg Jeans",
        category: "Bottoms",
        image: "/images/dark_wide_leg_jeans.jpg"
    },
    {
        id: 18,
        name: "White Ruffle Skirt",
        category: "Bottoms",
        image: "/images/white_ruffle_skirt.jpg"
    },
    {
        id: 19,
        name: "Silver Sequin Skirt",
        category: "Bottoms",
        image: "/images/silver_sequin_skirt.jpg"
    },
    {
        id: 20,
        name: "Cable Knit Sweater",
        category: "Tops",
        image: "/images/white_cable_knit.jpg"
    }
];

const categories = ["All", "Tops", "Bottoms", "Dresses", "Outerwear", "Shoes", "Accessories"];

export default function Wardrobe() {
    const [activeCategory, setActiveCategory] = useState("All");

    const filteredItems = activeCategory === "All"
        ? wardrobeItems
        : wardrobeItems.filter(item => item.category === activeCategory);

    return (
        <div className="flex-1 w-full max-w-[1440px] mx-auto px-6 py-8 md:py-12 z-10">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
                <div>
                    <div className="flex items-center gap-2 mb-2">
                        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">My Wardrobe</h2>
                        <Star className="text-pink-400 animate-pulse fill-current" />
                    </div>
                    <p className="text-gray-500 dark:text-gray-400 font-medium flex items-center gap-2">
                        <Heart className="text-pink-500 w-4 h-4 fill-current" />
                        {wardrobeItems.length} Items in your collection
                    </p>
                </div>

                <div className="flex flex-col md:flex-row gap-4 items-center">
                    <div className="hidden md:flex items-center bg-white dark:bg-zinc-800 rounded-full px-4 py-2.5 w-64 border border-pink-200 dark:border-zinc-700 focus-within:border-pink-500 focus-within:ring-2 focus-within:ring-pink-500/20 transition-all shadow-sm">
                        <Search className="text-gray-400 w-5 h-5" />
                        <input className="bg-transparent border-none text-sm w-full focus:outline-none text-gray-900 dark:text-white placeholder-gray-400 ml-2 p-0" placeholder="Search items..." type="text" />
                    </div>

                    <button className="group relative flex items-center justify-center gap-2 bg-pink-500 text-white hover:bg-pink-600 active:scale-95 rounded-full px-6 py-3.5 shadow-lg shadow-pink-500/30 transition-all hover:-translate-y-0.5 overflow-hidden">
                        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                        <Plus className="w-5 h-5 relative z-10" />
                        <span className="font-bold text-sm relative z-10">Add New Item</span>
                    </button>
                </div>
            </header>

            <div className="mb-10 overflow-x-auto no-scrollbar pb-2">
                <div className="flex gap-3 min-w-max">
                    {categories.map(category => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={`px-6 py-2.5 rounded-full text-sm font-bold shadow-sm transition-all hover:scale-105 ${activeCategory === category
                                ? "bg-pink-500 text-white shadow-md shadow-pink-500/20"
                                : "bg-white dark:bg-zinc-800 border border-pink-200 dark:border-zinc-700 text-gray-600 dark:text-gray-300 hover:bg-white hover:text-pink-500 hover:border-pink-300 dark:hover:bg-zinc-800"
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 md:gap-8">
                {filteredItems.map(item => (
                    <div key={item.id} className="group relative flex flex-col gap-3">
                        <div className="relative w-full aspect-[3/4] bg-white dark:bg-zinc-800 rounded-[2rem] overflow-hidden shadow-sm group-hover:shadow-xl group-hover:shadow-pink-100 dark:group-hover:shadow-none transition-all duration-300 group-hover:-translate-y-1">
                            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105" style={{ backgroundImage: `url('${item.image}')` }}></div>
                            <div className="absolute inset-0 bg-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 backdrop-blur-[2px]">
                                <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-gray-900 hover:text-pink-500 hover:scale-110 transition-all shadow-lg" title="Edit">
                                    <Edit className="w-5 h-5" />
                                </button>
                                <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-red-400 hover:bg-red-50 hover:scale-110 transition-all shadow-lg" title="Delete">
                                    <Trash2 className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                        <div>
                            <h3 className="font-bold text-gray-900 dark:text-white truncate">{item.name}</h3>
                            <p className="text-xs font-semibold text-pink-500/70 dark:text-gray-400 uppercase tracking-wider flex items-center gap-1">
                                <Star className="w-3 h-3 fill-current" /> {item.category}
                            </p>
                        </div>
                    </div>
                ))}

                <button className="group relative flex flex-col gap-3 h-full cursor-pointer">
                    <div className="relative w-full aspect-[3/4] bg-white/50 dark:bg-white/5 border-2 border-dashed border-pink-300 dark:border-zinc-700 rounded-[2rem] flex flex-col items-center justify-center gap-4 group-hover:border-pink-500 group-hover:bg-pink-500/5 transition-all">
                        <div className="w-16 h-16 rounded-full bg-white dark:bg-zinc-800 shadow-sm flex items-center justify-center group-hover:scale-110 transition-transform group-hover:text-pink-500">
                            <Camera className="w-8 h-8 text-gray-400 group-hover:text-pink-500 transition-colors" />
                        </div>
                        <p className="text-sm font-bold text-gray-400 group-hover:text-pink-500 transition-colors">Add New</p>
                    </div>
                </button>
            </div>
        </div>
    );
}
