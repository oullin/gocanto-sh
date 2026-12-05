import { describe, expect, it } from "vitest";

import { SitemapDates } from "#writing/seo";

describe("SitemapDates", () => {
    const dates = new SitemapDates([
        { url: "/handling-money-in-php", modifiedAt: "2026-07-27" },
        { url: "/signed-webhooks", modifiedAt: "2026-07-18" },
    ]);

    it("uses each post's modified date instead of the git timestamp", () => {
        const [item] = dates.apply([{ url: "handling-money-in-php", lastmod: 1764917694000 }]);

        expect(item).toEqual({ url: "handling-money-in-php", lastmod: "2026-07-27" });
    });

    it("dates the index with the newest post", () => {
        const [item] = dates.apply([{ url: "" }]);

        expect(item?.lastmod).toBe("2026-07-27");
    });

    it("drops the date for pages that are not posts", () => {
        const [item] = dates.apply([{ url: "about", lastmod: 1764917694000 }]);

        expect(item?.lastmod).toBeUndefined();
    });
});
