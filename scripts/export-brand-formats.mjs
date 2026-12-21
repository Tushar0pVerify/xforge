import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import sharp from 'sharp';

const SVG_ROOT = path.resolve('brand/svg');
const OUT_ROOT = path.resolve('brand/exports');

function walkSvgs(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  return entries.flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return walkSvgs(full);
    return entry.name.endsWith('.svg') ? [full] : [];
  });
}

// Minimal valid ICO writer embedding PNG images (16, 32, 48, 256)
function buildIco(pngBuffers) {
  const count = pngBuffers.length;
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // Reserved
  header.writeUInt16LE(1, 2); // Icon type
  header.writeUInt16LE(count, 4);

  const dirEntries = [];
  let offset = 6 + count * 16;
  for (const { size, buf } of pngBuffers) {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size >= 256 ? 0 : size, 0);
    entry.writeUInt8(size >= 256 ? 0 : size, 1);
    entry.writeUInt8(0, 2);
    entry.writeUInt8(0, 3);
    entry.writeUInt16LE(1, 4); // Color planes
    entry.writeUInt16LE(32, 6); // BPP
    entry.writeUInt32LE(buf.length, 8);
    entry.writeUInt32LE(offset, 12);
    dirEntries.push(entry);
    offset += buf.length;
  }
  return Buffer.concat([header, ...dirEntries, ...pngBuffers.map((p) => p.buf)]);
}

function resolveTargetSize(rel) {
  if (rel.includes('discord-banner')) return { width: 960, height: 540 };
  if (rel.includes('social-cover')) return { width: 1500, height: 500 };
  if (rel.includes('og-image')) return { width: 1200, height: 630 };
  if (rel.includes('email-header')) return { width: 600, height: 120 };
  if (rel.includes('wordmark')) return { width: 960, height: 216 };
  if (rel.includes('horizontal') || rel.includes('primary')) return { width: 1260, height: 384 };
  if (rel.includes('vertical')) return { width: 720, height: 660 };
  if (rel.includes('social-profile') || rel.includes('app-icon') || rel.includes('desktop-icon') || rel.includes('mobile-icon')) {
    return { width: 1024, height: 1024 };
  }
  return { width: 512, height: 512 };
}

async function run() {
  const svgFiles = walkSvgs(SVG_ROOT).filter((f) => !f.includes(`${path.sep}motion${path.sep}`));

  for (const svgPath of svgFiles) {
    const rel = path.relative(SVG_ROOT, svgPath);
    const stem = rel.replace(/\.svg$/i, '');
    const svgBuf = fs.readFileSync(svgPath);
    const { width, height } = resolveTargetSize(rel);

    const pngOut = path.join(OUT_ROOT, 'png', `${stem}.png`);
    const webpOut = path.join(OUT_ROOT, 'webp', `${stem}.webp`);
    fs.mkdirSync(path.dirname(pngOut), { recursive: true });
    fs.mkdirSync(path.dirname(webpOut), { recursive: true });

    await sharp(svgBuf, { density: 300 }).resize(width, height).png().toFile(pngOut);
    await sharp(svgBuf, { density: 300 }).resize(width, height).webp({ quality: 95 }).toFile(webpOut);
  }

  // Multi-size favicon PNGs + multi-resolution .ico
  const faviconSvg = fs.readFileSync(path.join(SVG_ROOT, 'icons', 'xforge-favicon.svg'));
  const icoDir = path.join(OUT_ROOT, 'ico');
  fs.mkdirSync(icoDir, { recursive: true });

  const icoFrames = [];
  for (const size of [16, 32, 48, 256]) {
    const buf = await sharp(faviconSvg, { density: 300 }).resize(size, size).png().toBuffer();
    icoFrames.push({ size, buf });
    const sizedOut = path.join(OUT_ROOT, 'png', 'icons', `xforge-favicon-${size}x${size}.png`);
    fs.writeFileSync(sizedOut, buf);
  }
  fs.writeFileSync(path.join(icoDir, 'favicon.ico'), buildIco(icoFrames));

  // Apple touch icon (180x180)
  const appSvg = fs.readFileSync(path.join(SVG_ROOT, 'icons', 'xforge-app-icon.svg'));
  await sharp(appSvg, { density: 300 })
    .resize(180, 180)
    .png()
    .toFile(path.join(OUT_ROOT, 'png', 'icons', 'apple-touch-icon.png'));

  // PDF Brand Sheet via Edge headless if available
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const htmlSheet = path.resolve('brand/BRAND_GUIDELINES_PRINT.html');
  const pdfOut = path.join(OUT_ROOT, 'pdf', 'XForge-Brand-Guidelines.pdf');
  fs.mkdirSync(path.dirname(pdfOut), { recursive: true });
  if (fs.existsSync(edgePath) && fs.existsSync(htmlSheet)) {
    execFileSync(edgePath, [
      '--headless',
      '--disable-gpu',
      '--no-pdf-header-footer',
      `--print-to-pdf=${pdfOut}`,
      `file:///${htmlSheet.replace(/\\/g, '/')}`
    ]);
  }

  console.log(`Exported ${svgFiles.length} PNG + WebP assets, favicon.ico, and Brand Guidelines PDF.`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
