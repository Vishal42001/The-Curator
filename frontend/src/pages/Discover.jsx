import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Clock, Award, Zap, Filter } from 'lucide-react';
import TiltCard from '../components/TiltCard';

const Discover = () => {
    const [selectedCategory, setSelectedCategory] = useState('trending');

    const categories = [
        { id: 'trending', name: 'Trending Now', icon: TrendingUp, color: 'from-pink-500 to-rose-500' },
        { id: 'recent', name: 'Recently Added', icon: Clock, color: 'from-blue-500 to-cyan-500' },
        { id: 'acclaimed', name: 'Critically Acclaimed', icon: Award, color: 'from-yellow-500 to-orange-500' },
        { id: 'popular', name: 'Popular This Week', icon: Zap, color: 'from-purple-500 to-violet-500' }
    ];

    const mockItems = [
        { id: 1, title: 'Dune: Part Two', year: '2024', genre: 'Sci-Fi', rating: 8.9, poster: 'https://via.placeholder.com/300x450/1a1a2e/eee?text=Dune+2' },
        { id: 2, title: 'Oppenheimer', year: '2023', genre: 'Biography', rating: 8.5, poster: 'https://via.placeholder.com/300x450/2d1b3d/eee?text=Oppenheimer' },
        { id: 3, title: 'The Holdovers', year: '2023', genre: 'Drama', rating: 7.9, poster: 'https://via.placeholder.com/300x450/1e3a5f/eee?text=Holdovers' },
        { id: 4, title: 'Poor Things', year: '2023', genre: 'Fantasy', rating: 8.1, poster: 'https://via.placeholder.com/300x450/3d1e3a/eee?text=Poor+Things' },
        { id: 5, title: 'Killers of the Flower Moon', year: '2023', genre: 'Crime', rating: 7.8, poster: 'https://via.placeholder.com/300x450/1e3d2f/eee?text=Killers' },
        { id: 6, title: 'The Zone of Interest', year: '2023', genre: 'Drama', rating: 7.5, poster: 'https://via.placeholder.com/300x450/3d2f1e/eee?text=Zone' },
        { id: 7, title: 'Past Lives', year: '2023', genre: 'Romance', rating: 7.9, poster: 'https://via.placeholder.com/300x450/1e2f3d/eee?text=Past+Lives' },
        { id: 8, title: 'Anatomy of a Fall', year: '2023', genre: 'Thriller', rating: 7.7, poster: 'https://via.placeholder.com/300x450/2f1e3d/eee?text=Anatomy' }
    ];

    return (
        <div className="min-h-screen pt-24 pb-16">
            <div className="container mx-auto px-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-12"
                >
                    <h1 className="text-6xl font-black mb-4 bg-gradient-to-r from-white via-white to-white/60 bg-clip-text text-transparent">
                        Discover
                    </h1>
                    <p className="text-xl text-white/60 max-w-2xl">
                        Explore curated selections of the finest entertainment from your personal archive
                    </p>
                </motion.div>

                {/* Category Filters */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="flex gap-4 mb-12 overflow-x-auto pb-4"
                >
                    {categories.map((category) => {
                        const Icon = category.icon;
                        return (
                            <motion.button
                                key={category.id}
                                onClick={() => setSelectedCategory(category.id)}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className={`relative px-6 py-4 rounded-2xl border transition-all flex items-center gap-3 whitespace-nowrap ${selectedCategory === category.id
                                        ? 'bg-white/10 border-white/30 backdrop-blur-xl'
                                        : 'bg-white/5 border-white/10 hover:border-white/20'
                                    }`}
                            >
                                <div className={`p-2 rounded-xl bg-gradient-to-br ${category.color}`}>
                                    <Icon className="w-4 h-4 text-white" />
                                </div>
                                <span className="font-bold text-white">{category.name}</span>
                            </motion.button>
                        );
                    })}
                </motion.div>

                {/* Content Grid */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
                >
                    {mockItems.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                        >
                            <TiltCard>
                                <div className="relative aspect-[2/3] rounded-2xl overflow-hidden bg-gradient-to-br from-black to-zinc-900 border border-white/10 group cursor-pointer">
                                    <img
                                        src={item.poster}
                                        alt={item.title}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />

                                    {/* Gradient Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                                    {/* Rating Badge */}
                                    <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-yellow-500/20 backdrop-blur-md border border-yellow-500/30">
                                        <span className="text-xs font-bold text-yellow-400">★ {item.rating}</span>
                                    </div>

                                    {/* Content */}
                                    <div className="absolute bottom-0 left-0 right-0 p-6">
                                        <span className="inline-block px-2 py-1 mb-2 text-[10px] font-bold uppercase tracking-wider text-white/70 bg-white/10 rounded-md backdrop-blur-sm">
                                            {item.genre}
                                        </span>
                                        <h3 className="text-lg font-bold text-white mb-1 line-clamp-2">
                                            {item.title}
                                        </h3>
                                        <p className="text-sm text-white/60">{item.year}</p>
                                    </div>
                                </div>
                            </TiltCard>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </div>
    );
};

export default Discover;
