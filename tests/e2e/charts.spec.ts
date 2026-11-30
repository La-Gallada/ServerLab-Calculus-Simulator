/** M11.1: comprobaciones en píxeles de la tangente, la minigráfica y los marcadores. */
import { expect, test, type Page } from '@playwright/test';
import { evidenceDirectory } from './evidence';

const evidence = `${evidenceDirectory('M11.1')}/ui`;

function watch(page: Page) {
  const problems: string[] = [];
  page.on('console', (m) => {
    if (m.type() === 'error' || m.type() === 'warning') problems.push(m.text());
  });
  page.on('pageerror', (error) => problems.push(error.message));
  page.on('requestfailed', (request) => problems.push(request.url()));
  return problems;
}

/** Separación vertical, en píxeles, entre la curva y la tangente en sus extremos. */
const separation = (page: Page) =>
  page.locator('.derivative-chart').evaluate((chart) => {
    const paths = [...chart.querySelectorAll<SVGPathElement>('path.recharts-line-curve')];
    const curve = paths.find((p) => !p.getAttribute('stroke-dasharray'));
    const tangent = paths.find((p) => p.getAttribute('stroke') === '#f59e0b');
    if (!curve || !tangent) return { pixels: 0, width: 0 };
    const grid = chart.querySelector<SVGGraphicsElement>('.recharts-cartesian-grid')!;
    const ends = (path: SVGPathElement) => [
      path.getPointAtLength(0),
      path.getPointAtLength(path.getTotalLength()),
    ];
    const [a, b] = ends(curve);
    const [c, d] = ends(tangent);
    return {
      pixels: Math.max(Math.abs(a.y - c.y), Math.abs(b.y - d.y)),
      width: (b.x - a.x) / grid.getBBox().width,
    };
  });

for (const [device, viewport] of [
  ['escritorio', { width: 1440, height: 900 }],
  ['movil', { width: 390, height: 844 }],
] as const) {
  test(`la tangente se distingue en ${device}`, async ({ page }) => {
    const problems = watch(page);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize(viewport);
    await page.goto('/#/derivadas');
    const slider = page.getByRole('slider', { name: 'Usuarios del punto de análisis' });
    for (const n of ['500', '0', '900', '999']) {
      await slider.fill(n);
      // Al menos 8 px en un extremo y la curva a lo ancho de toda la gráfica.
      await expect.poll(async () => (await separation(page)).pixels).toBeGreaterThan(8);
      expect((await separation(page)).width).toBeGreaterThan(0.85);
      await expect(page.locator('.derivative-chart .tangent-point')).toHaveCount(1);
      await page
        .locator('.derivative-chart-card')
        .screenshot({ path: `${evidence}/tangente-n${n}-${device}.png` });
    }
    await slider.fill('500');
    await expect(page.locator('.derivative-chart-card .chart-note')).toContainText(
      'y = 500 + 1,6(n − 500)',
    );
    await expect(page.locator('html')).toHaveJSProperty('scrollWidth', viewport.width);
    expect(problems).toEqual([]);
  });

  test(`la minigráfica y los marcadores son legibles en ${device}`, async ({ page }) => {
    const problems = watch(page);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize(viewport);
    await page.goto('/#/');
    const mini = page.locator('.chart-card').filter({ hasText: 'Tasa de cambio' });
    await expect(mini).toContainText('escala logarítmica');
    for (const tick of ['1', '100', /^10\s000$/])
      await expect(
        mini.locator('.recharts-yAxis-tick-labels text').filter({ hasText: tick }).first(),
      ).toBeVisible();
    // La curva ocupa una parte apreciable de la altura, no una línea pegada al eje.
    await expect
      .poll(() =>
        mini.locator('path.recharts-area-curve').evaluate((path: SVGPathElement) => {
          const surface = path.ownerSVGElement!.getBoundingClientRect();
          const middle = path.getPointAtLength(path.getTotalLength() * 0.5);
          return (surface.height - middle.y) / surface.height;
        }),
      )
      .toBeGreaterThan(0.2);
    // Ningún rótulo del eje vertical queda recortado.
    await expect
      .poll(() =>
        mini.locator('.recharts-surface').evaluate((surface) => {
          const frame = surface.getBoundingClientRect();
          return [...surface.querySelectorAll('text')].filter(
            (text) => text.getBoundingClientRect().left < frame.left - 0.5,
          ).length;
        }),
      )
      .toBe(0);
    await mini.screenshot({ path: `${evidence}/minigrafica-${device}.png` });

    await page.goto('/#/optimizacion');
    const region = page.locator('[data-figure-id="optimization-response-region"]');
    await expect(region.locator('.opt-point--intersection')).toHaveCount(1);
    await expect(region.locator('.opt-point--maximum')).toHaveCount(1);
    await expect(region.locator('.opt-point--next, .opt-point--current')).toHaveCount(0);
    await expect(region).toContainText('En n = 500 coinciden');
    await region.screenshot({ path: `${evidence}/region-500-${device}.png` });
    expect(problems).toEqual([]);
  });
}

test('el centro de exportaciones rotula la vista real', async ({ page }) => {
  await page.goto('/#/exportaciones');
  const options = page.getByRole('combobox', { name: 'Escala gráfica' }).locator('option');
  await expect(options.first()).toHaveText('Carga habitual (0 a 800)');
});
