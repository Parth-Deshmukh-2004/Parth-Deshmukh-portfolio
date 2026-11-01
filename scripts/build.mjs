import { cp, mkdir, rm } from 'node:fs/promises';

await rm('dist', { recursive: true, force: true });
await mkdir('dist', { recursive: true });
for (const file of ['index.html', 'styles.css', 'script.js', 'favicon.svg', 'manus-routes.json']) {
  await cp(file, `dist/${file}`);
}
console.log('Static build complete: dist/');
