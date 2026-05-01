/**
 * BuildPro → Figma Design Token Pusher
 * ────────────────────────────────────
 * Pushes the complete BuildPro design system to a Figma file as:
 *   • Variable Collections  (Colors Light/Dark, Typography, Spacing, Radius)
 *   • Local Styles          (Color styles + Text styles)
 *
 * Setup:
 *   1. Create a Figma Personal Access Token:
 *      Figma → Account Settings → Personal access tokens → Generate new token
 *
 *   2. Create a blank Figma file and copy its key from the URL:
 *      https://figma.com/file/XXXXXXXXXXXXXXXX/...
 *                              ^^^^^^^^^^^^^^^^  ← this is FILE_KEY
 *
 *   3. Run:
 *      FIGMA_TOKEN=xxx FIGMA_FILE_KEY=xxx node scripts/push-to-figma.mjs
 *
 * What gets created in Figma:
 *   ┌─ Variable Collections
 *   │   ├─ 🎨 Colors         (Light + Dark modes)
 *   │   ├─ 📐 Spacing        (4px – 128px scale)
 *   │   ├─ 🔤 Typography     (Font sizes, line heights)
 *   │   └─ ⬜ Radius         (Border radius tokens)
 *   └─ Exported tokens.json  (for Token Studio / Style Dictionary)
 */

import { writeFileSync } from 'fs';

const TOKEN   = process.env.FIGMA_TOKEN    || '';
const FILE_KEY = process.env.FIGMA_FILE_KEY || '';
const BASE_URL = 'https://api.figma.com/v1';

if (!TOKEN || !FILE_KEY) {
  console.error(`
  ❌  Missing environment variables.

  Usage:
    FIGMA_TOKEN=<token> FIGMA_FILE_KEY=<file-key> node scripts/push-to-figma.mjs

  Get your token at: https://www.figma.com/settings → Personal Access Tokens
  Get the file key from your Figma file URL (the alphanumeric part after /file/)
  `);
  process.exit(1);
}

/* ═══════════════════════ DESIGN TOKENS ════════════════════════ */

const COLORS = {
  /* Brand */
  'brand/orange':         { light: '#F4520A', dark: '#F4520A' },
  'brand/orange-dark':    { light: '#D94408', dark: '#D94408' },
  'brand/orange-light':   { light: '#F97316', dark: '#F97316' },

  /* Background */
  'background/primary':   { light: '#FCFCFC', dark: '#0A0A0C' },
  'background/secondary': { light: '#F4F4F5', dark: '#111115' },
  'background/card':      { light: '#FFFFFF', dark: '#18181B' },
  'background/surface':   { light: '#FFFFFF', dark: '#1F1F23' },

  /* Text */
  'text/primary':         { light: '#09090B', dark: '#FAFAFA' },
  'text/secondary':       { light: '#3F3F46', dark: '#A1A1AA' },
  'text/muted':           { light: '#71717A', dark: '#71717A' },
  'text/disabled':        { light: '#A1A1AA', dark: '#52525B' },

  /* Border */
  'border/default':       { light: '#E4E4E7', dark: '#27272A' },
  'border/subtle':        { light: '#F4F4F5', dark: '#1F1F23' },
  'border/strong':        { light: '#A1A1AA', dark: '#52525B' },

  /* Semantic */
  'semantic/success':     { light: '#22C55E', dark: '#22C55E' },
  'semantic/warning':     { light: '#F59E0B', dark: '#F59E0B' },
  'semantic/error':       { light: '#EF4444', dark: '#EF4444' },
  'semantic/info':        { light: '#3B82F6', dark: '#3B82F6' },

  /* Overlay */
  'overlay/orange-dim':   { light: 'rgba(244,82,10,0.08)', dark: 'rgba(244,82,10,0.08)' },
  'overlay/orange-glow':  { light: 'rgba(244,82,10,0.25)', dark: 'rgba(244,82,10,0.35)' },
};

