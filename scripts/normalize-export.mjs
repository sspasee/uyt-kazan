import { readdir, rename } from "node:fs/promises";
import { dirname, join, relative, sep } from "node:path";

// Next's Windows export may emit nested RSC prefetch files. The browser
// requests their slash-separated segment paths as dot-separated filenames.
async function normalizeSegments(directory, segmentRoot) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) {
      const root = segmentRoot ?? (entry.name.startsWith("__next.") ? path : undefined);
      await normalizeSegments(path, root);
    } else if (segmentRoot && entry.name.endsWith(".txt")) {
      const route = dirname(segmentRoot);
      const filename = relative(route, path).split(sep).join(".");
      await rename(path, join(route, filename));
    }
  }
}

if (process.platform === "win32") await normalizeSegments("out");
