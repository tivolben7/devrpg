import type { ExerciseTest, TechId } from '@/types'
import piniaGlobalSource from '../../node_modules/pinia/dist/pinia.iife.prod.js?raw'

export interface SandboxLog {
  level: 'log' | 'warn' | 'error'
  text: string
}

export interface SandboxTestResult {
  id: string
  passed: boolean
  message?: string
}

export interface SandboxMessage {
  type: 'dra-sandbox-result'
  results: SandboxTestResult[]
  logs: SandboxLog[]
  errorCount: number
}

export interface SandboxOptions {
  html: string
  css: string
  js: string
  tech: TechId
  tests?: ExerciseTest[]
  vueSource?: string
  routerSource?: string
  tailwindSource?: string
}

const BASE_CSS = `
  *, *::before, *::after { box-sizing: border-box; }
  html, body { margin: 0; }
  body {
    font-family: "Segoe UI", system-ui, -apple-system, sans-serif;
    color: #1e293b;
    background: #ffffff;
    padding: 16px;
    line-height: 1.5;
  }
  img { max-width: 100%; }
`

/** Экранирует строку для безопасной вставки в <script> как JS-литерал. */
function jsLiteral(value: string): string {
  return JSON.stringify(value)
    .replace(/</g, '\\u003c')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029')
}

function embed(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c')
}

const HARNESS = `
const USER_JS = __USER_JS__;
const TESTS = __TESTS__;
const logs = [];
const stringify = (value) => {
  try {
    if (typeof value === 'string') return value;
    if (typeof value === 'function') return '[function ' + (value.name || 'anonymous') + ']';
    return JSON.stringify(value);
  } catch (error) { return String(value); }
};
const pushLog = (level, args) => logs.push({ level, text: Array.from(args).map(stringify).join(' ') });
for (const level of ['log', 'warn', 'error']) {
  const original = console[level].bind(console);
  console[level] = (...args) => { pushLog(level, args); original(...args); };
}
let errorCount = 0;
window.addEventListener('error', (event) => { errorCount += 1; pushLog('error', [event.message]); });
window.addEventListener('unhandledrejection', (event) => { errorCount += 1; pushLog('error', [String(event.reason)]); });

__VUE_SETUP__
__ROUTER_SETUP__
__PINIA_SETUP__
__TAILWIND_SETUP__

const script = document.createElement('script');
script.textContent = USER_JS;
document.body.appendChild(script);

await new Promise((resolve) => setTimeout(resolve, 60));
await new Promise((resolve) => setTimeout(resolve, 240));

const normalize = (value) => String(value ?? '').replace(/\\s+/g, ' ').trim().toLowerCase();
const hexToRgb = (hex) => {
  let value = hex.slice(1);
  if (value.length === 3 || value.length === 4) value = value.split('').map((c) => c + c).join('');
  const number = parseInt(value.slice(0, 6), 16);
  return 'rgb(' + ((number >> 16) & 255) + ',' + ((number >> 8) & 255) + ',' + (number & 255) + ')';
};
const normalizeCss = (value) => {
  let normalized = String(value ?? '').trim().toLowerCase();
  if (/^#[0-9a-f]{3,8}$/.test(normalized)) normalized = hexToRgb(normalized);
  return normalized.replace(/\\s+/g, '');
};
const deepEqual = (a, b) => {
  if (a === b) return true;
  if (typeof a !== typeof b) return false;
  if (a === null || b === null) return false;
  if (Array.isArray(a) || Array.isArray(b)) {
    if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
    return a.every((item, index) => deepEqual(item, b[index]));
  }
  if (typeof a === 'object') {
    const keysA = Object.keys(a).sort();
    const keysB = Object.keys(b).sort();
    if (keysA.length !== keysB.length || keysA.some((key, index) => key !== keysB[index])) return false;
    return keysA.every((key) => deepEqual(a[key], b[key]));
  }
  return false;
};
const resolveFunction = (name) => {
  if (typeof window[name] === 'function') return window[name];
  try { const fn = (0, eval)(name); return typeof fn === 'function' ? fn : undefined; } catch (error) { return undefined; }
};

const results = [];
for (const test of TESTS) {
  const check = test.check;
  try {
    let passed = false;
    if (check.type === 'exists') {
      passed = Boolean(document.querySelector(check.selector));
    } else if (check.type === 'count') {
      passed = document.querySelectorAll(check.selector).length >= check.min;
    } else if (check.type === 'text') {
      const element = document.querySelector(check.selector);
      passed = Boolean(element) && (element.textContent || '').includes(check.contains);
    } else if (check.type === 'attribute') {
      const element = document.querySelector(check.selector);
      passed = Boolean(element) && element.hasAttribute(check.name) &&
        (check.value === undefined || element.getAttribute(check.name) === check.value);
    } else if (check.type === 'css-property') {
      const element = document.querySelector(check.selector);
      passed = Boolean(element) &&
        normalizeCss(getComputedStyle(element).getPropertyValue(check.property)) === normalizeCss(check.value);
    } else if (check.type === 'js-call') {
      const fn = resolveFunction(check.functionName);
      if (typeof fn === 'function') {
        const actual = fn.apply(window, check.args);
        passed = deepEqual(actual, check.expected);
      }
    } else if (check.type === 'click') {
      const element = document.querySelector(check.selector);
      if (element) {
        element.click();
        await new Promise((resolve) => setTimeout(resolve, 120));
        passed = true;
      }
    } else if (check.type === 'hash') {
      passed = location.hash.includes(check.contains);
    } else if (check.type === 'no-console-errors') {
      passed = errorCount === 0;
    }
    results.push({ id: test.id, passed, message: passed ? undefined : test.description });
  } catch (error) {
    results.push({ id: test.id, passed: false, message: String(error && error.message ? error.message : error) });
  }
}

parent.postMessage({ type: 'dra-sandbox-result', results, logs, errorCount }, '*');
`

