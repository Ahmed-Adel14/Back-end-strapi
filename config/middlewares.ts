export default [
    "strapi::errors",
    "strapi::security",
    "strapi::cors",
    "strapi::poweredBy",
    "strapi::logger",
    "strapi::query",
    {
        name: "strapi::body",
        config: {
            formLimit: "256mb",
            jsonLimit: "256mb",
            textLimit: "256mb",
        },
    },
    "strapi::session",
    "strapi::favicon",
    "strapi::public",
];
