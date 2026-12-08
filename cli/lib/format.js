// Terminal formatting helpers: colours, numbers, layout.
// No dependencies — plain ANSI escapes.

let colourEnabled = detectColour();

function detectColour() {
  const forced = process.env.FORCE_COLOR;
  if (forced === '0' || forced === 'false') return false;
  if (forced && forced !== '') return true;
  if (process.env.NO_COLOR !== undefined && process.env.NO_COLOR !== '') return false;
  if ((process.env.TERM || '') === 'dumb') return false;
  return Boolean(process.stdout.isTTY);
}

export function setColour(mode) {
  if (mode === 'on') colourEnabled = true;
  else if (mode === 'off') colourEnabled = false;
}

export function colourOn() {
  return colourEnabled;
}

const wrap = (open, close) => (s) => (colourEnabled ? `\u001b[${open}m${s}\u001b[${close}m` : String(s));

export const c = {
  bold: wrap('1', '22'),
  dim: wrap('2', '22'),
  italic: wrap('3', '23'),
  red: wrap('31', '39'),
  green: wrap('32', '39'),
  yellow: wrap('33', '39'),
  blue: wrap('34', '39'),
  magenta: wrap('35', '39'),
  cyan: wrap('36', '39'),
  white: wrap('37', '39'),
  grey: wrap('90', '39'),
  brightGreen: wrap('92', '39'),
  brightRed: wrap('91', '39'),
  brightYellow: wrap('93', '39'),
  bgRed: (s) => (colourEnabled ? `\u001b[41;97m ${s} \u001b[0m` : ` ${s} `),
  bgGreen: (s) => (colourEnabled ? `\u001b[42;30m ${s} \u001b[0m` : ` ${s} `),
  bgYellow: (s) => (colourEnabled ? `\u001b[43;30m ${s} \u001b[0m` : ` ${s} `),
};

// ---------- numbers ----------

function compactNumber(n) {
  const a = Math.abs(n);
  if (a >= 1e12) return `${trimZeros(n / 1e12)}T`;
  if (a >= 1e9) return `${trimZeros(n / 1e9)}B`;
  if (a >= 1e6) return `${trimZeros(n / 1e6)}M`;
  if (a >= 1e3) return `${trimZeros(n / 1e3)}K`;
  return trimZeros(n);
}

function trimZeros(n) {
  if (!Number.isFinite(n)) return 'n/a';
  const fixed = Math.abs(n) >= 100 ? n.toFixed(1) : n.toFixed(2);
  return fixed.replace(/\.0+$/, '').replace(/(\.\d*?)0+$/, '$1');
}

export function isNum(n) {
  return typeof n === 'number' && Number.isFinite(n);
}

export function fmtUsd(n) {
  if (!isNum(n)) return null;
  if (Math.abs(n) < 1) return `$${fmtPriceBody(n)}`;
  return `$${compactNumber(n)}`;
}

function fmtPriceBody(n) {
  const a = Math.abs(n);
  if (a === 0) return '0';
  if (a >= 1) {
    const decimals = a >= 1000 ? 2 : a >= 10 ? 3 : 4;
    return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: decimals });
  }
  if (a >= 0.01) return n.toFixed(5).replace(/0+$/, '').replace(/\.$/, '');
  const decimals = Math.min(12, Math.max(3, 2 - Math.floor(Math.log10(a))));
  return n.toFixed(decimals);
}

export function fmtPrice(n) {
  if (!isNum(n)) return null;
  return `$${fmtPriceBody(n)}`;
}

export function fmtInt(n) {
  if (!isNum(n)) return null;
  return Math.round(n).toLocaleString('en-US');
}

export function fmtPct(n, { signed = true, digits = 2 } = {}) {
  if (!isNum(n)) return null;
  const sign = signed && n > 0 ? '+' : '';
  return `${sign}${n.toFixed(digits)}%`;
}

export function fmtDuration(ms) {
  if (!isNum(ms)) return null;
  return ms < 1000 ? `${Math.round(ms)}ms` : `${(ms / 1000).toFixed(2)}s`;
}

// ---------- layout ----------

const WIDTH = 62;

export function rule(char = '─') {
  return `  ${c.grey(char.repeat(WIDTH))}`;
}

// "  label        value" with a fixed label column.
export function row(label, value, { labelWidth = 18, indent = '  ' } = {}) {
  const pad = label.padEnd(labelWidth, ' ');
  return `${indent}${c.grey(pad)}${value}`;
}

export function shorten(text, max) {
  const s = String(text ?? '');
  return s.length <= max ? s : `${s.slice(0, max - 1)}…`;
}
