import { defineConfig } from "vite";
import solidPlugin from "@solidjs/vite-plugin";
import dts from "vite-plugin-dts";

export default defineConfig({
    plugins: [
        solidPlugin(),
        dts({
            rollupTypes: true,
        }),
    ],
    build: {
        lib: {
            entry: "index.ts",
            name: "index",
            formats: ["es", "cjs"],
            fileName: (format) => `index.${format}.js`,
        },
        rollupOptions: {
            external: ["solid-js", "@solidjs/web"],
        },
    },
    esbuild: {
        jsx: "preserve",
        jsxImportSource: "@solidjs/web",
    },
});