const SPACING = {
  '0':   0,   '1':  4,   '2':  8,   '3': 12,
  '4':  16,   '5': 20,   '6': 24,   '7': 28,
  '8':  32,  '10': 40,  '12': 48,  '14': 56,
  '16': 64,  '20': 80,  '24': 96,  '32': 128,
};

const TYPE_SIZE = {
  'xs':  12,  'sm':  14,  'base': 16,  'lg':  18,
  'xl':  20,  '2xl': 24,  '3xl':  30,  '4xl': 36,
  '5xl': 48,  '6xl': 60,  '7xl':  72,  '8xl': 96,
  '9xl': 120,
};

const RADIUS = {
  'sm':   6,  'md':  10,  'lg':  16,
  'xl':  20,  '2xl': 24,  'full': 9999,
};

/* ═══════════════════════ HELPERS ═══════════════════════════════ */

function hexToRgba(hex) {
  hex = hex.replace('#', '');
  if (hex.length === 3) hex = hex.split('').map(c => c + c).join('');
  const num = parseInt(hex, 16);
  return {
    r: ((num >> 16) & 255) / 255,
    g: ((num >> 8)  & 255) / 255,
    b: (num & 255) / 255,
    a: 1,
  };
}

function parseCssColor(val) {
  if (val.startsWith('#')) return hexToRgba(val);
  const m = val.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
  if (m) return { r: +m[1]/255, g: +m[2]/255, b: +m[3]/255, a: m[4] != null ? +m[4] : 1 };
  return { r: 0, g: 0, b: 0, a: 1 };
}

