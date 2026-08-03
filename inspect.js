const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  const urls = ['https://shop-look.vercel.app/', 'https://shop-look.vercel.app/account', 'https://shop-look.vercel.app/cart'];
  for (const url of urls) {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    console.log('\n=== URL:', url, '===');
    console.log('title:', await page.title());
    console.log('url:', page.url());
    const bodyText = (await page.textContent('body')).replace(/\s+/g, ' ').trim();
    console.log(bodyText.slice(0, 3000));
    const inputs = await page.locator('input').evaluateAll((els) =>
      els.map((e) => ({ type: e.type, name: e.name, id: e.id, placeholder: e.placeholder, value: e.value }))
    );
    console.log('inputs:', JSON.stringify(inputs, null, 2));
    const buttons = await page.locator('button,a').evaluateAll((els) =>
      els
        .map((e) => ({ text: e.innerText.trim(), href: e.href, role: e.getAttribute('role') }))
        .filter((x) => x.text || x.href)
        .slice(0, 80)
    );
    console.log('buttons/links:', JSON.stringify(buttons, null, 2));
  }

  await browser.close();
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
