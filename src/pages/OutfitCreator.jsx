
import { useState, useRef } from 'react';
import { Search, Plus, X, RotateCcw, Shuffle, Heart, ZoomIn, ZoomOut, Check, ChevronDown, GripHorizontal } from 'lucide-react';

const wardrobeItems = [
    { id: 1, name: "Pink Off-Shoulder Top", category: "Tops", image: "/images/pink_top.jpg" },
    { id: 2, name: "Straight Leg Blue Jeans", category: "Bottoms", image: "/images/blue_jeans.jpg" },
    { id: 3, name: "Givenchy Shark Boots", category: "Shoes", image: "/images/givenchy_boots.jpg" },
    { id: 4, name: "Navy Retro Sneakers", category: "Shoes", image: "/images/navy_sneakers.jpg" },
    { id: 5, name: "Chestnut Mini Boots", category: "Shoes", image: "/images/ugg_boots.jpg" },
    { id: 9, name: "Bottega Veneta Jodie Pink", category: "Accessories", image: "/images/bottega_pink.jpg" },
    { id: 10, name: "Bottega Veneta Jodie White", category: "Accessories", image: "/images/bottega_white.jpg" },
    { id: 11, name: "Chanel Flap Bag Brown", category: "Accessories", image: "/images/chanel_brown.jpg" },
    { id: 12, name: "Hermes Birkin Brown", category: "Accessories", image: "/images/hermes_brown.jpg" },
    { id: 13, name: "Brown Wool Coat", category: "Outerwear", image: "/images/wool_coat_brown.jpg" },
    { id: 14, name: "Beige Crop Jacket", category: "Outerwear", image: "/images/beige_crop_jacket.jpg" },
    { id: 15, "name": "Olive Belted Jacket", category: "Outerwear", image: "/images/olive_belted_jacket.jpg" },
    { id: 16, name: "Black Mini Dress", category: "Dresses", image: "/images/black_mini_dress.jpg" },
    { id: 17, name: "Dark Wide Leg Jeans", category: "Bottoms", image: "/images/dark_wide_leg_jeans.jpg" },
    { id: 18, name: "White Ruffle Skirt", category: "Bottoms", image: "/images/white_ruffle_skirt.jpg" },
    { id: 19, name: "Silver Sequin Skirt", category: "Bottoms", image: "/images/silver_sequin_skirt.jpg" },
    { id: 20, name: "Cable Knit Sweater", category: "Tops", image: "/images/white_cable_knit.jpg" }
];

