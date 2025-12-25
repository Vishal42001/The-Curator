import React, { useState } from 'react';
import axios from 'axios';
import { Search, Sparkles, Play, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import TiltCard from '../components/TiltCard';
import ParallaxHero from '../components/ParallaxHero';
import RotatingText from '../components/RotatingText';
import { searchCache } from '../utils/searchCache';

const GlowingCard = ({ item, index }) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
                delay: index * 0.06,
                duration: 0.7,
                ease: [0.215, 0.610, 0.355, 1.000]
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="group relative"
        >
            <TiltCard className="h-full">
                <div className="relative aspect-[2/3] rounded-3xl overflow-hidden bg-gradient-to-br from-black to-zinc-900 border border-white/5">
                    <img
                        src={item.poster_url || 'https://via.placeholder.com/500x750?text=No+Poster'}
                        alt={item.title}
                        className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

                    <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        animate={isHovered ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                        transition={{ type: "spring", stiffness: 400, damping: 17 }}
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                    >
                        <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center">
                            <Play className="w-6 h-6 text-white fill-white ml-1" />
                        </div>
                    </motion.div>

                    <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                        <div className="flex items-center gap-2 mb-2">
                            <span className="px-2 py-0.5 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 text-[9px] font-black uppercase tracking-widest text-white/70">
                                {item.media_type}
                            </span>
                            <span className="text-[10px] font-bold text-white/40">{item.year}</span>
                            <div className="ml-auto flex items-center gap-1">
                                <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                                <span className="text-[10px] font-bold text-white/60">8.5</span>
                            </div>
                        </div>

                        <h3 className="text-xl font-bold text-white leading-tight mb-3 drop-shadow-lg">
                            {item.title}
                        </h3>

                        <p className="text-sm text-white/60 leading-relaxed line-clamp-2 group-hover:line-clamp-none transition-all duration-500 font-light">
                            {item.match_reason}
                        </p>
                    </div>
                </div>
            </TiltCard>
        </motion.div>
    );
};

