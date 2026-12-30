import { build, context } from "esbuild";

const options = {
  entryPoints: ["src/main.tsx"],
  bundle: true,
  format: "iife",
  jsx: "automatic",
  jsxImportSource: "@askrjs/askr",
  logLevel: "info",
  minify: true,
  outfile: "dist/main.js",
  target: ["chrome100"],
};

if (process.argv[2] === "--watch") {
  const watcher = await context(options);
  await watcher.watch();
} else {
  await build(options);
}
