import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve('brand/svg');

// Core Apple-inspired Monolith Aperture geometry (128x128 viewBox)
const SQUIRCLE_OUTER =
  'M64 12 C102 12 116 26 116 64 C116 102 102 116 64 116 C26 116 12 102 12 64 C12 26 26 12 64 12 Z';
const XF_CUTOUT =
  'M34 40 H43.5 L48 52.5 L52.5 40 H62 L52.8 64 L62 88 H52.5 L48 75.5 L43.5 88 H34 L43.2 64 L34 40 Z M68 40 H94 V48.5 H76.5 V60 H89 V68.5 H76.5 V88 H68 V40 Z';
const XF_PURE_X =
  'M22 30 H35.5 L42.5 49 L49.5 30 H63 L49.2 64 L63 98 H49.5 L42.5 79 L35.5 98 H22 L35.8 64 L22 30 Z';
const XF_PURE_F =
  'M71 30 H106 V41.5 H82.5 V58.5 H99.5 V70 H82.5 V98 H71 V30 Z';

const FONT_STACK = "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif";

function writeSvg(relPath, content) {
  const full = path.join(ROOT, relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content.trim() + '\n', 'utf8');
}

function monolithSvg(fill = '#000000', bg = null) {
  const bgRect = bg ? `<rect width="128" height="128" fill="${bg}"/>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" fill="none">
  ${bgRect}<path fill="${fill}" fill-rule="evenodd" clip-rule="evenodd" d="${SQUIRCLE_OUTER} ${XF_CUTOUT}"/>
</svg>`;
}

function pureSymbolSvg(fill = '#000000') {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" fill="none">
  <path fill="${fill}" d="${XF_PURE_X}"/>
  <path fill="${fill}" d="${XF_PURE_F}"/>
</svg>`;
}

function wordmarkSvg(fill = '#000000') {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 72" fill="none">
  <text x="16" y="50" fill="${fill}" font-family="${FONT_STACK}" font-size="44" font-weight="600" letter-spacing="-1.6">XForge</text>
</svg>`;
}

function horizontalLogoSvg(fill = '#000000', bg = null) {
  const bgRect = bg ? `<rect width="420" height="128" fill="${bg}"/>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 128" fill="none">
  ${bgRect}<g transform="translate(12,12) scale(0.8125)">
    <path fill="${fill}" fill-rule="evenodd" clip-rule="evenodd" d="${SQUIRCLE_OUTER} ${XF_CUTOUT}"/>
  </g>
  <text x="132" y="81" fill="${fill}" font-family="${FONT_STACK}" font-size="52" font-weight="600" letter-spacing="-2">XForge</text>
</svg>`;
}

function verticalLogoSvg(fill = '#000000', bg = null) {
  const bgRect = bg ? `<rect width="240" height="220" fill="${bg}"/>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 220" fill="none">
  ${bgRect}<g transform="translate(56,20)">
    <path fill="${fill}" fill-rule="evenodd" clip-rule="evenodd" d="${SQUIRCLE_OUTER} ${XF_CUTOUT}"/>
  </g>
  <text x="120" y="182" text-anchor="middle" fill="${fill}" font-family="${FONT_STACK}" font-size="36" font-weight="600" letter-spacing="-1.4">XForge</text>
</svg>`;
}

