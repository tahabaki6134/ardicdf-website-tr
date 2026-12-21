import { cpSync, existsSync } from "node:fs";

if (!existsSync("studio/app/[locale]/layout.tsx")) {
  throw new Error("Missing ARDIÇ studio source. Run git submodule update --init studio.");
}
// Serve the same portfolio files locally, including full-size images and videos.
cpSync("studio/public", "public", { recursive: true, force: true });
