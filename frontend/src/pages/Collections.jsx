import React from 'react';
import { motion } from 'framer-motion';
import { Film, Heart, Star, Sparkles, Trophy, Ghost, Laugh, Sword } from 'lucide-react';

const Collections = () => {
    const collections = [
        {
            id: 1,
            title: 'Award Winners',
            description: 'Oscar, Emmy, and Golden Globe champions',
            icon: Trophy,
            color: 'from-yellow-500 to-amber-600',
            count: 342,
            bgImage: 'https://via.placeholder.com/600x400/1a1a2e/eee?text=Awards'
        },
        {
            id: 2,
            title: 'Hidden Gems',
            description: 'Underrated masterpieces waiting to be discovered',
            icon: Sparkles,
            color: 'from-purple-500 to-pink-600',
            count: 128,
            bgImage: 'https://via.placeholder.com/600x400/2d1b3d/eee?text=Hidden+Gems'
        },
        {
            id: 3,
            title: 'Cult Classics',
            description: 'Films that defined generations',
            icon: Film,
            color: 'from-blue-500 to-cyan-600',
            count: 215,
            bgImage: 'https://via.placeholder.com/600x400/1e3a5f/eee?text=Cult+Classics'
        },
        {
            id: 4,
            title: 'Feel-Good Favorites',
            description: 'Uplifting stories for when you need them most',
            icon: Heart,
            color: 'from-rose-500 to-red-600',
            count: 189,
            bgImage: 'https://via.placeholder.com/600x400/3d1e3a/eee?text=Feel+Good'
        },
        {
            id: 5,
            title: 'Cinematic Excellence',
            description: 'Visually stunning films that push boundaries',
            icon: Star,
            color: 'from-indigo-500 to-blue-600',
            count: 267,
            bgImage: 'https://via.placeholder.com/600x400/1e2f3d/eee?text=Excellence'
        },
        {
            id: 6,
            title: 'Horror Essentials',
            description: 'Spine-chilling tales that defined the genre',
            icon: Ghost,
            color: 'from-red-600 to-orange-600',
            count: 156,
            bgImage: 'https://via.placeholder.com/600x400/2f1e1e/eee?text=Horror'
        },
        {
            id: 7,
            title: 'Comedy Gold',
            description: 'Guaranteed laughs from comedy legends',
            icon: Laugh,
            color: 'from-green-500 to-emerald-600',
            count: 298,
            bgImage: 'https://via.placeholder.com/600x400/1e3d2f/eee?text=Comedy'
        },
        {
            id: 8,
            title: 'Epic Adventures',
            description: 'Grand journeys across fantastical worlds',
            icon: Sword,
            color: 'from-orange-500 to-red-600',
            count: 174,
            bgImage: 'https://via.placeholder.com/600x400/3d2f1e/eee?text=Adventures'
        }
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
                        Collections
                    </h1>
                    <p className="text-xl text-white/60 max-w-2xl">
                        Handcrafted collections organized by theme, mood, and cinematic excellence
                    </p>
                </motion.div>

                {/* Collections Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {collections.map((collection, index) => {
                        const Icon = collection.icon;
                        return (
                            <motion.div
                                key={collection.id}
                                initial={{ opacity: 0, y: 40 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.08 }}
                                whileHover={{ scale: 1.02 }}
                                className="group cursor-pointer"
                            >
                                <div className="relative h-64 rounded-3xl overflow-hidden bg-gradient-to-br from-black to-zinc-900 border border-white/10">
                                    {/* Background Image */}
                                    <img
                                        src={collection.bgImage}
                                        alt={collection.title}
                                        className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-30 transition-opacity duration-500"
                                    />

                                    {/* Gradient Overlay */}
                                    <div className={`absolute inset-0 bg-gradient-to-br ${collection.color} opacity-20 group-hover:opacity-30 transition-opacity`} />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

                                    {/* Content */}
                                    <div className="relative h-full p-8 flex flex-col justify-between">
                                        {/* Icon & Count */}
                                        <div className="flex items-start justify-between">
                                            <div className={`p-4 rounded-2xl bg-gradient-to-br ${collection.color} shadow-lg`}>
                                                <Icon className="w-7 h-7 text-white" />
                                            </div>
                                            <div className="px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20">
                                                <span className="text-sm font-bold text-white">{collection.count} titles</span>
                                            </div>
                                        </div>

                                        {/* Title & Description */}
                                        <div>
                                            <h3 className="text-3xl font-black text-white mb-2 group-hover:translate-x-2 transition-transform">
                                                {collection.title}
                                            </h3>
                                            <p className="text-white/70 leading-relaxed">
                                                {collection.description}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Hover Shine Effect */}
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default Collections;
