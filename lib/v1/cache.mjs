/**
 * In-memory store shared by all Cache instances in the process.
 * Astro renders a build (and runs the dev server) in a single process,
 * so there is nothing to gain from persisting entries to disk, and doing so
 * risked serving stale or partially-serialized data to a later process.
 * @type {Map<string, { value: any, expires: number }>}
 */
const memoryCache = new Map();

export class Cache {
    /**
     * Constructor
     * @param {number} maxAge Time to live, in seconds
     */
    constructor(maxAge) {
        this.maxAge = maxAge;
    }

    /**
     * Gets an item from the cache, falls back to supplied function
     * @param {string} key
     * @param {() => any} func
     */
    get(key, func) {
        const entry = this.getEntry(key);

        if (entry) {
            return entry.value;
        }

        const fetched = func();

        this.setItem(key, fetched);

        return fetched;
    }

    /**
     * Gets an item from the cache
     * @param {string} key
     * @returns {any} The cached value, or null if missing or expired
     */
    getItem (key) {
        return this.getEntry(key)?.value ?? null;
    }

    /**
     * Adds an item to the cache
     * @param {string} key
     * @param {any} value
     * @returns {void}
     */
    setItem (key, value) {
        memoryCache.set(key, { value, expires: Date.now() + (this.maxAge * 1000) });
    }

    /**
     * Clears the cache
     * @returns {void}
     */
    clear() {
        memoryCache.clear();
    }

    /**
     * Gets an unexpired cache entry, removing it if it has expired
     * @param {string} key
     * @returns {{ value: any, expires: number } | null}
     */
    getEntry (key) {
        const entry = memoryCache.get(key);

        if (!entry) {
            return null;
        }

        if (entry.expires <= Date.now()) {
            memoryCache.delete(key);
            return null;
        }

        return entry;
    }
}
