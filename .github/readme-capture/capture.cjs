const { runCapture } = require('./common.cjs');

runCapture(async ({ page, browser, snap, pause, goto }) => {
  const url = 'https://alirezakalaiee-dev.vercel.app/';
  await goto(url);
  await page.getByText('Alireza Kalaiee', { exact: true }).first().waitFor();
  await pause(4500);
  await snap('desktop');
  const experience = page.getByRole('heading', { name: /experience/i }).first();
  await experience.evaluate(element => element.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  await pause(4200);
  await snap('experience');
  const education = page.getByRole('heading', { name: /education/i }).first();
  await education.evaluate(element => element.scrollIntoView({ behavior: 'smooth', block: 'center' }));
  await pause(4200);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'smooth' }));
  await pause(3000);
  const mobile = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, deviceScaleFactor: 2, hasTouch: true });
  try {
    const phone = await mobile.newPage();
    await goto(url, phone);
    await phone.getByText('Alireza Kalaiee', { exact: true }).first().waitFor();
    await pause();
    await snap('mobile', phone);
  } finally {
    await mobile.close();
  }
}, { viewport: { width: 1360, height: 860 } });
