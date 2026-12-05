import type { Post } from "#writing/posts";

/** A VitePress sitemap item: a site-relative URL and an optional last-modified date. */
export interface SitemapItem {
    readonly url: string;
    readonly lastmod?: string | number | Date;
}

/**
 * Sets each sitemap `lastmod` to the date the page itself shows.
 *
 * A post uses its frontmatter `updated` date, or `date` when it has none. That
 * is the same value as the page's `dateModified` and `article:modified_time`,
 * so the sitemap never disagrees with the page. The index uses the newest post
 * date, because the index changes only when a post does. Any other page gets
 * no `lastmod` rather than a guessed one.
 */
export class SitemapDates {
    private readonly byUrl: ReadonlyMap<string, string>;
    private readonly newest: string | undefined;

    public constructor(posts: ReadonlyArray<Pick<Post, "url" | "modifiedAt">>) {
        this.byUrl = new Map(posts.map((post) => [post.url.replace(/^\//, ""), post.modifiedAt]));

        this.newest = posts
            .map((post) => post.modifiedAt)
            .sort()
            .at(-1);
    }

    public apply<T extends SitemapItem>(
        items: readonly T[],
    ): Array<Omit<T, "lastmod"> & { readonly lastmod?: string }> {
        return items.map((item) => ({
            ...item,
            lastmod: item.url === "" ? this.newest : this.byUrl.get(item.url),
        }));
    }
}
