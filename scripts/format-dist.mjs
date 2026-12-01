// Merapikan HTML hasil build (dist/*.html) agar mudah dibaca.
// Dijalankan otomatis setelah `astro build`.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import prettier from 'prettier';

async function* walkHtml(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      yield* walkHtml(fullPath);
    } else if (entry.name.endsWith('.html')) {
      yield fullPath;
    }
  }
}

for await (const file of walkHtml('dist')) {
  const source = await readFile(file, 'utf8');
  const formatted = await prettier.format(source, {
    parser: 'html',
    printWidth: 100,
    tabWidth: 2,
  });
  await writeFile(file, formatted);
  console.log(`✔ ${file}`);
}
