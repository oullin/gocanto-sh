import DefaultTheme from "vitepress/theme-without-fonts";
import type { Theme } from "vitepress";
import Layout from "#writing/theme/Layout.vue";
import { WritingAnalytics } from "#writing/analytics";
// Self-hosted variable fonts. Same origin, so no render-blocking request to
// Google Fonts before the first paint. config.ts preloads the Latin files.
import "@fontsource-variable/ibm-plex-sans/wght.css";
import "@fontsource-variable/jetbrains-mono/wght.css";
import "@fontsource-variable/jetbrains-mono/wght-italic.css";
import "#writing/theme/style.css";

/**
 * Extends the default theme (keeps markdown/prose CSS, code highlighting and
 * the local-search wiring) but swaps in a custom Layout that reproduces the
 * gocanto.sh landing chrome exactly. See Layout.vue and style.css.
 *
 * The theme comes without fonts because the site uses IBM Plex Sans and
 * JetBrains Mono. The full default theme would preload Inter on every page,
 * which no page uses.
 */
const theme: Theme = {
    extends: DefaultTheme,
    Layout,
    enhanceApp() {
        new WritingAnalytics().start();
    },
};

export default theme;
