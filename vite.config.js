import { defineConfig, loadEnv } from "vite";
import { createRumoFiBillingConfig } from "./billing-config.mjs";

export default defineConfig(({ mode }) => {
  createRumoFiBillingConfig(loadEnv(mode, process.cwd(), "VITE_"));

  return {
    base: "./",
    build: {
      outDir: "dist",
      emptyOutDir: true,
    },
  };
});
