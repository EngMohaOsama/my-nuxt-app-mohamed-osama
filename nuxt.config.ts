import vuetify, { transformAssetUrls } from "vite-plugin-vuetify";

export default defineNuxtConfig({
    app: {
        head: {
            title: "My Nuxt App",
            link: [
                {
                    rel: "icon",
                    type: "image/png",
                    href: "/favicon.png",
                },
            ],
        },
    },

    // Runtime configuration and public URLs
    runtimeConfig: {
        public: {
            API_URL: `${import.meta.env.VITE_BASE_URL}/api`,
            BASE_URL: import.meta.env.VITE_BASE_URL,
        },
    },

    // Nuxt compatibility date
    compatibilityDate: "2025-07-15",

    // Enable development tools
    devtools: {
        enabled: true,
    },

    // Nuxt modules
    modules: ["@nuxt/eslint", "@nuxt/test-utils", "@pinia/nuxt"],

    // Build settings
    build: {
        transpile: ["vuetify"],
    },

    // Vite configuration
    vite: {
        plugins: [
            vuetify({
                autoImport: true,
            }),
        ],
        vue: {
            template: {
                transformAssetUrls,
            },
        },
        define: {
            "process.env.DEBUG": false,
        },
    },
});
