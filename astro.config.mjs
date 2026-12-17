// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  // Atualize para o domínio final do cliente antes do deploy em produção
  site: "https://www.monteirovaladares.adv.br",
  output: "static",
  vite: {
    plugins: [/** @type {any} */ (tailwindcss())],
  },
});
