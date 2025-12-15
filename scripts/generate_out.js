#!/usr/bin/env node
const fs = require('fs');
const fsp = fs.promises;
const path = require('path');

const root = process.cwd();
const NEXT_DIR = path.join(root, '.next', 'server', 'app');
const PAGES_DIR = path.join(root, '.next', 'server', 'pages');
const STATIC_DIR = path.join(root, '.next', 'static');
const OUT_DIR = path.join(root, 'out');

async function ensureDir(p) {
  await fsp.mkdir(p, { recursive: true });
}

async function copyFile(src, dest) {
  await ensureDir(path.dirname(dest));
  await fsp.copyFile(src, dest);
}

async function copyRecursive(src, dest) {
  // Use fs.cp if available (Node 16+), otherwise fallback
  if (fs.cp) {
    await fsp.rm(dest, { recursive: true, force: true });
    await fs.promises.cp(src, dest, { recursive: true });
    return;
  }
  // fallback: walk tree
  async function walk(s, d) {
    const stat = await fsp.stat(s);
    if (stat.isDirectory()) {
      await ensureDir(d);
      const entries = await fsp.readdir(s);
      for (const e of entries) await walk(path.join(s, e), path.join(d, e));
    } else {
      await copyFile(s, d);
    }
  }
  await walk(src, dest);
}

async function main() {
  // Clean out
  await fsp.rm(OUT_DIR, { recursive: true, force: true });
  await ensureDir(OUT_DIR);

  // Copy static assets
  if (fs.existsSync(STATIC_DIR)) {
    console.log('Copying static assets...');
    await copyRecursive(STATIC_DIR, path.join(OUT_DIR, '_next'));
  }

  // Copy top-level app HTML (index.html, course.html, _not-found.html)
  if (fs.existsSync(NEXT_DIR)) {
    const entries = await fsp.readdir(NEXT_DIR);
    for (const e of entries) {
      const src = path.join(NEXT_DIR, e);
      const stat = await fsp.stat(src);
      if (stat.isFile() && e.endsWith('.html')) {
        if (e === 'index.html') {
          await copyFile(src, path.join(OUT_DIR, 'index.html'));
        } else if (e === 'course.html') {
          await copyFile(src, path.join(OUT_DIR, 'course', 'index.html'));
        } else if (e === '_not-found.html') {
          await copyFile(src, path.join(OUT_DIR, '_not-found', 'index.html'));
        } else {
          // place other top-level html files at root
          await copyFile(src, path.join(OUT_DIR, e));
        }
      }
      // handle course folder separately
      if (e === 'course') {
        const courseDir = path.join(NEXT_DIR, 'course');
        if (fs.existsSync(courseDir)) {
          const guides = await fsp.readdir(courseDir);
          for (const g of guides) {
            if (g.endsWith('.html')) {
              const slug = g.replace(/\.html$/i, '');
              await copyFile(path.join(courseDir, g), path.join(OUT_DIR, 'course', slug, 'index.html'));
            }
          }
        }
      }
    }
  }

  // Copy pages 404/500 if present
  if (fs.existsSync(PAGES_DIR)) {
    for (const name of ['404.html', '500.html']) {
      const src = path.join(PAGES_DIR, name);
      if (fs.existsSync(src)) await copyFile(src, path.join(OUT_DIR, name));
    }
  }

  console.log('Exported static files to out/');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