function vueSetup(vueSource: string): string {
  return `
const VUE_SOURCE = ${jsLiteral(vueSource)};
const vueUrl = URL.createObjectURL(new Blob([VUE_SOURCE], { type: 'text/javascript' }));
window.Vue = await import(vueUrl);
`
}

function tailwindSetup(tailwindSource: string): string {
  return `
const TAILWIND_SOURCE = ${jsLiteral(tailwindSource)};
const tailwindScript = document.createElement('script');
tailwindScript.textContent = TAILWIND_SOURCE;
document.head.appendChild(tailwindScript);
`
}

function routerSetup(routerSource: string): string {
  return `
const ROUTER_SOURCE = ${jsLiteral(routerSource)};
const routerScript = document.createElement('script');
routerScript.textContent = ROUTER_SOURCE;
document.head.appendChild(routerScript);
`
}

function piniaSetup(piniaSource: string): string {
  return `
const PINIA_SOURCE = ${jsLiteral(piniaSource)};
const piniaScript = document.createElement('script');
piniaScript.textContent = PINIA_SOURCE;
document.head.appendChild(piniaScript);
`
}

export function buildSandboxDocument(options: SandboxOptions): string {
  const { html, css, js, tech, tests = [], vueSource, routerSource, tailwindSource } = options
  const needsVue = tech === 'vue' || tech === 'vue-tailwind'
  const safeCss = css.replace(/<\/style/gi, '<\\/style')
  const harness = HARNESS
    .replace('__USER_JS__', () => jsLiteral(js))
    .replace('__TESTS__', () => embed(tests))
    .replace('__VUE_SETUP__', () => (needsVue && vueSource ? vueSetup(vueSource) : ''))
    .replace('__ROUTER_SETUP__', () => (needsVue && routerSource ? routerSetup(routerSource) : ''))
    .replace('__PINIA_SETUP__', () => (needsVue ? piniaSetup(piniaGlobalSource) : ''))
    .replace('__TAILWIND_SETUP__', () => (tailwindSource ? tailwindSetup(tailwindSource) : ''))

  return `<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline' 'unsafe-eval' blob:; img-src data: blob:; font-src data:; media-src data: blob:; connect-src 'none'" />
<style>${BASE_CSS}${safeCss}</style>
</head>
<body>
${html}
<script type="module">
${harness}
</script>
</body>
</html>`
}

let vueSourcePromise: Promise<string> | null = null

export async function loadVueRuntime(): Promise<string> {
  if (!vueSourcePromise) {
    vueSourcePromise = import('vue/dist/vue.esm-browser.js?raw').then((module) => module.default as string)
  }
  return vueSourcePromise
}

let routerSourcePromise: Promise<string> | null = null

export async function loadVueRouterRuntime(): Promise<string> {
  if (!routerSourcePromise) {
    routerSourcePromise = import('vue-router/dist/vue-router.global.prod.js?raw').then(
      (module) => module.default as string,
    )
  }
  return routerSourcePromise
}

let tailwindSourcePromise: Promise<string | null> | null = null

export async function loadTailwindRuntime(): Promise<string | null> {
  if (!tailwindSourcePromise) {
    tailwindSourcePromise = import('@tailwindcss/browser?raw')
      .then((module) => module.default as string)
      .catch(() => null)
  }
  return tailwindSourcePromise
}
