import type { MarkdownOptions } from "vitepress";

/** The Shiki theme object accepted by VitePress's `markdown.theme`. */
export type CodeThemeRegistration = Extract<
    NonNullable<MarkdownOptions["theme"]>,
    { light: unknown }
>["light"] &
    object;

/** The token colours of the code-block theme, keyed by role. */
export interface CodePalette {
    readonly background: string;
    readonly text: string;
    readonly comment: string;
    readonly punctuation: string;
    readonly keyword: string;
    readonly string: string;
    readonly constant: string;
    readonly func: string;
}

/**
 * Builds the code-block syntax theme from the ollin.sh palette.
 *
 * Keywords use the ollin.sh accent. Strings use toku, functions use hara and
 * constants and types use kuda. Toku and hara are darker than ollin.sh's so
 * every token meets WCAG AA on the code-block background. The site is
 * light-only, like ollin.sh, so there is one theme.
 */
export class CodeTheme {
    public static readonly light: CodePalette = {
        background: "#f7f5f0",
        text: "#21201c",
        comment: "#63635e",
        punctuation: "#63635e",
        keyword: "#9b2f9e",
        string: "#5c6a2e",
        constant: "#2457c5",
        func: "#b23d1c",
    };

    /** The theme passed to VitePress's `markdown.theme`. */
    public static theme(): CodeThemeRegistration {
        const palette = CodeTheme.light;

        return {
            name: "ollin-light",
            type: "light",
            colors: {
                "editor.background": palette.background,
                "editor.foreground": palette.text,
            },
            tokenColors: [
                { settings: { foreground: palette.text, background: palette.background } },
                {
                    scope: ["comment", "punctuation.definition.comment", "string.comment"],
                    settings: { foreground: palette.comment, fontStyle: "italic" },
                },
                {
                    scope: ["punctuation", "meta.brace", "keyword.operator"],
                    settings: { foreground: palette.punctuation },
                },
                {
                    scope: [
                        "keyword",
                        "storage",
                        "storage.type",
                        "storage.modifier",
                        "keyword.operator.new",
                        "keyword.operator.expression",
                        "entity.name.tag",
                        "markup.heading",
                    ],
                    settings: { foreground: palette.keyword },
                },
                {
                    scope: [
                        "string",
                        "string.quoted",
                        "string.template",
                        "punctuation.definition.string",
                        "markup.inserted",
                    ],
                    settings: { foreground: palette.string },
                },
                {
                    scope: [
                        "constant",
                        "constant.numeric",
                        "constant.language",
                        "constant.character",
                        "support.constant",
                        "variable.other.constant",
                        "entity.name.type",
                        "entity.name.class",
                        "entity.name.namespace",
                        "support.type",
                        "support.class",
                        "meta.diff.header",
                    ],
                    settings: { foreground: palette.constant },
                },
                {
                    scope: [
                        "entity.name.function",
                        "support.function",
                        "meta.function-call",
                        "entity.other.attribute-name",
                        "markup.deleted",
                    ],
                    settings: { foreground: palette.func },
                },
                {
                    scope: ["variable", "variable.parameter", "meta.definition.variable"],
                    settings: { foreground: palette.text },
                },
            ],
        };
    }
}
