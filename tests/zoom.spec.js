import { test, expect } from '@playwright/test';
import { person, createRoom, joinFromHome, joinFromLink, playingVideos, expectClean } from './helpers.js';

// Camera zoom: a chip above the bar, dragged sideways, zooming the camera itself (where the
// camera can zoom; the test camera can't, so a zoomable camera is simulated).

const zoomableCamera = () => {
  window.__zooms = [];
  const caps = MediaStreamTrack.prototype.getCapabilities;
  MediaStreamTrack.prototype.getCapabilities = function () {
    const c = caps ? caps.call(this) : {};
    return this.kind === 'video' ? { ...c, zoom: { min: 1, max: 10, step: 0.1 } } : c;
  };
  const apply = MediaStreamTrack.prototype.applyConstraints;
  MediaStreamTrack.prototype.applyConstraints = function (c) {
    const z = c && c.advanced && c.advanced[0] && c.advanced[0].zoom;
    if (z != null) { window.__zooms.push(z); return Promise.resolve(); }
    return apply.call(this, c);
  };
};

test('dragging the zoom chip zooms the camera, stays in range, and a tap goes back to 1×', async ({ browser }) => {
  const a = await person(browser), b = await person(browser);
  await a.page.addInitScript(zoomableCamera);
  const link = await createRoom(a.page, 'alpha');
  await joinFromHome(a.page, 'alpha', 'Peer C');
  await joinFromLink(b.page, link, 'Peer B');
  await playingVideos(a.page).toBe(1);

  const chip = a.page.locator('#zoomBtn');
  await expect(chip).toBeVisible();
  await expect(chip).toHaveText('1×');
  await expect(chip).toHaveAttribute('role', 'slider');
  await expect(b.page.locator('#zoomBtn')).toBeHidden();          // a camera that can't zoom: no chip

  // Press and drag left: the ruler opens and the camera zooms in.
  const box = await chip.boundingBox();
  const x = box.x + box.width / 2, y = box.y + box.height / 2;
  await a.page.mouse.move(x, y);
  await a.page.mouse.down();
  await a.page.mouse.move(x - 60, y, { steps: 8 });
  await expect(a.page.locator('#zoomCtl')).toHaveClass(/open/);
  await a.page.mouse.up();
  await expect.poll(() => a.page.evaluate(() => window.__zooms.at(-1) || 0)).toBeGreaterThan(1.4);
  await expect(chip).not.toHaveText('1×');
  await expect(a.page.locator('#zoomCtl')).not.toHaveClass(/open/, { timeout: 3000 });   // closes again

  // Way too far: stops at the camera's maximum.
  await a.page.mouse.move(x, y);
  await a.page.mouse.down();
  await a.page.mouse.move(x - 2000, y, { steps: 10 });
  await a.page.mouse.up();
  await expect.poll(() => a.page.evaluate(() => window.__zooms.at(-1))).toBe(10);
  await expect(chip).toHaveText('10×');
  expect(await a.page.evaluate(() => Math.max(...window.__zooms))).toBeLessThanOrEqual(10);

  // A tap goes back to 1×.
  await chip.click();
  await expect.poll(() => a.page.evaluate(() => window.__zooms.at(-1))).toBe(1);
  await expect(chip).toHaveText('1×');

  // Keyboard: arrows step it, and it says its value.
  await chip.focus();
  for (let i = 0; i < 3; i++) await a.page.keyboard.press('ArrowRight');   // 1.2×, 1.5×, 2×
  await expect(chip).toHaveText('2×');
  await expect(chip).toHaveAttribute('aria-valuetext', '2×');

  // Leaving the call hides it.
  await a.page.click('#cLeave');
  await expect(a.page.locator('#zoomCtl')).toBeHidden();
  expectClean(a, b);
  await a.context.close(); await b.context.close();
});
