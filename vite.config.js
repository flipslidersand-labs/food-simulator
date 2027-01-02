import { defineConfig } from "vite";
import { svelte } from "@sveltejs/vite-plugin-svelte";
import { svelteTesting } from "@testing-library/svelte/vite";

// iOS アプリは端末内のファイルを読むので相対パス、GitHub Pages はリポ名の下に置く
export default defineConfig(({ mode }) => ({
  base: mode === "ios" ? "./" : "/food-simulator/",
  build: { outDir: mode === "ios" ? "dist-ios" : "dist" },
  plugins: [svelte(), svelteTesting()],
  test: {
    globals: true,
    environment: "jsdom",
  },
}));
