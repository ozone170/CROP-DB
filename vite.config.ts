import fs from "node:fs";
import path from "node:path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

/**
 * Serves `/ort/*.mjs` directly from `public/ort/` during `vite dev` so
 * onnxruntime-web's dynamic ESM import does not trigger Vite's `/public` transform error.
 */
function servePublicOrtMjs(): Plugin {
  return {
    name: "serve-public-ort-mjs",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const urlPath = req.url?.split("?")[0];
        if (urlPath && urlPath.startsWith("/ort/") && urlPath.endsWith(".mjs")) {
          const safeName = path.basename(urlPath);
          const filePath = path.resolve(process.cwd(), "public", "ort", safeName);
          if (fs.existsSync(filePath)) {
            res.statusCode = 200;
            res.setHeader("Content-Type", "application/javascript; charset=utf-8");
            fs.createReadStream(filePath).pipe(res);
            return;
          }
        }
        next();
      });
    },
  };
}

export default defineConfig({
  base: "/",
  plugins: [servePublicOrtMjs(), react(), tailwindcss()],
  resolve: {
    conditions: ["onnxruntime-web-use-extern-wasm", "import", "module", "browser", "default"],
  },
  optimizeDeps: {
    exclude: ["onnxruntime-web"],
  },
});
