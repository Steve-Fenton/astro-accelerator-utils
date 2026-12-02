export declare class Cache {
    maxAge: number;
    /**
     * Constructor
     * @param {number} maxAge Time to live, in seconds
     */
    constructor(maxAge: number);
    /**
     * Gets an item from the cache, falls back to supplied function
     * @param {string} key
     * @param {() => any} func
     */
    get(key: string, func: () => any): any;
    /**
     * Gets an item from the cache
     * @param {string} key
     * @returns {any} The cached value, or null if missing or expired
     */
    getItem(key: string): any;
    /**
     * Adds an item to the cache
     * @param {string} key
     * @param {any} value
     * @returns {void}
     */
    setItem(key: string, value: any): void;
    /**
     * Clears the cache
     * @returns {void}
     */
    clear(): void;
    /**
     * Gets an unexpired cache entry, removing it if it has expired
     * @param {string} key
     * @returns {{ value: any, expires: number } | null}
     */
    getEntry(key: string): {
        value: any;
        expires: number;
    } | null;
}