function bannerSvg({ width, height, dark = false, title, subtitle, badge = 'INDEPENDENT ECOSYSTEM' }) {
  const bg = dark ? '#000000' : '#FFFFFF';
  const surface = dark ? '#1D1D1F' : '#F5F5F7';
  const fg = dark ? '#FFFFFF' : '#1D1D1F';
  const muted = '#86868B';
  const border = dark ? '#2C2C2E' : '#E5E5EA';
  const iconFill = dark ? '#FFFFFF' : '#000000';
  const scale = Math.min(width, height) / 540;
  const pad = Math.round(width * 0.08);
  const cy = Math.round(height / 2);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" fill="none">
  <rect width="${width}" height="${height}" fill="${bg}"/>
  <rect x="1" y="1" width="${width - 2}" height="${height - 2}" stroke="${border}" stroke-width="2"/>
  <circle cx="${width - pad}" cy="${cy}" r="${Math.round(height * 0.48)}" fill="${surface}"/>
  <g transform="translate(${pad}, ${Math.round(cy - 64 * scale)}) scale(${scale.toFixed(3)})">
    <path fill="${iconFill}" fill-rule="evenodd" clip-rule="evenodd" d="${SQUIRCLE_OUTER} ${XF_CUTOUT}"/>
  </g>
  <text x="${Math.round(pad + 150 * scale)}" y="${Math.round(cy - 18 * scale)}" fill="${muted}" font-family="${FONT_STACK}" font-size="${Math.round(14 * Math.max(1, scale))}" font-weight="600" letter-spacing="2">${badge}</text>
  <text x="${Math.round(pad + 150 * scale)}" y="${Math.round(cy + 26 * scale)}" fill="${fg}" font-family="${FONT_STACK}" font-size="${Math.round(48 * Math.max(0.85, scale))}" font-weight="600" letter-spacing="-1.6">${title}</text>
  <text x="${Math.round(pad + 150 * scale)}" y="${Math.round(cy + 62 * scale)}" fill="${muted}" font-family="${FONT_STACK}" font-size="${Math.round(20 * Math.max(0.85, scale))}" font-weight="400">${subtitle}</text>
</svg>`;
}

// 1. Core Logo Suite
writeSvg('logos/xforge-primary.svg', horizontalLogoSvg('#000000'));
writeSvg('logos/xforge-wordmark.svg', wordmarkSvg('#000000'));
writeSvg('logos/xforge-symbol.svg', monolithSvg('#000000'));
writeSvg('logos/xforge-monogram-xf.svg', pureSymbolSvg('#000000'));
writeSvg('logos/xforge-horizontal.svg', horizontalLogoSvg('#000000'));
writeSvg('logos/xforge-vertical.svg', verticalLogoSvg('#000000'));
writeSvg('logos/xforge-black.svg', monolithSvg('#000000'));
writeSvg('logos/xforge-white.svg', monolithSvg('#FFFFFF'));
writeSvg('logos/xforge-transparent.svg', pureSymbolSvg('#000000'));

// 2. Application, Favicon & Social Profile Icons
writeSvg('icons/xforge-app-icon.svg', monolithSvg('#FFFFFF', '#000000'));
writeSvg('icons/xforge-desktop-icon.svg', monolithSvg('#000000', '#F5F5F7'));
writeSvg('icons/xforge-mobile-icon.svg', monolithSvg('#FFFFFF', '#1D1D1F'));
writeSvg('icons/xforge-favicon.svg', monolithSvg('#000000'));
writeSvg('icons/xforge-discord-icon.svg', monolithSvg('#FFFFFF', '#000000'));
writeSvg('icons/xforge-social-profile.svg', monolithSvg('#000000', '#FFFFFF'));

// 3. Banners, OG & Email Branding
writeSvg(
  'banners/xforge-discord-banner.svg',
  bannerSvg({
    width: 960,
    height: 540,
    dark: true,
    title: 'XForge Community',
    subtitle: 'Tools. Technology. Community.',
    badge: 'OFFICIAL XFORGE HUB'
  })
);
writeSvg(
  'banners/xforge-social-cover.svg',
  bannerSvg({
    width: 1500,
    height: 500,
    dark: false,
    title: 'Build beyond boundaries.',
    subtitle: 'Independent tools, software and community — XForge',
    badge: 'XFORGE ECOSYSTEM'
  })
);
writeSvg(
  'banners/xforge-og-image.svg',
  bannerSvg({
    width: 1200,
    height: 630,
    dark: false,
    title: 'Build beyond boundaries.',
    subtitle: 'Tools. Technology. Community. — Independent Software &amp; Developer Platform',
    badge: 'XFORGE.DEV'
  })
);
writeSvg(
  'banners/xforge-email-header.svg',
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 120" fill="none">
  <rect width="600" height="120" fill="#FFFFFF"/>
  <line x1="0" y1="119" x2="600" y2="119" stroke="#E5E5EA" stroke-width="2"/>
  <g transform="translate(24,28) scale(0.5)">
    <path fill="#000000" fill-rule="evenodd" clip-rule="evenodd" d="${SQUIRCLE_OUTER} ${XF_CUTOUT}"/>
  </g>
  <text x="102" y="68" fill="#1D1D1F" font-family="${FONT_STACK}" font-size="26" font-weight="600" letter-spacing="-0.8">XForge</text>
  <text x="576" y="66" text-anchor="end" fill="#86868B" font-family="${FONT_STACK}" font-size="13" font-weight="500">Build beyond boundaries.</text>
</svg>`
);

