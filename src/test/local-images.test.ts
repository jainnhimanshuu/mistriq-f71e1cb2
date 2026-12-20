import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

function filesIn(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? filesIn(path) : [path];
  });
}

describe('self-hosted images', () => {
  it('includes an unchanged local copy of every original image', () => {
    const pointers = filesIn(resolve('src/assets')).filter((path) => path.endsWith('.asset.json'));
    expect(pointers.length).toBeGreaterThan(0);
    for (const path of pointers) {
      const pointer = JSON.parse(readFileSync(path, 'utf8')) as { original_filename: string; size: number };
      const folder = path.slice(resolve('src/assets').length, path.lastIndexOf('/'));
      const local = join(resolve('public/images'), folder, pointer.original_filename);
      expect(statSync(local).size, local).toBe(pointer.size);
    }
  });

  it('uses existing local files without runtime asset-proxy imports', () => {
    const sources = filesIn(resolve('src')).filter((path) => /\.(ts|tsx|css)$/.test(path) && !path.includes('/test/'));
    const images: string[] = [];
    for (const path of sources) {
      const source = readFileSync(path, 'utf8');
      expect(source, path).not.toContain('.asset.json');
      expect(source, path).not.toContain('/__l5e/assets-v1/');
      for (const match of source.matchAll(/url: ['"](\/images\/[^'"]+)['"]/g)) {
        const image = match[1];
        if (!image) throw new Error('Missing image path');
        images.push(image);
        expect(statSync(join(resolve('public'), image)).size, image).toBeGreaterThan(0);
      }
    }
    expect(images.length).toBeGreaterThan(0);
  });
});
