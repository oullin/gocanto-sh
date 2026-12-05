import type { MarkdownOptions } from "vitepress";

/** The Shiki theme object accepted by VitePress for one appearance. */
export type CodeThemeRegistration = Extract<
    NonNullable<MarkdownOptions["theme"]>,
    { light: unknown }
>["light"] &
    object;

/** The token colours one appearance uses, keyed by role. */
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
 * Builds the code-block syntax themes from the ollin.sh palette.
 *
 * Keywords use the ollin.sh accent. Strings use toku, functions use hara and
 * constants and types use kuda. Light mode darkens toku and hara so every
 * token meets WCAG AA on the code-block background. Dark mode uses the
 * ollin.sh "-ink" tints.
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

    public static readonly dark: CodePalette = {
        background: "#1a1916",
        text: "#e3e0d8",
        comment: "#a3a096",
        punctuation: "#b3b0a6",
        keyword: "#d68fd8",
        string: "#cfd8a8",
        constant: "#bcd0ff",
        func: "#f6c7b8",
    };

    /** The light and dark pair passed to VitePress's `markdown.theme`. */
    public static themes(): { light: CodeThemeRegistration; dark: CodeThemeRegistration } {
        return {
            light: CodeTheme.build("ollin-light", "light", CodeTheme.light),
            dark: CodeTheme.build("ollin-dark", "dark", CodeTheme.dark),
        };
    }

    private static build(
        name: string,
        type: "light" | "dark",
        palette: CodePalette,
    ): CodeThemeRegistration {
        return {
            name,
            type,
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
