const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {chromium} = require(process.env.PLAYWRIGHT_PATH || 'playwright');
const root = path.resolve(__dirname,'..');
const slug = 'carmel-samsung-dve45t3200w-dryer-heating-element-idler-pulley-replacement';
const canonical = 'https://alex-repair.com/repair-cases/'+slug+'.html';
const target = process.argv[2] || pathToFileURL(path.join(root,'repair-cases',slug+'.html')).href;

(async () => {
 const browser = await chromium.launch({channel:'msedge',headless:true});
 try {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror',error=>errors.push(error.message));
  fs.mkdirSync(path.join(root,'previews'),{recursive:true});
  for (const width of [1440,768,390,320]) {
   await page.setViewportSize({width,height:1000});
   const response = await page.goto(target,{waitUntil:'load'});
   if (process.argv[2]) assert.equal(response.status(),200);
   await page.evaluate(()=>document.fonts.ready);
   assert.equal(await page.locator('h1').count(),1);
   assert.match(await page.locator('h1').textContent(),/Samsung Dryer Not Heating Properly in Carmel/);
   assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),canonical);
   assert.match(await page.locator('meta[name=description]').getAttribute('content'),/heating element and idler pulley/);
   assert.match(await page.locator('meta[property="og:image"]').getAttribute('content'),/dryer-open\.webp$/);
   assert.doesNotMatch(await page.content(),/DC47-00019A|DC93-00634A|DC96-00887A|B685BCN909704H/i);
   const schema = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
   assert.equal(schema['@graph'][0].datePublished,'2026-12-16');
   assert.equal(schema['@graph'][0].image.length,9);
   assert.equal(await page.locator('.case-body img').count(),7);
   assert.match(await page.locator('.case-body strong').first().textContent(),/DVE45T3200W\/A3/);
   const overview = page.locator('.case-summary');
   assert.match(await overview.innerText(),/DVE45T3200W\/A3/);
   assert.equal(await overview.locator('.repair-diagram-slide').count(),2);
   assert.deepEqual(await page.locator('.case-body img,.case-summary-visual img').evaluateAll(async images=>{
    images.forEach(img=>{img.loading='eager';});
    await Promise.all(images.map(img=>img.decode()));
    return images.filter(img=>!img.alt || img.naturalWidth!==Number(img.getAttribute('width')) ||
      img.naturalHeight!==Number(img.getAttribute('height'))).map(img=>img.src);
   }),[]);
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   const next = overview.getByRole('button',{name:'Next diagram'});
   const count = overview.locator('[data-diagram-count]');
   assert.equal(await count.textContent(),'1 / 2');
   await next.click();
   assert.equal(await count.textContent(),'2 / 2');
   for (const link of [overview.getByRole('link',{name:'Enlarge diagram 2 of 2'}),page.locator('.case-body .gallery-item').first()]) {
    await link.click();
    await page.locator('.native-lightbox.is-open').waitFor();
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('.native-lightbox.is-open').count(),0);
   }
   for (const [name,selector] of [['overview','.case-summary'],['label','.lg-fan-row'],['photos','.repair-story-section:has(.lg-fan-pair)']]) {
    await page.locator(selector).first().screenshot({path:path.join(root,'previews','samsung-carmel-'+name+'-'+width+'.png')});
   }
   console.log('PASS '+width+'px: model, metadata, two diagrams, photo gallery and no overflow');
  }
  assert.deepEqual(errors,[]);
  if (!process.argv[2]) {
   for (const name of ['blog.html','recent-work.html','sitemap.xml','sitemap-images.xml']) {
    assert(fs.readFileSync(path.join(root,name),'utf8').includes(slug),name);
   }
  }
 } finally { await browser.close(); }
})().catch(error=>{console.error(error);process.exitCode=1;});