// 4. Twelve Unified Ecosystem Product Icons (monochrome geometric glyphs inside hairline squircle)
const products = {
  basic: '<circle cx="64" cy="64" r="20" stroke="#1D1D1F" stroke-width="5"/>',
  pro: '<polygon points="64,40 86,64 64,88 42,64" fill="#1D1D1F"/>',
  ai: '<circle cx="64" cy="64" r="8" fill="#1D1D1F"/><circle cx="64" cy="64" r="22" stroke="#1D1D1F" stroke-width="4" stroke-dasharray="10 8"/>',
  studio: '<rect x="42" y="42" width="18" height="18" rx="4" fill="#1D1D1F"/><rect x="68" y="42" width="18" height="18" rx="4" stroke="#1D1D1F" stroke-width="4"/><rect x="42" y="68" width="44" height="18" rx="4" fill="#424245"/>',
  hub: '<circle cx="50" cy="54" r="9" fill="#1D1D1F"/><circle cx="78" cy="54" r="9" fill="#424245"/><path d="M40 82 C40 70 88 70 88 82" stroke="#1D1D1F" stroke-width="5" stroke-linecap="round"/>',
  cloud: '<path d="M46 78 H82 A14 14 0 0 0 84 50 A18 18 0 0 0 49 46 A16 16 0 0 0 46 78 Z" stroke="#1D1D1F" stroke-width="5" stroke-linejoin="round"/>',
  market: '<rect x="42" y="52" width="44" height="34" rx="6" stroke="#1D1D1F" stroke-width="5"/><path d="M52 52 V46 A12 12 0 0 1 76 46 V52" stroke="#1D1D1F" stroke-width="5"/>',
  sdk: '<path d="M52 48 L36 64 L52 80 M76 48 L92 64 L76 80 M68 44 L60 84" stroke="#1D1D1F" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',
  id: '<rect x="42" y="46" width="44" height="36" rx="8" stroke="#1D1D1F" stroke-width="5"/><circle cx="56" cy="64" r="5" fill="#1D1D1F"/><line x1="66" y1="60" x2="78" y2="60" stroke="#1D1D1F" stroke-width="4" stroke-linecap="round"/><line x1="66" y1="68" x2="74" y2="68" stroke="#1D1D1F" stroke-width="4" stroke-linecap="round"/>',
  labs: '<path d="M56 40 H72 M58 40 V54 L42 84 A4 4 0 0 0 46 90 H82 A4 4 0 0 0 86 84 L70 54 V40" stroke="#1D1D1F" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',
  support: '<circle cx="64" cy="64" r="24" stroke="#1D1D1F" stroke-width="5"/><circle cx="64" cy="64" r="10" stroke="#424245" stroke-width="4"/>',
  status: '<polyline points="36,66 48,66 56,46 68,82 76,60 92,60" stroke="#1D1D1F" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'
};

for (const [slug, glyph] of Object.entries(products)) {
  writeSvg(
    `products/xforge-${slug}.svg`,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" fill="none">
  <rect x="12" y="12" width="104" height="104" rx="24" fill="#F5F5F7" stroke="#E5E5EA" stroke-width="2"/>
  ${glyph}
</svg>`
  );
}

// 5. Restrained Monochrome Loading Animation SVG
writeSvg(
  'motion/xforge-loading.svg',
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <circle cx="32" cy="32" r="24" stroke="#E5E5EA" stroke-width="3"/>
  <path d="M32 8 A24 24 0 0 1 56 32" stroke="#000000" stroke-width="3" stroke-linecap="round">
    <animateTransform attributeName="transform" type="rotate" from="0 32 32" to="360 32 32" dur="0.9s" repeatCount="indefinite"/>
  </path>
</svg>`
);

console.log('Generated all XForge brand SVGs.');
