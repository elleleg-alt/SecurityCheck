// Wraps src/playbook.html (the page source) into a standalone index.html.
// Usage: node build.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const src = readFileSync(new URL('./src/playbook.html', import.meta.url), 'utf8');
const marker = '<!--/head-->';
const at = src.indexOf(marker);
if (at < 0) throw new Error('src/playbook.html is missing the ' + marker + ' marker');

const head = src.slice(0, at).trim();
const body = src.slice(at + marker.length).trim();

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="description" content="A 90-day personal exposure playbook: find out what leaked, lock your accounts and phone number, freeze your identity, and erase your digital footprint.">
<meta name="referrer" content="no-referrer">
<style>:root{color-scheme:light;padding:env(safe-area-inset-top,0px) 0 env(safe-area-inset-bottom,0px)}img{max-width:100%}[hidden]{display:none!important}</style>
${head}
</head>
<body>
${body}
</body>
</html>
`;

writeFileSync(new URL('./index.html', import.meta.url), html);
console.log('Wrote index.html (' + Math.round(html.length / 1024) + ' KB)');
