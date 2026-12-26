#!/usr/bin/env node
/** Patch Capacitor-generated Android project for VESTO.
 * Run AFTER `npx cap add android`, BEFORE `npx cap sync android`.
 * Idempotent. Portrait, configChanges, brand window background,
 * launcher icons + splash from assets/, version from APP_VERSION env. */
import { existsSync, readFileSync, writeFileSync, cpSync, mkdirSync, readdirSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const mainDir = join(root, 'android/app/src/main');
const manifestPath = join(mainDir, 'AndroidManifest.xml');
if (!existsSync(manifestPath)) { console.error('ERROR: android/ not found. Run `npx cap add android` first.'); process.exit(1); }
let manifest = readFileSync(manifestPath, 'utf8');
manifest = manifest.replace(/(<activity[^>]*android:name="[^"]*MainActivity"[^>]*?)(\/?>)/, (m, head, tail) => {
  let h = head;
  const setAttr = (name, value) => { const re = new RegExp(`${name}="[^"]*"`); if (re.test(h)) h = h.replace(re, `${name}="${value}"`); else h += ` ${name}="${value}"`; };
  setAttr('android:screenOrientation', 'portrait');
  setAttr('android:configChanges', 'orientation|keyboardHidden|keyboard|screenSize|locale|smallestScreenSize|screenLayout|uiMode');
  setAttr('android:hardwareAccelerated', 'true');
  return h + tail;
});
writeFileSync(manifestPath, manifest);
const assetsDir = join(root, 'assets'); const resDir = join(mainDir, 'res'); let copied = 0;
if (existsSync(assetsDir)) {
  for (const name of readdirSync(assetsDir)) if (name.startsWith('mipmap-')) { cpSync(join(assetsDir, name), join(resDir, name), { recursive: true }); copied++; }
  const fg = join(assetsDir, 'icon-foreground-432.png'), bg = join(assetsDir, 'icon-background-432.png');
  if (existsSync(fg) && existsSync(bg)) {
    const xxx = join(resDir, 'mipmap-xxxhdpi'); mkdirSync(xxx, { recursive: true });
    cpSync(fg, join(xxx, 'ic_launcher_foreground.png')); cpSync(bg, join(xxx, 'ic_launcher_background.png'));
    const anydpi = join(resDir, 'mipmap-anydpi-v26'); mkdirSync(anydpi, { recursive: true });
    const adaptive = `<?xml version="1.0" encoding="utf-8"?>\n<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">\n    <background android:drawable="@mipmap/ic_launcher_background" />\n    <foreground android:drawable="@mipmap/ic_launcher_foreground" />\n</adaptive-icon>\n`;
    writeFileSync(join(anydpi, 'ic_launcher.xml'), adaptive); writeFileSync(join(anydpi, 'ic_launcher_round.xml'), adaptive); copied++;
  }
  const splash = join(assetsDir, 'splash.png');
  if (existsSync(splash)) { const dn = join(resDir, 'drawable-nodpi'); mkdirSync(dn, { recursive: true }); cpSync(splash, join(dn, 'splash.png')); copied++; }
}
const stylesPath = join(resDir, 'values/styles.xml');
if (existsSync(stylesPath)) {
  let styles = readFileSync(stylesPath, 'utf8');
  styles = styles.replace(/<item name="android:windowBackground">[^<]*<\/item>/, '<item name="android:windowBackground">#6E1423</item>');
  if (!styles.includes('android:windowBackground')) styles = styles.replace('</style>', '        <item name="android:windowBackground">#6E1423</item>\n    </style>');
  writeFileSync(stylesPath, styles);
}
const gradlePath = join(root, 'android/app/build.gradle');
const version = (process.env.APP_VERSION || '1.1.0').replace(/^v/, '');
if (existsSync(gradlePath)) {
  let g = readFileSync(gradlePath, 'utf8');
  g = g.replace(/versionCode\s+\d+/, 'versionCode 2').replace(/versionName\s+"[^"]*"/, `versionName "${version}"`);
  writeFileSync(gradlePath, g);
}
console.log(`Android overrides applied for VESTO (icons/splash groups: ${copied}, version ${version}).`);
