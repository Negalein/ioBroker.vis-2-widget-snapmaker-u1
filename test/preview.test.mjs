import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { JSDOM } from 'jsdom';

test('manifest supplies a real, local SVG preview usable by the VIS 2 palette', async () => {
    const manifest = JSON.parse(await readFile(new URL('../admin/webcomponents/spools.json', import.meta.url), 'utf8'));
    assert.match(manifest.icon, /^[\w.-]+\.svg$/);
    const svg = await readFile(new URL(`../admin/webcomponents/${manifest.icon}`, import.meta.url), 'utf8');
    const doc = new JSDOM(svg, { contentType: 'image/svg+xml' }).window.document;
    assert.equal(doc.documentElement.tagName, 'svg');
    assert.equal(doc.querySelectorAll('ellipse').length, 8);
});

