/**
 * @typedef { import("../../types/Astro").MarkdownInstance } MarkdownInstance
 * @typedef { import("./cache.mjs").Cache } Cache
 */

/**
 * Filtered results, keyed by the cached source array and then the predicate.
 * When the posts cache refreshes, a new source array is created, so stale
 * filtered results are discarded automatically.
 * @type {WeakMap<MarkdownInstance[], Map<Function, MarkdownInstance[]>>}
 */
const filteredCache = new WeakMap();

export class Posts {
    /**
     * Constructor
     * @param {Cache} cache
     * @param {() => MarkdownInstance[]} [fetchAll]
     */
    constructor(cache, fetchAll) {
        this.cache = cache;
        /* istanbul ignore next */
        this.fetchAll = fetchAll ?? function() { 
            return import.meta.glob(['/src/pages/**/*.md*'], { eager: true });
        };
    }

    /**
     * Gets all markdown posts in the site
     * @returns {MarkdownInstance[]}
     */
    all () {
        return [...this.source()];
    }

    /**
     * Gets all markdown posts that match the predicate.
     * Results are memoized per predicate for as long as the posts cache
     * holds the same data, so pass a stable function reference
     * (for example, PostFiltering.isListable) rather than an inline lambda.
     * @param {(post: MarkdownInstance) => boolean} predicate
     * @returns {MarkdownInstance[]}
     */
    filtered (predicate) {
        const posts = this.source();

        let byPredicate = filteredCache.get(posts);
        if (!byPredicate) {
            byPredicate = new Map();
            filteredCache.set(posts, byPredicate);
        }

        let result = byPredicate.get(predicate);
        if (!result) {
            result = posts.filter(predicate);
            byPredicate.set(predicate, result);
        }

        return [...result];
    }

    /**
     * Gets the shared, cached array of posts (do not mutate)
     * @returns {MarkdownInstance[]}
     */
    source () {
        const key = 'v1_posts.all';

        return this.cache.get(key, () => {
            const pageImportResult = this.fetchAll();
            return Object.values(pageImportResult);
        });
    }

    /**
     * Gets top-level markdown posts in the site
     * @returns {MarkdownInstance[]}
     */
    root (subfolder) {
        const isRoot = subfolder.length == 0;
        const expectedDepth = isRoot ? 1 : 2;

        return this.all().filter(p => {
            const url = p.url ?? '/';
            const depth = url.split('/').filter((segment) => segment.length > 0).length;
            return depth == expectedDepth
                || (depth == (expectedDepth - 1) && p.file.includes(subfolder.toLowerCase() + '.md'));
        })
    }
}