const Home = () => {
    const [query, setQuery] = useState('');
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState({ response: '', movies: [], tv_shows: [] });
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [suggestions, setSuggestions] = useState([]);
    const [selectedIndex, setSelectedIndex] = useState(-1);

    const popularQueries = [
        "dark psychological thriller",
        "feel-good family movies",
        "mind-bending sci-fi",
        "epic war movies",
        "romantic comedy classics",
        "intense crime drama",
        "inspiring true stories",
        "supernatural horror"
    ];

    const updateSuggestions = (input) => {
        if (!input.trim()) {
            setSuggestions([]);
            setShowSuggestions(false);
            return;
        }

        const lowerInput = input.toLowerCase();
        const cached = searchCache.getAllQueries();
        const matchedCache = cached.filter(q => q.toLowerCase().includes(lowerInput));
        const matchedPopular = popularQueries.filter(q =>
            q.toLowerCase().includes(lowerInput) && !matchedCache.includes(q)
        );

        const combined = [...matchedCache, ...matchedPopular].slice(0, 6);
        setSuggestions(combined);
        setShowSuggestions(combined.length > 0);
        setSelectedIndex(-1);
    };

    const handleQueryChange = (e) => {
        const value = e.target.value;
        setQuery(value);
        updateSuggestions(value);
    };

    const selectSuggestion = (suggestion) => {
        setQuery(suggestion);
        setShowSuggestions(false);
        setSuggestions([]);
    };

    const handleKeyDown = (e) => {
        if (!showSuggestions) return;

        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setSelectedIndex(prev =>
                prev < suggestions.length - 1 ? prev + 1 : prev
            );
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setSelectedIndex(prev => prev > 0 ? prev - 1 : -1);
        } else if (e.key === 'Enter' && selectedIndex >= 0) {
            e.preventDefault();
            selectSuggestion(suggestions[selectedIndex]);
        } else if (e.key === 'Escape') {
            setShowSuggestions(false);
        }
    };

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!query.trim() || loading) return;

        setLoading(true);

        const cachedResult = searchCache.get(query);
        if (cachedResult) {
            setData(cachedResult);
            setLoading(false);
            return;
        }

        try {
            const res = await axios.post('http://localhost:8000/recommend', {
                user_query: query,
                user_profile: "Seeking extraordinary cinematic experiences."
            });
            setData(res.data);
            searchCache.set(query, res.data);
        } catch (err) {
            console.error(err);
            setData({ response: "Unable to connect to the archive.", items: [] });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen">
            <ParallaxHero>
                <section className="container mx-auto px-8 pt-32 pb-12">
                    <div className="max-w-5xl mx-auto text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2, duration: 0.8 }}
                            className="mb-12 max-w-3xl mx-auto"
                        >
                            <h1 className="text-5xl md:text-6xl font-black text-white mb-6 overflow-hidden">
                                <RotatingText
                                    texts={[
                                        'Welcome to The Curator',
                                        'Your AI Cinema Guide',
                                        'Discover Hidden Gems',
                                        '42,000+ Curated Titles',
                                        'Find Your Perfect Match'
                                    ]}
                                    rotationInterval={3000}
                                    staggerDuration={0.02}
                                    staggerFrom="first"
                                    mainClassName="justify-center"
                                />
                            </h1>
                            <p className="text-base text-white/60 leading-relaxed">
                                I'm your personal entertainment concierge, with access to a vault of 42,000+ films and series. Whether you crave cerebral sci-fi, heart-pounding thrillers, award-winning dramas, or guilty pleasures—I'll curate the perfect selection.
                            </p>
                        </motion.div>

                        <motion.form
                            onSubmit={handleSearch}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4, duration: 0.8 }}
                            className="relative max-w-3xl mx-auto group"
                        >
                            <div className="absolute -inset-1 bg-gradient-to-r from-violet-600 to-blue-600 rounded-3xl blur-xl opacity-20 group-hover:opacity-40 group-focus-within:opacity-40 transition-opacity duration-500" />

                            <div className="relative">
                                <div className="relative flex items-center bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl overflow-hidden group-focus-within:border-white/20 transition-all">
                                    <input
                                        type="text"
                                        placeholder="Describe a mood, genre, or vibe..."
                                        value={query}
                                        onChange={handleQueryChange}
                                        onKeyDown={handleKeyDown}
                                        onFocus={() => updateSuggestions(query)}
                                        onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                                        className="flex-1 bg-transparent px-8 py-5 text-lg text-white placeholder-white/30 outline-none"
                                    />
                                    <motion.button
                                        type="submit"
                                        disabled={loading}
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        className="m-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-blue-600 text-white font-bold text-sm flex items-center gap-2 shadow-lg shadow-violet-500/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                                    >
                                        {loading ? (
                                            <motion.div
                                                animate={{ rotate: 360 }}
                                                transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                                            >
                                                <Sparkles className="w-5 h-5" />
                                            </motion.div>
                                        ) : (
                                            <>
                                                <Search className="w-5 h-5" />
                                                DISCOVER
                                            </>
                                        )}
                                    </motion.button>
                                </div>

                                <AnimatePresence>
                                    {showSuggestions && suggestions.length > 0 && (
                                        <motion.div
                                            initial={{ opacity: 0, y: -10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -10 }}
                                            transition={{ duration: 0.2 }}
                                            className="absolute top-full mt-2 left-0 right-0 bg-white/10 backdrop-blur-2xl border border-white/10 rounded-2xl overflow-hidden shadow-2xl z-50"
                                        >
                                            {suggestions.map((suggestion, index) => (
                                                <motion.div
                                                    key={suggestion}
                                                    onMouseDown={() => selectSuggestion(suggestion)}
                                                    className={`px-6 py-3 cursor-pointer transition-colors ${index === selectedIndex
                                                        ? 'bg-white/20'
                                                        : 'hover:bg-white/10'
                                                        }`}
                                                    whileHover={{ x: 4 }}
                                                >
                                                    <div className="flex items-center gap-3">
                                                        <Search className="w-4 h-4 text-white/40" />
                                                        <span className="text-white/80 text-sm">{suggestion}</span>
                                                    </div>
                                                </motion.div>
                                            ))}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </motion.form>
                    </div>
                </section>
            </ParallaxHero>

            <section className="container mx-auto px-8 pb-32">
                <AnimatePresence mode="wait">
                    {(data.response || loading) && (
                        <motion.div
                            key="results"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="space-y-16"
                        >
                            {data.response && !loading && (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="max-w-4xl mx-auto"
                                >
                                    <div className="relative p-8 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 overflow-hidden group">
                                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />

                                        <div className="relative flex gap-6">
                                            <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center shadow-lg shadow-violet-500/20">
                                                <Sparkles className="w-7 h-7 text-white" />
                                            </div>
                                            <div>
                                                <p className="text-xs font-black uppercase tracking-[0.3em] text-white/40 mb-3">
                                                    THE CURATOR'S VERDICT
                                                </p>
                                                <p className="text-2xl font-light text-white/90 leading-relaxed">
                                                    "{data.response}"
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            )}

                            {loading ? (
                                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                                    {[...Array(10)].map((_, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            transition={{ delay: i * 0.05 }}
                                            className="aspect-[2/3] rounded-3xl bg-white/5 animate-pulse border border-white/10"
                                        />
                                    ))}
                                </div>
                            ) : (
                                <div className="space-y-16">
                                    {/* Movies Section */}
                                    {data.movies && data.movies.length > 0 && (
                                        <div>
                                            <motion.h2
                                                initial={{ opacity: 0, x: -20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                className="text-3xl font-bold text-white mb-6 flex items-center gap-3"
                                            >
                                                <span className="text-4xl">🎬</span>
                                                Movies
                                            </motion.h2>
                                            <motion.div
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                transition={{ delay: 0.2 }}
                                                className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6"
                                            >
                                                {data.movies.map((item, i) => (
                                                    <GlowingCard key={i} item={item} index={i} />
                                                ))}
                                            </motion.div>
                                        </div>
                                    )}

                                    {/* TV Shows Section */}
                                    {data.tv_shows && data.tv_shows.length > 0 && (
                                        <div>
                                            <motion.h2
                                                initial={{ opacity: 0, x: -20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: 0.3 }}
                                                className="text-3xl font-bold text-white mb-6 flex items-center gap-3"
                                            >
                                                <span className="text-4xl">📺</span>
                                                TV Shows
                                            </motion.h2>
                                            <motion.div
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                transition={{ delay: 0.4 }}
                                                className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6"
                                            >
                                                {data.tv_shows.map((item, i) => (
                                                    <GlowingCard key={i} item={item} index={i} />
                                                ))}
                                            </motion.div>
                                        </div>
                                    )}
                                </div>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>
            </section>
        </div>
    );
};

export default Home;
