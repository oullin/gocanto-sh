import type { IncomingMessage, ServerResponse } from "node:http";

import { defineConfig } from "vitepress";
import { join } from "node:path";

import { WritingBundle } from "#writing/bundle";
import { CodeTheme } from "#writing/code-theme";
import { RssFeed } from "#writing/rss";
import { FontPreloads, SitemapDates, WritingSeoHead } from "#writing/seo";

const SITE_URL = "https://writing.gocanto.sh";

const DESCRIPTION =
    "Gustavo Ocanto writes first-hand engineering field notes on regulated systems, payments, banking modernisation, reliable delivery and production AI.";

const rssFeed = new RssFeed({
    loadPosts: async () => {
        const { default: loader } = await import("#writing/posts-data");

        return loader.load();
    },
});

function serveRssFeed(
    request: IncomingMessage,
    response: ServerResponse,
    next: (err?: any) => void,
) {
    void rssFeed.serve(request, response).then((handled) => {
        if (!handled) {
            next();
        }
    }, next);
}

export default defineConfig({
    lang: "en-US",
    title: "Gustavo Ocanto: Writing",
    // Default is ":title | <title>", which renders the index as
    // "Writing | Gustavo Ocanto: Writing". Name the author once instead.
    titleTemplate: ":title | Gustavo Ocanto",
    description: DESCRIPTION,

    // Light-only, like ollin.sh and the landing site. This also drops the
    // VitePress boot script that reads the OS colour scheme.
    appearance: false,

    // Subdomain root; posts live in posts/ but resolve at clean top-level URLs.
    base: "/",
    cleanUrls: true,
    // README is package/deploy docs, not a published page.
    srcExclude: ["README.md"],
    rewrites: {
        "posts/:slug.md": ":slug.md",
    },

    // Syntax colours come from the ollin.sh palette, the same source as
    // theme/style.css.
    markdown: {
        theme: CodeTheme.theme(),
    },

    // Sitemap dates come from post frontmatter, the same dates the pages show
    // and put in their JSON-LD. Git timestamps would date every post to the
    // last commit that touched it, copy edits included.
    sitemap: {
        hostname: SITE_URL,
        transformItems: async (items) => {
            const { default: loader } = await import("#writing/posts-data");

            return new SitemapDates(await loader.load()).apply(items);
        },
    },

    head: [
        ["link", { rel: "icon", href: "/favicon.png" }],
        [
            "link",
            {
                rel: "alternate",
                type: "application/rss+xml",
                title: "Gustavo Ocanto: Writing",
                href: `${SITE_URL}${RssFeed.PATH}`,
            },
        ],
    ],

    transformHead({ pageData, description, assets }) {
        return [
            ...FontPreloads.links(assets),
            ...new WritingSeoHead({
                relativePath: pageData.relativePath,
                title: pageData.title,
                description,
                frontmatter: pageData.frontmatter,
            }).build(),
        ];
    },

    themeConfig: {
        nav: [
            { text: "Writing", link: "/" },
            { text: "gocanto.sh", link: "https://gocanto.sh" },
        ],

        socialLinks: [
            { icon: "x", link: "https://x.com/gocanto" },
            { icon: "github", link: "https://github.com/gocanto" },
        ],

        outline: { level: [2, 3], label: "On this page" },

        footer: {
            message: "Written by Gustavo Ocanto.",
            copyright: "© " + new Date().getFullYear() + " Gustavo Ocanto",
        },

        search: {
            provider: "local",
            options: {
                translations: {
                    button: {
                        buttonText: "Search writing…",
                        buttonAriaLabel: "Search writing",
                    },
                },
            },
        },
    },

    vite: {
        plugins: [
            {
                name: "writing-rss",
                enforce: "pre",
                configureServer(server) {
                    server.middlewares.use(serveRssFeed);
                },
            },
        ],
    },

    async buildEnd(siteConfig) {
        const { default: loader } = await import("#writing/posts-data");

        const posts = await loader.load();

        await Promise.all([
            rssFeed.write(siteConfig.outDir),
            new WritingBundle(join(siteConfig.srcDir, "posts"), siteConfig.outDir).write(posts),
        ]);
    },
});
