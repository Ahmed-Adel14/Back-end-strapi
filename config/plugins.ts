export default ({ env }) => ({
    upload: {
        config: {
            breakpoints: {}, // ❌ يمنع thumbnail / small / medium / large
            responsiveDimensions: false, // ❌ يمنع أي resizing إضافي
            imageManipulation: {
                enabled: true, // يسمح برفع الصور فقط بدون نسخ
            },
        },
    },
});
