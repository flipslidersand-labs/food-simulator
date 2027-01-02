import { defineConfig } from "vite";
import { svelte } from "@sveltejs/vite-plugin-svelte";
import { svelteTesting } from "@testing-library/svelte/vite";

export default defineConfig({
  base: "/food-simulator/",
  plugins: [svelte(), svelteTesting()],
  test: {
    globals: true,
    environment: "jsdom",
  },
});
