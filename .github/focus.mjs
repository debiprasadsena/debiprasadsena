import { readFileSync, writeFileSync } from 'node:fs';

const { PROJECT, URL: link, NOTE } = process.env;
function plain(value) {
  if (!value?.trim()) throw Error('Enter a project name and a short note.');
  return value.trim().replace(/\s+/g, ' ').replace(/[\\`*_{}\[\]<>~|]/g, '\\$&');
}
const url = new URL(link);
if (url.protocol !== 'https:' || url.username || url.password) throw Error('Use a public HTTPS link.');
const focus = `**Currently working on** · [${plain(PROJECT)}](<${url.href}>) — ${plain(NOTE)}`;
const file = 'README.md';
const source = readFileSync(file, 'utf8');
const section = /<!-- focus:start -->[\s\S]*?<!-- focus:end -->/;
if (!section.test(source)) throw Error('Missing focus markers.');
writeFileSync(file, source.replace(section, () => `<!-- focus:start -->\n${focus}\n<!-- focus:end -->`));
