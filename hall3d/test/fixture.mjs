// The outgoing page saves its live wallet when it becomes hidden. Install the
// test museum on the incoming page, before the game reads its save.
export async function seedOnReload(page) {
  await page.addInitScript(() => {
    const seed = sessionStorage.getItem('museum-fixture');
    if (seed) {
      localStorage.setItem('paintmix.v1', seed);
      sessionStorage.removeItem('museum-fixture');
    }
  });
}
