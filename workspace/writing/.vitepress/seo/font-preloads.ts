import type { HeadConfig } from "vitepress";

/**
 * Preload links for the self-hosted fonts every page paints above the fold.
 *
 * The browser finds a web font only after it has the CSS that uses it, so
 * text waits on that chain. A preload starts the download with the HTML.
 * Only the Latin, upright files are preloaded: IBM Plex Sans for headings and
 * body text, JetBrains Mono for the navigation, dates and labels. Other
 * subsets and the italic load on demand through `unicode-range`.
 */
export class FontPreloads {
    private static readonly files: readonly RegExp[] = [
        /\/ibm-plex-sans-latin-wght-normal\.[\w-]+\.woff2$/,
        /\/jetbrains-mono-latin-wght-normal\.[\w-]+\.woff2$/,
    ];

    private constructor() {}

    /**
     * @param assets - Built asset URLs VitePress passes to `transformHead`.
     * @throws When a font file is missing, so a renamed package file fails the
     *     build instead of silently dropping the preload.
     */
    public static links(assets: readonly string[]): HeadConfig[] {
        return FontPreloads.files.map((pattern) => {
            const href = assets.find((asset) => pattern.test(asset));

            if (!href) {
                throw new Error(`[font-preloads] no built asset matches ${pattern}`);
            }

            return [
                "link",
                {
                    rel: "preload",
                    href,
                    as: "font",
                    type: "font/woff2",
                    crossorigin: "",
                },
            ];
        });
    }
}
