const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {chromium} = require(process.env.PLAYWRIGHT_PATH || 'playwright');
const root = path.resolve(__dirname,'..');
const slug = 'noblesville-maytag-mvw6200kw0-washer-stops-mid-cycle';
const canonical = 'https://alex-repair.com/repair-cases/'+slug+'.html';
const target = process.argv[2] || pathToFileURL(path.join(root,'repair-cases',slug+'.html')).href;

(async () => {
 const browser=await chromium.launch({channel:'msedge',headless:true});
 try {
  const page=await browser.newPage();
  const errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  fs.mkdirSync(path.join(root,'previews'),{recursive:true});
  for(const width of [1440,768,390,320]){
   await page.setViewportSize({width,height:1000});
   const response=await page.goto(target,{waitUntil:'load'});
   if(process.argv[2])assert.equal(response.status(),200);
   await page.evaluate(()=>document.fonts.ready);
   assert.equal(await page.locator('h1').count(),1);
   assert.match(await page.locator('h1').textContent(),/Maytag Washer Stops Mid-Cycle in Noblesville/);
   assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),canonical);
   assert.match(await page.locator('meta[name=description]').getAttribute('content'),/control board replacement and initialization/);
   const schema=JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
   assert.equal(schema['@graph'][0].datePublished,'2026-12-16');
   assert.equal(schema['@graph'][0].image.length,12);
   const body=page.locator('.case-body');
   assert.equal(await body.locator('img').count(),11);
   assert.match(await body.locator('strong').first().textContent(),/MVW6200KW0/);
   assert.doesNotMatch(await page.content(),/CX3500341|W10677723|W11239857|W11255823/i);
   assert.match(await page.locator('.case-summary-copy').innerText(),/Noblesville.*MVW6200KW0/s);
   const images=page.locator('.case-body img,.case-summary-visual img');
   assert.deepEqual(await images.evaluateAll(async photos=>{
    photos.forEach(img=>{img.loading='eager';});
    await Promise.all(photos.map(img=>img.decode()));
    return photos.filter(img=>!img.alt || img.naturalWidth!==Number(img.getAttribute('width')) ||
      img.naturalHeight!==Number(img.getAttribute('height'))).map(img=>img.src);
   }),[]);
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   for(const link of [page.getByRole('link',{name:'Enlarge Maytag control board diagram'}),body.locator('.gallery-item').first()]){
    await link.click();
    await page.locator('.native-lightbox.is-open').waitFor();
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('.native-lightbox.is-open').count(),0);
   }
   for(const [name,selector] of [['overview','.case-summary'],['label','.lg-fan-row'],['photos','.repair-story-section:has(.lg-fan-pair)']]){
    await page.locator(selector).first().screenshot({path:path.join(root,'previews','maytag-noblesville-'+name+'-'+width+'.png')});
   }
   console.log('PASS '+width+'px: model, metadata, diagram, photos and no horizontal overflow');
  }
  assert.deepEqual(errors,[]);
  if(!process.argv[2]){
   for(const name of ['blog.html','recent-work.html','sitemap.xml','sitemap-images.xml']){
    const content=fs.readFileSync(path.join(root,name),'utf8');
    assert(content.includes(slug),name);
    assert(content.includes('fishers-samsung-wa45h7000aw-suspension-rods-replacement'),name+' prior article');
   }
  }
 } finally {await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
