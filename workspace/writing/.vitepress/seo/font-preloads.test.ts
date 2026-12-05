import { describe, expect, it } from "vitest";

import { FontPreloads } from "#writing/seo";

describe("FontPreloads", () => {
    const assets = [
        "/assets/style.KTb_EBP4.css",
        "/assets/ibm-plex-sans-latin-wght-normal.Bx1y2Z3a.woff2",
        "/assets/ibm-plex-sans-cyrillic-wght-normal.Qw3e4R5t.woff2",
        "/assets/jetbrains-mono-latin-wght-normal.Cd4e5F6g.woff2",
        "/assets/jetbrains-mono-latin-wght-italic.Hi7j8K9l.woff2",
    ];

    it("preloads only the Latin upright files", () => {
        const hrefs = FontPreloads.links(assets).map((entry) => entry[1].href);

        expect(hrefs).toEqual([
            "/assets/ibm-plex-sans-latin-wght-normal.Bx1y2Z3a.woff2",
            "/assets/jetbrains-mono-latin-wght-normal.Cd4e5F6g.woff2",
        ]);
    });

    it("marks each link as a cross-origin font preload", () => {
        const [link] = FontPreloads.links(assets);

        expect(link).toEqual([
            "link",
            {
                rel: "preload",
                href: "/assets/ibm-plex-sans-latin-wght-normal.Bx1y2Z3a.woff2",
                as: "font",
                type: "font/woff2",
                crossorigin: "",
            },
        ]);
    });

    it("fails when a font file is missing from the build", () => {
        expect(() => FontPreloads.links(["/assets/style.KTb_EBP4.css"])).toThrow(
            /ibm-plex-sans-latin-wght-normal/,
        );
    });
});
