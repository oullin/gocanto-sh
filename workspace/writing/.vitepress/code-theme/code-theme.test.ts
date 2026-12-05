import { describe, expect, it } from "vitest";

import { CodeTheme } from "#writing/code-theme";
import type { CodePalette } from "#writing/code-theme";

/** WCAG 2.x relative luminance and contrast ratio for #rrggbb colours. */
class Contrast {
    public static ratio(foreground: string, background: string): number {
        const a = Contrast.luminance(foreground);
        const b = Contrast.luminance(background);

        return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
    }

    private static luminance(hex: string): number {
        const [r, g, b] = [1, 3, 5].map((offset) => {
            const channel = parseInt(
                hex.slice(offset, offset + 2),
                16,
            ) / 255;

            return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
        });

        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    }
}

describe("CodeTheme", () => {
    const palettes: ReadonlyArray<[string, CodePalette]> = [
        ["light", CodeTheme.light],
        ["dark", CodeTheme.dark],
    ];

    it.each(palettes)("keeps every %s token at WCAG AA on the code background", (_, palette) => {
        const { background, ...tokens } = palette;

        for (const [role, colour] of Object.entries(tokens)) {
            expect(
                Contrast.ratio(colour, background),
                `${role} ${colour} on ${background}`,
            ).toBeGreaterThanOrEqual(4.5);
        }
    });

    it("builds a light and a dark Shiki theme from the palettes", () => {
        const { light, dark } = CodeTheme.themes();

        expect(light).toMatchObject({ name: "ollin-light", type: "light" });
        expect(dark).toMatchObject({ name: "ollin-dark", type: "dark" });
        expect(light.colors?.["editor.background"]).toBe(CodeTheme.light.background);
        expect(dark.colors?.["editor.background"]).toBe(CodeTheme.dark.background);
    });
});
