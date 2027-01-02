import { defineConfig } from "vite";
import { svelte } from "@sveltejs/vite-plugin-svelte";
import { svelteTesting } from "@testing-library/svelte/vite";

// iOS アプリは端末内のファイルを読むので相対パス、GitHub Pages はリポ名の下に置く
export default defineConfig(({ mode }) => ({
  base: mode === "ios" ? "./" : "/food-simulator/",
  // アプリは iOS 16.0 から動かす(iPhone X は iOS 16 が最後)。Vite の既定は iOS 16.4 以上
  build: mode === "ios" ? { outDir: "dist-ios", target: "ios16.0" } : { outDir: "dist" },
  plugins: [svelte(), svelteTesting()],
  test: {
    globals: true,
    environment: "jsdom",
  },
}));
