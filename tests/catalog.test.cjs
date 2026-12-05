const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync('app.js', 'utf8');
const catalog = source.slice(0, source.indexOf('const STARTERS'));
const context = vm.createContext({});
vm.runInContext(catalog + '\nthis.tools = BUILTINS; this.categories = CATEGORIES;', context);
const tools = context.tools;
assert.equal(new Set(tools.map(tool => tool.id)).size, tools.length);
for (const id of ['chatgpt', 'claude', 'gemini', 'meta', 'mistral', 'copilot', 'reka', 'perplexity']) assert.ok(tools.some(tool => tool.id === id), `existing ${id} retained`);
for (const category of context.categories) assert.ok(tools.some(tool => tool.categories.includes(category)), `${category} populated`);
for (const tool of tools) {
  assert.equal(new URL(tool.url).protocol, 'https:');
  assert.ok(tool.categories.every(category => context.categories.includes(category)));
}
assert.ok(tools.find(tool => tool.id === 'chatgpt').categories.includes('AI coding tools'));
console.log('Catalog categories, existing IDs, and HTTPS destinations passed.');
