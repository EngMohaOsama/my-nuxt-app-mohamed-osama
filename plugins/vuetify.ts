import "@mdi/font/css/materialdesignicons.css";
import { createVuetify } from "vuetify";

import "vuetify/styles";

export default defineNuxtPlugin((app) => {
    const vuetify = createVuetify({
        ssr: true,
        theme: {
            variations: {
                colors: ["primary", "secondary"],
                lighten: 3,
                darken: 3,
            },
        },

        defaults: {
            VTextField: {
                density: "default",
                variant: "outlined",
                rounded: "lg",
                hideDetails: true,
            },
            VSelect: {
                density: "default",
                variant: "outlined",
                rounded: "lg",
                hideDetails: true,
            },
            VTextarea: {
                density: "default",
                variant: "outlined",
                rounded: "lg",
                hideDetails: true,
            },
        },
    });
    app.vueApp.use(vuetify);
});
