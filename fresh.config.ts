import { defineConfig } from "$fresh/server.ts";
import twindPlugin from "$fresh/plugins/twind.ts";
import twindConfig from "./twind.config.ts";

const port = Number(Deno.env.get("PORT")) || 8000;

export default defineConfig({
  plugins: [twindPlugin(twindConfig)],
  server: {
    port,
  },
});
