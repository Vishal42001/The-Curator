// Cache utility for storing search results
const CACHE_KEY = 'curator_search_cache';
const CACHE_DURATION = 1000 * 60 * 60; // 1 hour

export const searchCache = {
    get: (query) => {
        try {
            const cache = JSON.parse(localStorage.getItem(CACHE_KEY) || '{}');
            const normalizedQuery = query.toLowerCase().trim();
            const cached = cache[normalizedQuery];

            if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
                console.log('📦 Cache hit for:', query);
                return cached.data;
            }

            return null;
        } catch (e) {
            console.error('Cache read error:', e);
            return null;
        }
    },

    set: (query, data) => {
        try {
            const cache = JSON.parse(localStorage.getItem(CACHE_KEY) || '{}');
            const normalizedQuery = query.toLowerCase().trim();

            cache[normalizedQuery] = {
                data,
                timestamp: Date.now()
            };

            // Keep only last 20 searches to avoid localStorage bloat
            const entries = Object.entries(cache);
            if (entries.length > 20) {
                entries.sort((a, b) => b[1].timestamp - a[1].timestamp);
                const limitedCache = Object.fromEntries(entries.slice(0, 20));
                localStorage.setItem(CACHE_KEY, JSON.stringify(limitedCache));
            } else {
                localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
            }

            console.log('💾 Cached result for:', query);
        } catch (e) {
            console.error('Cache write error:', e);
        }
    },

    clear: () => {
        localStorage.removeItem(CACHE_KEY);
        console.log('🗑️ Cache cleared');
    },

    getAllQueries: () => {
        try {
            const cache = JSON.parse(localStorage.getItem(CACHE_KEY) || '{}');
            return Object.keys(cache).sort((a, b) => {
                return cache[b].timestamp - cache[a].timestamp;
            });
        } catch (e) {
            return [];
        }
    }
};
