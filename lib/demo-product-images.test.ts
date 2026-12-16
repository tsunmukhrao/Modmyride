import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { additionalParts } from './imported-parts';
import { getDemoProductImage } from './demo-product-images';

describe('demo catalog photos', () => {
  it('returns a photo URL for every seeded product category', () => {
    const categories = ['Interior', 'Exterior', 'Lighting', 'Wheels', 'Wheels & Tyres', 'Audio & Tech', 'Safety & Maintenance', 'Car Care & Utility', 'Performance'];
    for (const category of categories) {
      expect(getDemoProductImage(category)).toMatch(/^https:\/\/images\.pexels\.com\/photos\//);
    }
  });

  it('uses a safe general automotive photo for an unknown category', () => {
    expect(getDemoProductImage('Unlisted')).toContain('images.pexels.com/photos/36903243/');
  });

  it('ships a distinct local illustration for each of the 25 curated products', () => {
    const paths = additionalParts.map(({ image, name }) => {
      expect(image).toMatch(/^\/images\/products\/catalog\/mmr-af-\d+\.svg$/);
      const file = resolve(process.cwd(), 'public', image.slice(1));
      expect(existsSync(file), `${name} image should be included in the storefront`).toBe(true);
      expect(readFileSync(file, 'utf8')).toContain(name);
      return image;
    });
    expect(new Set(paths).size).toBe(25);
  });
});
