import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Database, Zap, Shield, Code, Sparkles } from 'lucide-react';

const About = () => {
    const features = [
        {
            icon: Brain,
            title: 'AI-Powered Intelligence',
            description: 'Llama 3.2 language model understands your natural language queries and curates personalized recommendations.',
            color: 'from-purple-500 to-pink-500'
        },
        {
            icon: Database,
            title: 'Semantic Search',
            description: 'ChromaDB vector database with 42,000+ titles enables lightning-fast semantic search and contextual matching.',
            color: 'from-blue-500 to-cyan-500'
        },
        {
            icon: Zap,
            title: 'Instant Results',
            description: 'Smart caching system stores recent searches for instant retrieval and blazing-fast performance.',
            color: 'from-yellow-500 to-orange-500'
        },
        {
            icon: Shield,
            title: 'Privacy First',
            description: 'Everything runs locally. Your data never leaves your machine. Complete control and privacy.',
            color: 'from-green-500 to-emerald-500'
        }
    ];

    const techStack = [
        { name: 'React', description: 'Frontend framework', color: 'bg-blue-500/20 text-blue-400 border-blue-500/30' },
        { name: 'FastAPI', description: 'Backend server', color: 'bg-green-500/20 text-green-400 border-green-500/30' },
        { name: 'Llama 3.2', description: 'AI model', color: 'bg-purple-500/20 text-purple-400 border-purple-500/30' },
        { name: 'ChromaDB', description: 'Vector database', color: 'bg-orange-500/20 text-orange-400 border-orange-500/30' },
        { name: 'Tailwind CSS', description: 'Styling', color: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30' },
        { name: 'Framer Motion', description: 'Animations', color: 'bg-pink-500/20 text-pink-400 border-pink-500/30' }
    ];

    return (
        <div className="min-h-screen pt-24 pb-16">
            <div className="container mx-auto px-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-20"
                >
                    <div className="flex justify-center mb-6">
                        <div className="relative">
                            <div className="absolute inset-0 bg-gradient-to-r from-violet-500 to-blue-500 rounded-full blur-2xl opacity-50" />
                            <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center">
                                <Sparkles className="w-12 h-12 text-white" />
                            </div>
                        </div>
                    </div>
                    <h1 className="text-6xl font-black mb-6 bg-gradient-to-r from-white via-white to-white/60 bg-clip-text text-transparent">
                        About The Curator
                    </h1>
                    <p className="text-xl text-white/60 max-w-3xl mx-auto leading-relaxed">
                        Your personal AI entertainment concierge, designed to help you discover the perfect film or series
                        from your extensive collection of 42,000+ titles using cutting-edge AI technology.
                    </p>
                </motion.div>

                {/* Features */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="mb-20"
                >
                    <h2 className="text-4xl font-black text-white mb-12 text-center">
                        Powered by Innovation
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {features.map((feature, index) => {
                            const Icon = feature.icon;
                            return (
                                <motion.div
                                    key={feature.title}
                                    initial={{ opacity: 0, y: 40 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 + index * 0.1 }}
                                    className="relative p-8 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 overflow-hidden group hover:border-white/20 transition-all"
                                >
                                    {/* Gradient Glow */}
                                    <div className={`absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br ${feature.color} rounded-full blur-3xl opacity-20 group-hover:opacity-30 transition-opacity`} />

                                    <div className="relative">
                                        <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 shadow-lg`}>
                                            <Icon className="w-8 h-8 text-white" />
                                        </div>
                                        <h3 className="text-2xl font-bold text-white mb-3">
                                            {feature.title}
                                        </h3>
                                        <p className="text-white/70 leading-relaxed">
                                            {feature.description}
                                        </p>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </motion.div>

                {/* Tech Stack */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="mb-20"
                >
                    <h2 className="text-4xl font-black text-white mb-12 text-center">
                        Built With
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {techStack.map((tech, index) => (
                            <motion.div
                                key={tech.name}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.3 + index * 0.05 }}
                                whileHover={{ scale: 1.05 }}
                                className={`p-6 rounded-2xl border backdrop-blur-xl ${tech.color}`}
                            >
                                <h4 className="text-lg font-bold mb-1">{tech.name}</h4>
                                <p className="text-sm opacity-70">{tech.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Stats */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="relative p-12 rounded-3xl bg-gradient-to-br from-violet-500/10 to-blue-500/10 border border-white/10 backdrop-blur-xl overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-violet-500 to-blue-500 rounded-full blur-3xl opacity-10" />

                    <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                        <div>
                            <div className="text-5xl font-black bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent mb-2">
                                42,000+
                            </div>
                            <div className="text-white/60 font-semibold">Movies & TV Shows</div>
                        </div>
                        <div>
                            <div className="text-5xl font-black bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent mb-2">
                                Instant
                            </div>
                            <div className="text-white/60 font-semibold">AI Recommendations</div>
                        </div>
                        <div>
                            <div className="text-5xl font-black bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-2">
                                100%
                            </div>
                            <div className="text-white/60 font-semibold">Private & Local</div>
                        </div>
                    </div>
                </motion.div>

                {/* Footer Note */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="text-center mt-16"
                >
                    <p className="text-white/40 text-sm">
                        Created with ❤️ by Vishal Kumar Singh • Powered by cutting-edge AI technology
                    </p>
                </motion.div>
            </div>
        </div>
    );
};

export default About;
