/**
 * @typedef { import("../../types/Astro").MarkdownInstance } MarkdownInstance
 * @typedef { import("./cache.mjs").Cache } Cache
 */
export type MarkdownInstance = import("../../types/Astro").MarkdownInstance;
export type Cache = import("./cache.mjs").Cache;
export declare class Posts {
    cache: import("./cache.mjs").Cache;
    fetchAll: () => any;
    /**
     * Constructor
     * @param {Cache} cache
     * @param {() => MarkdownInstance[]} [fetchAll]
     */
    constructor(cache: Cache, fetchAll?: () => MarkdownInstance[]);
    /**
     * Gets all markdown posts in the site
     * @returns {MarkdownInstance[]}
     */
    all(): MarkdownInstance[];
    /**
     * Gets all markdown posts that match the predicate.
     * Results are memoized per predicate for as long as the posts cache
     * holds the same data, so pass a stable function reference
     * (for example, PostFiltering.isListable) rather than an inline lambda.
     * @param {(post: MarkdownInstance) => boolean} predicate
     * @returns {MarkdownInstance[]}
     */
    filtered(predicate: (post: MarkdownInstance) => boolean): MarkdownInstance[];
    /**
     * Gets the shared, cached array of posts (do not mutate)
     * @returns {MarkdownInstance[]}
     */
    source(): MarkdownInstance[];
    /**
     * Gets top-level markdown posts in the site
     * @returns {MarkdownInstance[]}
     */
    root(subfolder: any): MarkdownInstance[];
}
