/// <reference types="vitest/config" />

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // The site is served from https://<user>.github.io/react-todo-cicd/,
  // so all built assets must be prefixed with the repository name.
  base: "/react-todo-cicd/",
  plugins: [react(), tailwindcss()],
  test: {
    environment: "jsdom",
    // Match the deployed base path so BrowserRouter's basename resolves.
    environmentOptions: {
      jsdom: {
        url: "http://localhost/react-todo-cicd/",
      },
    },
    globals: true,
    setupFiles: ["./src/setupTests.ts"],
    coverage: {
      provider: "v8",
    },
  },
});