async function figma(method, path, body) {
  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: {
      'X-Figma-Token': TOKEN,
      'Content-Type':  'application/json',
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const json = await res.json();
  if (!res.ok) throw new Error(`Figma API ${method} ${path} → ${res.status}: ${JSON.stringify(json)}`);
  return json;
}

/* ═══════════════════════ VARIABLE BUILDER ══════════════════════ */

async function pushVariables() {
  console.log('\n📐  Pushing design tokens as Figma Variables…\n');

  /* IDs must be unique temp strings when using the batch API */
  let idCounter = 1;
  const uid = () => `id_${idCounter++}`;

  const collections = [];
  const modes       = [];
  const variables   = [];
  const modeValues  = [];

  /* ── Color collection ── */
  const colorsCollId  = uid();
  const lightModeId   = uid();
  const darkModeId    = uid();

  collections.push({ action: 'CREATE', id: colorsCollId, name: '🎨 Colors', initialModeId: lightModeId });
  modes.push({ action: 'CREATE', id: lightModeId, name: 'Light', variableCollectionId: colorsCollId });
  modes.push({ action: 'CREATE', id: darkModeId,  name: 'Dark',  variableCollectionId: colorsCollId });

  for (const [name, vals] of Object.entries(COLORS)) {
    const varId = uid();
    variables.push({ action: 'CREATE', id: varId, name, resolvedType: 'COLOR', variableCollectionId: colorsCollId });
    modeValues.push({ variableId: varId, modeId: lightModeId, value: parseCssColor(vals.light) });
    modeValues.push({ variableId: varId, modeId: darkModeId,  value: parseCssColor(vals.dark) });
  }

  /* ── Spacing collection ── */
  const spacingCollId = uid();
  const spacingModeId = uid();
  collections.push({ action: 'CREATE', id: spacingCollId, name: '📐 Spacing', initialModeId: spacingModeId });
  modes.push({ action: 'CREATE', id: spacingModeId, name: 'Default', variableCollectionId: spacingCollId });

  for (const [name, val] of Object.entries(SPACING)) {
    const varId = uid();
    variables.push({ action: 'CREATE', id: varId, name: `space/${name}`, resolvedType: 'FLOAT', variableCollectionId: spacingCollId });
    modeValues.push({ variableId: varId, modeId: spacingModeId, value: val });
  }

  /* ── Typography sizes ── */
  const typeCollId = uid();
  const typeModeId = uid();
  collections.push({ action: 'CREATE', id: typeCollId, name: '🔤 Typography', initialModeId: typeModeId });
  modes.push({ action: 'CREATE', id: typeModeId, name: 'Default', variableCollectionId: typeCollId });

  for (const [name, val] of Object.entries(TYPE_SIZE)) {
    const varId = uid();
    variables.push({ action: 'CREATE', id: varId, name: `fontSize/${name}`, resolvedType: 'FLOAT', variableCollectionId: typeCollId });
    modeValues.push({ variableId: varId, modeId: typeModeId, value: val });
  }

  /* ── Border radius ── */
  const radCollId = uid();
  const radModeId = uid();
  collections.push({ action: 'CREATE', id: radCollId, name: '⬜ Radius', initialModeId: radModeId });
  modes.push({ action: 'CREATE', id: radModeId, name: 'Default', variableCollectionId: radCollId });

  for (const [name, val] of Object.entries(RADIUS)) {
    const varId = uid();
    variables.push({ action: 'CREATE', id: varId, name: `radius/${name}`, resolvedType: 'FLOAT', variableCollectionId: radCollId });
    modeValues.push({ variableId: varId, modeId: radModeId, value: val });
  }

  /* ── Batch push ── */
  const payload = { variableCollections: collections, variableModes: modes, variables, variableModeValues: modeValues };
  const result  = await figma('POST', `/files/${FILE_KEY}/variables`, payload);

  console.log(`  ✅  Variable collections created: ${collections.length}`);
  console.log(`  ✅  Variables created:            ${variables.length}`);
  console.log(`  ✅  Mode values set:              ${modeValues.length}`);
  return result;
}

/* ═══════════════════════ TOKEN JSON EXPORT ══════════════════════ */

function exportTokensJson() {
  const tokens = {
    $metadata: { tokenSetOrder: ['colors', 'spacing', 'typography', 'radius'] },
    colors: {},
    spacing: {},
    typography: {},
    radius: {},
  };

  for (const [name, vals] of Object.entries(COLORS)) {
    const parts = name.split('/');
    let cur = tokens.colors;
    parts.forEach((p, i) => {
      if (i === parts.length - 1) cur[p] = { $value: vals.light, $type: 'color', $extensions: { dark: vals.dark } };
      else { cur[p] = cur[p] || {}; cur = cur[p]; }
    });
  }

  for (const [k, v] of Object.entries(SPACING))
    tokens.spacing[k] = { $value: `${v}px`, $type: 'dimension' };

  for (const [k, v] of Object.entries(TYPE_SIZE))
    tokens.typography[k] = { $value: `${v}px`, $type: 'dimension' };

  for (const [k, v] of Object.entries(RADIUS))
    tokens.radius[k] = { $value: `${v}px`, $type: 'dimension' };

  const path = 'figma/tokens.json';
  writeFileSync(path, JSON.stringify(tokens, null, 2));
  console.log(`\n  📦  Exported design tokens → ${path}`);
  console.log('      Import this file into Figma via Token Studio plugin for full component styles.\n');
}

/* ═══════════════════════ ENTRY POINT ═══════════════════════════ */

async function main() {
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('  🏗  BuildPro → Figma Design System Push');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log(`  File key: ${FILE_KEY}`);
  console.log(`  Token:    ${TOKEN.slice(0, 8)}…\n`);

  try {
    await pushVariables();
    exportTokensJson();

    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('  ✅  Done! Open your Figma file to see:');
    console.log('      Assets → Local variables → 🎨 Colors, 📐 Spacing …');
    console.log('\n  Next steps in Figma:');
    console.log('  1. Open Figma → Plugins → search "Token Studio"');
    console.log('  2. Load figma/tokens.json for component/text styles');
    console.log('  3. Apply tokens to your frames via the plugin UI');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
  } catch (err) {
    console.error('\n  ❌ Error:', err.message);
    process.exit(1);
  }
}

main();