export default function OutfitCreator() {
    const [canvasItems, setCanvasItems] = useState([
        { ...wardrobeItems[0], x: 50, y: 30, rotation: -2, id: 'init-1' },
        { ...wardrobeItems[3], x: 50, y: 60, rotation: 3, id: 'init-2' },
        { ...wardrobeItems[5], x: 60, y: 80, rotation: 15, id: 'init-3' },
    ]);
    const canvasRef = useRef(null);

    // Initial Drag from Sidebar
    const handleDragStart = (e, item, isCanvasItem = false) => {
        const dragData = JSON.stringify({ item, isCanvasItem });
        e.dataTransfer.setData('application/json', dragData);
        e.dataTransfer.effectAllowed = 'move';
    };

    const handleDragOver = (e) => {
        e.preventDefault(); // Necessary to allow dropping
        e.dataTransfer.dropEffect = 'move';
    };

    const handleDrop = (e) => {
        e.preventDefault();

        if (!canvasRef.current) return;

        const rect = canvasRef.current.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;

        try {
            const data = JSON.parse(e.dataTransfer.getData('application/json'));
            const { item, isCanvasItem } = data;

            if (isCanvasItem) {
                // Move existing item
                setCanvasItems(prev => prev.map(i =>
                    i.id === item.id ? { ...i, x, y } : i
                ));
            } else {
                // Add new item from sidebar
                const newItem = {
                    ...item,
                    x,
                    y,
                    rotation: (Math.random() - 0.5) * 20,
                    id: Date.now()
                };
                setCanvasItems(prev => [...prev, newItem]);
            }
        } catch (err) {
            console.error("Drop error", err);
        }
    };

    const removeItem = (id) => {
        setCanvasItems(prev => prev.filter(item => item.id !== id));
    };

    const clearCanvas = () => setCanvasItems([]);

    const shuffleItems = () => {
        // Randomly pick 3 items
        const shuffled = [...wardrobeItems].sort(() => 0.5 - Math.random()).slice(0, 3);
        const newCanvasItems = shuffled.map((item, i) => ({
            ...item,
            x: 40 + i * 10,
            y: 30 + i * 20,
            rotation: (Math.random() - 0.5) * 30,
            id: Date.now() + i
        }));
        setCanvasItems(newCanvasItems);
    };

    return (
        <div className="flex h-[calc(100vh-5rem)] overflow-hidden bg-pink-50 dark:bg-zinc-900">
            {/* Sidebar */}
            <aside className="w-80 flex flex-col bg-white dark:bg-zinc-800 border-r border-pink-100 dark:border-zinc-700 shadow-xl shrink-0 z-20">
                <div className="p-6 border-b border-pink-100 dark:border-zinc-700">
                    <div className="flex items-center justify-between mb-5">
                        <h2 className="text-lg font-bold text-gray-800 dark:text-white flex items-center gap-2">
                            Wardrobe
                        </h2>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                    {["Tops", "Bottoms", "Shoes", "Outerwear"].map(category => {
                        const items = wardrobeItems.filter(item => item.category === category);
                        return (
                            <details key={category} className="group" open={items.length > 0}>
                                <summary className="flex cursor-pointer items-center justify-between rounded-2xl px-4 py-3 hover:bg-gray-50 dark:hover:bg-zinc-700 transition-colors select-none">
                                    <span className="font-bold text-gray-700 dark:text-gray-200">{category}</span>
                                    <ChevronDown className="w-4 h-4 text-pink-300 transition-transform group-open:rotate-180" />
                                </summary>
                                <div className="grid grid-cols-2 gap-3 p-2 mt-1">
                                    {items.map(item => (
                                        <div
                                            key={item.id}
                                            draggable
                                            onDragStart={(e) => handleDragStart(e, item)}
                                            onClick={() => {
                                                setCanvasItems(prev => [...prev, { ...item, x: 50, y: 50, rotation: 0, id: Date.now() }])
                                            }}
                                            className="group/item relative bg-white dark:bg-zinc-900 rounded-2xl p-2 border border-pink-100 dark:border-zinc-700 hover:border-pink-500 cursor-grab active:cursor-grabbing shadow-sm transition-all hover:shadow-md hover:shadow-pink-100 dark:hover:shadow-none"
                                        >
                                            <div className="aspect-square rounded-xl bg-pink-50 dark:bg-zinc-800 mb-2 overflow-hidden flex items-center justify-center">
                                                <img src={item.image} alt={item.name} className="w-full h-full object-cover pointer-events-none" />
                                            </div>
                                            <p className="text-xs font-bold text-center text-gray-600 dark:text-gray-300 truncate">{item.name}</p>
                                        </div>
                                    ))}
                                </div>
                            </details>
                        );
                    })}
                </div>
            </aside>

            {/* Main Canvas Area */}
            <main className="flex-1 flex flex-col min-w-0 relative">

                {/* Overlay Pattern */}
                <div className="absolute inset-0 z-0 opacity-[0.4] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#f472b6 1.5px, transparent 1.5px)', backgroundSize: '24px 24px' }}></div>

                {/* Toolbar */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 z-10 relative pointer-events-none">
                    <div className="flex-1 max-w-2xl w-full pointer-events-auto">
                        <input className="text-3xl font-extrabold bg-transparent border-0 border-b-2 border-transparent hover:border-pink-300 focus:border-pink-500 focus:ring-0 px-1 py-1 w-full transition-colors text-gray-800 dark:text-white placeholder-pink-400/50 outline-none" placeholder="Outfit Name" type="text" defaultValue="Summer Brunch 2024" />
                    </div>

                    <div className="flex items-center gap-3 pointer-events-auto">
                        <button onClick={clearCanvas} className="flex items-center justify-center w-11 h-11 rounded-full bg-white/80 dark:bg-zinc-800 text-pink-500 hover:text-pink-600 hover:bg-white shadow-sm hover:shadow-md transition-all" title="Clear Canvas">
                            <RotateCcw className="w-5 h-5" />
                        </button>
                        <button onClick={shuffleItems} className="flex items-center justify-center w-11 h-11 rounded-full bg-white/80 dark:bg-zinc-800 text-pink-500 hover:text-pink-600 hover:bg-white shadow-sm hover:shadow-md transition-all" title="Shuffle Items">
                            <Shuffle className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Drop Zone Canvas */}
                <div className="flex-1 p-6 min-h-0 z-0 relative">
                    <div
                        ref={canvasRef}
                        onDragOver={handleDragOver}
                        onDrop={handleDrop}
                        className="w-full h-full bg-white/40 dark:bg-zinc-900/40 backdrop-blur-md rounded-3xl shadow-xl border-2 border-dashed border-pink-300 dark:border-zinc-700 relative overflow-hidden transition-colors"
                    >
                        {canvasItems.length === 0 && (
                            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                                <div className="w-28 h-28 rounded-full bg-white/60 dark:bg-zinc-800 flex items-center justify-center mb-4 ring-8 ring-pink-100/50 dark:ring-zinc-800/50">
                                    <Check className="w-12 h-12 text-pink-200" />
                                </div>
                                <p className="text-pink-400 dark:text-gray-500 font-bold text-lg">Drag items here</p>
                            </div>
                        )}

                        {canvasItems.map((item) => (
                            <div
                                key={item.id}
                                draggable
                                onDragStart={(e) => handleDragStart(e, item, true)}
                                className="absolute w-44 cursor-move active:scale-105 transition-transform group/item"
                                style={{
                                    top: `${item.y}%`,
                                    left: `${item.x}%`,
                                    transform: `translate(-50%, -50%) rotate(${item.rotation}deg)`,
                                    zIndex: 10
                                }}
                            >
                                <div className="relative">
                                    <button
                                        onClick={(e) => { e.stopPropagation(); removeItem(item.id); }}
                                        className="absolute -top-3 -right-3 w-7 h-7 bg-white border border-pink-200 rounded-full text-red-500 flex items-center justify-center shadow-md z-20 cursor-pointer hover:bg-red-50 hover:scale-110 transition-all opacity-0 group-hover/item:opacity-100"
                                    >
                                        <X className="w-4 h-4" />
                                    </button>
                                    <img src={item.image} alt={item.name} className="w-full drop-shadow-xl pointer-events-none select-none" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </main>
        </div>
    );
}
