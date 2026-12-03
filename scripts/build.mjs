import { mkdir, copyFile, cp } from 'node:fs/promises';
import './validate.mjs';
await mkdir('dist', { recursive: true });
for (const name of ['index.html', '_headers']) await copyFile(name, `dist/${name}`);
for (const name of ['css', 'js', 'assets']) await cp(name, `dist/${name}`, { recursive: true });
console.log('Static site ready in dist/');
