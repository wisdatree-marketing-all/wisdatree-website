const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const rootDir = __dirname;
const distDir = path.join(rootDir, 'dist');
const docsDir = path.join(rootDir, 'docs');
const devHtmlPath = path.join(rootDir, 'index.dev.html');
const rootHtmlPath = path.join(rootDir, 'index.html');

console.log('--- 1. Restoring Vite source index.dev.html to index.html ---');
if (fs.existsSync(devHtmlPath)) {
  fs.copyFileSync(devHtmlPath, rootHtmlPath);
} else {
  console.warn('index.dev.html not found, using existing index.html');
}

console.log('--- 2. Executing Vite Production Build ---');
const viteBin = path.join(rootDir, 'node_modules', 'vite', 'bin', 'vite.js');
execSync(`node "${viteBin}" build`, { stdio: 'inherit' });

console.log('--- 3. Synchronizing build bundle to root, docs, and assets ---');

function copyDirRecursive(src, dest) {
  if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });
  const entries = fs.readdirSync(src, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

// 1. Copy dist/index.html to root index.html
if (fs.existsSync(path.join(distDir, 'index.html'))) {
  fs.copyFileSync(path.join(distDir, 'index.html'), rootHtmlPath);
  console.log('✓ Updated root index.html with compiled production bundle');
}

// 2. Sync to docs/
copyDirRecursive(distDir, docsDir);
console.log('✓ Synced dist to docs/');

// 3. Sync dist/assets to root assets/
const distAssets = path.join(distDir, 'assets');
const rootAssets = path.join(rootDir, 'assets');
if (fs.existsSync(distAssets)) {
  copyDirRecursive(distAssets, rootAssets);
  console.log('✓ Synced dist/assets to root assets/');
}

// 4. Sync school/, care/, and register/ to root
for (const sub of ['school', 'care', 'register']) {
  const distSub = path.join(distDir, sub);
  const rootSub = path.join(rootDir, sub);
  if (fs.existsSync(distSub)) {
    copyDirRecursive(distSub, rootSub);
    console.log(`✓ Synced dist/${sub} to root ${sub}/`);
  }
}

// 5. Sync sitemap and robots
for (const file of ['sitemap.xml', 'robots.txt', '404.html']) {
  const distFile = path.join(distDir, file);
  if (fs.existsSync(distFile)) {
    fs.copyFileSync(distFile, path.join(rootDir, file));
  }
}

console.log('======================================================');
console.log(' Build & Deployment Synchronization Complete!');
console.log(' Ready for GitHub Pages (GitHub Actions, root, or docs)');
console.log('======================================================');
