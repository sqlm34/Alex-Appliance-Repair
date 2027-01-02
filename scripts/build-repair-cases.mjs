import { lgDlg7051vBurntLintStory, lgDlg7051vBurntLintArticle } from './lg-dlg7051v-burnt-lint-story.mjs';
import { samsungNoHeatFuseStory, samsungNoHeatFuseArticle } from './samsung-dv42h5200ef-no-heat-carmel-story.mjs';
import { maytagWontStartStory, maytagWontStartArticle } from './maytag-mdb4949skz0-wont-start-fishers-story.mjs';
import { whirlpoolShiftActuatorStory, whirlpoolShiftActuatorArticle } from './whirlpool-shift-actuator-fishers-story.mjs';
import { electroluxBlowerWheelStory, electroluxBlowerWheelArticle } from './electrolux-efme627-blower-wheel-fishers-story.mjs';
import { lgFilterHousingStory, lgFilterHousingArticle } from './lg-lf29s8330s-filter-housing-fishers-story.mjs';
import { lgLre3194stWiringStory, lgLre3194stWiringArticle } from './lg-lre3194st-oven-wiring-fishers-story.mjs';
import { lgWt8400cbDrainStory, lgWt8400cbDrainArticle } from './lg-wt8400cb-drain-pump-fishers-story.mjs';
import { lgDlg2241wIgniterStory, lgDlg2241wIgniterArticle } from './lg-dlg2241w-igniter-mccordsville-story.mjs';
import { geSprayArmStory, geSprayArmArticle } from './ge-pdt715syn2fs-spray-arm-carmel-story.mjs';
import { whirlpoolFreezerDefrostStory, whirlpoolFreezerDefrostArticle } from './whirlpool-wsz57l18dm00-defrost-carmel-story.mjs';
import { lgDle4970wRollersStory, lgDle4970wRollersArticle } from './lg-dle4970w-drum-rollers-mccordsville-story.mjs';
import { maytagMidCycleStory, maytagMidCycleArticle } from './maytag-mvw6200kw0-noblesville-story.mjs';
import { samsungCarmelHeatPulleyStory, samsungCarmelHeatPulleyArticle } from './samsung-dve45t3200w-carmel-story.mjs';
import { lgMcFanStory, lgMcFanArticle } from './lg-lfxs26973s-fan-mccordsville-story.mjs';
import { electroluxE64Story, electroluxE64Article } from './electrolux-e64-carmel-story.mjs';
import { estateDoorStory, estateDoorArticle } from './estate-door-switch-mccordsville-story.mjs';
import { maytagLaundryFishersStory, maytagLaundryFishersArticle } from './maytag-laundry-fishers-story.mjs';
import { samsungMcDrainStory, samsungMcDrainArticle } from './samsung-wf448aap-mccordsville-story.mjs';
import { whirlpoolNoblesvilleStory, whirlpoolNoblesvilleArticle } from './whirlpool-wed75hefw0-noblesville-story.mjs';
import { kitchenAidFloatStory, kitchenAidFloatArticle } from './kitchenaid-float-gasket-mccordsville-story.mjs';
import { kitchenAidCarmelOvenStory, kitchenAidCarmelOvenArticle } from './kitchenaid-kfgd500ess01-igniters-carmel-story.mjs';
import { whirlpoolFishersIceStory, whirlpoolFishersIceArticle } from './whirlpool-wrs325sdhz01-ice-maker-fishers-story.mjs';
import { lg3400Story, lg3400Article } from './lg-wm3400cw-gasket-carmel-story.mjs';
import { boschPumpStory, boschPumpArticle } from './bosch-circulation-pump-westfield-story.mjs';
import { samsungFishersBeltStory, samsungFishersBeltArticle } from './samsung-dve45b6300p-belt-fishers-story.mjs';
import { lgDrumStory, lgDrumArticle } from './lg-dlex4000w-drum-carmel-story.mjs';
import { lgMaintenanceStory, lgMaintenanceArticle } from './lg-dryer-cleaning-carmel-story.mjs';
import { geProfileStory, geProfileArticle } from './ge-profile-westfield-story.mjs';
import { ovenStory, ovenArticle } from './frigidaire-wall-oven-fishers-story.mjs';
import { geIceStory, geIceArticle } from './ge-icemaker-mccordsville-story.mjs';
import { cafeNoiseStory, cafeNoiseArticle } from './cafe-freezer-noise-carmel-story.mjs';
import { whirlpoolMcStory, whirlpoolMcArticle } from './whirlpool-wed6200-mccordsville-story.mjs';
import { samsungMcStory, samsungMcArticle } from './samsung-dryer-mccordsville-story.mjs';
import fs from 'node:fs';
import {articleDividers} from './apply-article-dividers.mjs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { notes } from './repair-case-notes.mjs';
import { fishersSlug, fishersArticle } from './fishers-ge-story.mjs';
import { lgDryerSlug, lgDryerArticle } from './lg-dryer-story.mjs';
import { cafeSlug, cafeArticle } from './cafe-drain-story.mjs';
import { washerStory, washerArticle } from './lg-washer-pump-story.mjs';
import { samsungStory, samsungArticle } from './samsung-dryer-story.mjs';
import { fridgeStory, fridgeArticle } from './samsung-fridge-story.mjs';
import { drawerStory, drawerArticle } from './kenmore-drawer-story.mjs';
import { geDryerStory, geDryerArticle } from './ge-dryer-indianapolis-story.mjs';
import { carmelFridgeStory, carmelFridgeArticle } from './samsung-noisy-fan-carmel-story.mjs';
import { lgSwitchStory, lgSwitchArticle } from './lg-switch-mccordsville-story.mjs';
import { lgFanStory, lgFanArticle } from './lg-fan-noblesville-story.mjs';
import { whirlpoolWaterStory, whirlpoolWaterArticle } from './whirlpool-water-westfield-story.mjs';
import { lgNoiseStory, lgNoiseArticle } from './lg-dryer-noblesville-story.mjs';
import { whirlpoolDryerStory, whirlpoolDryerArticle } from './whirlpool-dryer-westfield-story.mjs';
import { maytagDryerStory, maytagDryerArticle } from './maytag-dryer-mccordsville-story.mjs';
import { lgDrainStory, lgDrainArticle } from './lg-wm4270hva-carmel-story.mjs';
import { noblesvilleWasherStory, noblesvilleWasherArticle } from './lg-wm9000hva-noblesville-story.mjs';
import { fishersDryerStory, fishersDryerArticle } from './samsung-dv400-fishers-story.mjs';
import { fishersWasherStory, fishersWasherArticle } from './whirlpool-wtw5057-fishers-story.mjs';
import { samsungHeatStory, samsungHeatArticle } from './samsung-dve50-fishers-story.mjs';
import { kenmoreGasketStory, kenmoreGasketArticle } from './kenmore-gasket-westfield-story.mjs';
import { lgIceStory, lgIceArticle } from './lg-ice-light-mccordsville-story.mjs';
import { whirlpoolNoStartStory, whirlpoolNoStartArticle } from './whirlpool-no-start-carmel-story.mjs';
import { maytagHeatStory, maytagHeatArticle } from './maytag-no-heat-fishers-story.mjs';
import { geBoardStory, geBoardArticle } from './ge-board-carmel-story.mjs';
import { lgBeltStory, lgBeltArticle } from './lg-dle5977s-mccordsville-story.mjs';
import { samsungCarmelStory, samsungCarmelArticle } from './samsung-dve50-carmel-story.mjs';
import { maytagNoblesvilleStory, maytagNoblesvilleArticle } from './maytag-med5430-noblesville-story.mjs';
import { maytagCarmelStory, maytagCarmelArticle } from './maytag-medb835-carmel-story.mjs';
import { geSuspensionStory, geSuspensionArticle } from './ge-suspension-fishers-story.mjs';
import { lgGasketStory, lgGasketArticle } from './lg-wm4000hwa-gasket-carmel-story.mjs';
import { kitchenAidWashStory, kitchenAidWashArticle } from './kitchenaid-kdtm404-noblesville-story.mjs';
import { lgActuatorStory, lgActuatorArticle } from './lg-wt7400cv-carmel-story.mjs';
import { story as lgRangeStory, paragraphs as lgRangeParagraphs, lgRangeArticle } from './lg-range-story.mjs';
import { rebuildSitemaps } from './rebuild-sitemaps.mjs';
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const BASE='https://alex-repair.com/';
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const url=c=>BASE+'repair-cases/'+c.slug+'.html';
const cityName=c=>c.city==='mccordsville'?'McCordsville':c.city.charAt(0).toUpperCase()+c.city.slice(1);
const city=c=>c.areaLabel?c.areaLabel:c.city==='service-area'?'Central Indiana service area':cityName(c)+', Indiana';
const title=c=>c.headline||c.title+(c.city==='service-area'?'':' in '+cityName(c));
const cardTitle=c=>c.cardTitle||title(c);
const image=(p,lazy=true)=>`<img src="/${esc(p.src)}" width="${p.width}" height="${p.height}" alt="${esc(p.caption)}" ${lazy?'loading="lazy"':'fetchpriority="high"'} decoding="async">`;
const overviewImages=c=>c.overviewImages||(c.overviewImage?[c.overviewImage]:[]);
const date=s=>new Date(s+'T12:00:00Z').toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric',timeZone:'UTC'});
function card(c,anchor=false){return `<article ${anchor?`id="${c.slug}" data-work-card data-city="${c.city}" data-appliance="${c.appliance}"${c.applianceTypes?` data-appliance-types="${esc(c.applianceTypes.join(' '))}"`:''}`:''} class="case-card"><a class="case-card-image" href="${url(c)}">${image(c.photos[0])}</a><div class="case-card-copy"><p class="local-eyebrow">${esc(city(c))} · ${esc(c.applianceLabel||c.appliance)}</p><h3><a href="${url(c)}">${esc(cardTitle(c))}</a></h3><p>${esc(c.summary)}</p><p class="case-date">Published <time datetime="${c.published}">${date(c.published)}</time></p><a class="case-read" href="${url(c)}">Read repair story <span aria-hidden="true">→</span></a></div></article>`;}
function styleLink(html){if(!html.includes('/css/repair-cases.css'))html=html.replace('</head>','<link rel="stylesheet" href="/css/repair-cases.css?v=20260926-heading-style">\n</head>');return html.replace(/(css\/repair-cases\.css)\?v=[^"']+/g,'$1?v=20260926-heading-style');}
function metadata(html,{name,description,page,imageUrl,type='website',schema}){
 html=html.replace(/\s*<script\b[^>]*type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>\s*/gi,'\n');
 html=html.replace(/<title>[\s\S]*?<\/title>/,`<title>${esc(name)}</title>`).replace(/(<link\b[^>]*rel="canonical"[^>]*href=")[^"]+/,`$1${page}`);
 const values={'description':description,'og:title':name,'twitter:title':name,'og:description':description,'twitter:description':description,'og:url':page,'twitter:url':page,'og:image':imageUrl,'twitter:image':imageUrl,'og:type':type};
 html=html.replace(/<meta\b[^>]*>/g,tag=>{const key=tag.match(/(?:name|property)="([^"]+)"/)?.[1];return Object.hasOwn(values,key)?tag.replace(/content="[^"]*"/,`content="${esc(values[key])}"`):tag;});
 return html.replace('</head>',`<script type="application/ld+json">${JSON.stringify(schema).replaceAll('<','\\u003c')}</script>\n</head>`);
}
function rootAssets(html){return html.replace(/\b(href|src)="([^"#]+)"/g,(all,attr,value)=>/^(?:[a-z]+:|\/)/i.test(value)?all:`${attr}="/${value.replace(/^(?:\.\.\/)+/,'')}"`);}
const cta='<section class="local-cta"><div class="local-shell"><h2>Need help with your appliance?</h2><p>Tell us the appliance, symptom and service address. We explain the diagnosis and estimate before approved repair work.</p><div class="local-actions"><a class="local-button" href="https://aleksappliancerepair.com/booking">Book service online</a><a class="local-button local-button--secondary" href="tel:+14632488429">Call (463) 248-8429</a></div></div></section>';
// FAQPage data taken from the visible questions (h3 + answer) of the article's "Questions About" section.
function faqPage(pageUrl,articleHtml){
 const text=html=>html.replace(/<[^>]+>/g,'').replaceAll('&quot;','"').replaceAll('&#39;',"'").replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&amp;','&').trim();
 const section=articleHtml.match(/<h2>Questions About[\s\S]*?<\/section>/)?.[0];
 const items=[...(section||'').matchAll(/<h3>([\s\S]*?)<\/h3>\s*<p>([\s\S]*?)<\/p>/g)];
 if(!items.length)throw Error('No visible FAQ found: '+pageUrl);
 return {'@type':'FAQPage','@id':pageUrl+'#faq',mainEntity:items.map(([,q,a])=>({'@type':'Question',name:text(q),acceptedAnswer:{'@type':'Answer',text:text(a)}}))};
}
export function buildRepairCases(onlySlug){
 const storedCases=JSON.parse(fs.readFileSync(path.join(ROOT,'scripts/repair-cases.json'),'utf8'));
 const cases=[lgDlg7051vBurntLintStory,samsungNoHeatFuseStory,whirlpoolShiftActuatorStory,maytagWontStartStory,electroluxBlowerWheelStory,lgFilterHousingStory,geSprayArmStory,whirlpoolFreezerDefrostStory,lgDlg2241wIgniterStory,lgLre3194stWiringStory,lgWt8400cbDrainStory,lgDle4970wRollersStory,maytagMidCycleStory,samsungCarmelHeatPulleyStory,lgMcFanStory,electroluxE64Story,maytagLaundryFishersStory,estateDoorStory,samsungMcDrainStory,whirlpoolNoblesvilleStory,kitchenAidFloatStory,kitchenAidCarmelOvenStory,whirlpoolFishersIceStory,lg3400Story,boschPumpStory,samsungFishersBeltStory,lgDrumStory,lgMaintenanceStory,geProfileStory,ovenStory,geIceStory,cafeNoiseStory,whirlpoolMcStory,samsungMcStory,lgGasketStory,kitchenAidWashStory,lgActuatorStory,geSuspensionStory,maytagCarmelStory,maytagNoblesvilleStory,lgBeltStory,samsungCarmelStory,geBoardStory,maytagHeatStory,whirlpoolNoStartStory,lgIceStory,kenmoreGasketStory,samsungHeatStory,fishersWasherStory,fishersDryerStory,noblesvilleWasherStory,lgDrainStory,maytagDryerStory,whirlpoolDryerStory,lgNoiseStory,whirlpoolWaterStory,lgFanStory,lgSwitchStory,carmelFridgeStory,geDryerStory,drawerStory,fridgeStory,samsungStory,washerStory,lgRangeStory,...storedCases];
 if(onlySlug&&!cases.some(c=>c.slug===onlySlug))throw Error('Unknown repair case: '+onlySlug);
 cases.sort((a,b)=>b.published.localeCompare(a.published));
 const editorialStories=new Map([[washerStory.slug,washerArticle],[fishersSlug,fishersArticle],[lgDryerSlug,lgDryerArticle],[lgRangeStory.slug,lgRangeArticle],[cafeSlug,cafeArticle]]);
 notes[lgRangeStory.slug]=lgRangeParagraphs;
 editorialStories.set(samsungStory.slug,samsungArticle);
 editorialStories.set(fridgeStory.slug,fridgeArticle);
 editorialStories.set(drawerStory.slug,drawerArticle);
 editorialStories.set(geDryerStory.slug,geDryerArticle);
 editorialStories.set(carmelFridgeStory.slug,carmelFridgeArticle);
 editorialStories.set(lgSwitchStory.slug,lgSwitchArticle);
 editorialStories.set(lgFanStory.slug,lgFanArticle);
 editorialStories.set(whirlpoolWaterStory.slug,whirlpoolWaterArticle);
 editorialStories.set(lgNoiseStory.slug,lgNoiseArticle);
 editorialStories.set(whirlpoolDryerStory.slug,whirlpoolDryerArticle);
 editorialStories.set(maytagDryerStory.slug,maytagDryerArticle);
 editorialStories.set(lgDrainStory.slug,lgDrainArticle);
 editorialStories.set(noblesvilleWasherStory.slug,noblesvilleWasherArticle);
 editorialStories.set(fishersDryerStory.slug,fishersDryerArticle);
 editorialStories.set(fishersWasherStory.slug,fishersWasherArticle);
 editorialStories.set(samsungHeatStory.slug,samsungHeatArticle);
 editorialStories.set(kenmoreGasketStory.slug,kenmoreGasketArticle);
 editorialStories.set(lgIceStory.slug,lgIceArticle);
 editorialStories.set(whirlpoolNoStartStory.slug,whirlpoolNoStartArticle);
 editorialStories.set(maytagHeatStory.slug,maytagHeatArticle);
 editorialStories.set(geBoardStory.slug,geBoardArticle);
 editorialStories.set(lgBeltStory.slug,lgBeltArticle);
 editorialStories.set(samsungCarmelStory.slug,samsungCarmelArticle);
 editorialStories.set(maytagNoblesvilleStory.slug,maytagNoblesvilleArticle);
 editorialStories.set(maytagCarmelStory.slug,maytagCarmelArticle);
 editorialStories.set(geSuspensionStory.slug,geSuspensionArticle);
 editorialStories.set(lgActuatorStory.slug,lgActuatorArticle);
 editorialStories.set(kitchenAidWashStory.slug,kitchenAidWashArticle);
 editorialStories.set(lgGasketStory.slug,lgGasketArticle);
 editorialStories.set(samsungMcStory.slug,samsungMcArticle);
 editorialStories.set(whirlpoolMcStory.slug,whirlpoolMcArticle);
 editorialStories.set(cafeNoiseStory.slug,cafeNoiseArticle);
 editorialStories.set(geIceStory.slug,geIceArticle);
 editorialStories.set(ovenStory.slug,ovenArticle);
 editorialStories.set(geProfileStory.slug,geProfileArticle);
 editorialStories.set(kitchenAidCarmelOvenStory.slug,kitchenAidCarmelOvenArticle);
 editorialStories.set(whirlpoolFishersIceStory.slug,whirlpoolFishersIceArticle);
 editorialStories.set(lg3400Story.slug,lg3400Article);
 editorialStories.set(kitchenAidFloatStory.slug,kitchenAidFloatArticle);
 editorialStories.set(samsungMcDrainStory.slug,samsungMcDrainArticle);
 editorialStories.set(lgLre3194stWiringStory.slug,lgLre3194stWiringArticle);
 editorialStories.set(lgWt8400cbDrainStory.slug,lgWt8400cbDrainArticle);
 editorialStories.set(lgDlg2241wIgniterStory.slug,lgDlg2241wIgniterArticle);
 editorialStories.set(whirlpoolShiftActuatorStory.slug,whirlpoolShiftActuatorArticle);
 editorialStories.set(electroluxBlowerWheelStory.slug,electroluxBlowerWheelArticle);
 editorialStories.set(lgDlg7051vBurntLintStory.slug,lgDlg7051vBurntLintArticle);
 editorialStories.set(maytagWontStartStory.slug,maytagWontStartArticle);
 editorialStories.set(samsungNoHeatFuseStory.slug,samsungNoHeatFuseArticle);
 editorialStories.set(lgFilterHousingStory.slug,lgFilterHousingArticle);
 editorialStories.set(geSprayArmStory.slug,geSprayArmArticle);
 editorialStories.set(whirlpoolFreezerDefrostStory.slug,whirlpoolFreezerDefrostArticle);
 editorialStories.set(lgDle4970wRollersStory.slug,lgDle4970wRollersArticle);
 editorialStories.set(maytagMidCycleStory.slug,maytagMidCycleArticle);
 editorialStories.set(samsungCarmelHeatPulleyStory.slug,samsungCarmelHeatPulleyArticle);
 editorialStories.set(lgMcFanStory.slug,lgMcFanArticle);
 editorialStories.set(electroluxE64Story.slug,electroluxE64Article);
 editorialStories.set(estateDoorStory.slug,estateDoorArticle);
 editorialStories.set(maytagLaundryFishersStory.slug,maytagLaundryFishersArticle);
 editorialStories.set(whirlpoolNoblesvilleStory.slug,whirlpoolNoblesvilleArticle);
 editorialStories.set(boschPumpStory.slug,boschPumpArticle);
 editorialStories.set(samsungFishersBeltStory.slug,samsungFishersBeltArticle);
 editorialStories.set(lgDrumStory.slug,lgDrumArticle);
 editorialStories.set(lgMaintenanceStory.slug,lgMaintenanceArticle);
 const seen=new Set();
 for(const c of cases){
  if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(c.slug)||seen.has(c.slug))throw Error('Invalid/duplicate case slug');seen.add(c.slug);
  if((!notes[c.slug]&&!editorialStories.has(c.slug))||!c.photos.length)throw Error('Missing editorial content: '+c.slug);
  for(const d of [c.published,c.modified])if(!/^\d{4}-\d{2}-\d{2}$/.test(d))throw Error('Invalid date');
  for(const p of [...c.photos,...overviewImages(c)])if(!p.src.startsWith('images/')||p.src.includes('..')||!fs.existsSync(path.join(ROOT,p.src)))throw Error('Missing or unsafe photo');
 }
 let archive=fs.readFileSync(path.join(ROOT,'recent-work.html'),'utf8');
 // Capture the site's actual shared shell, never a replacement design.
 const shell=rootAssets(archive).replace(/<script[^>]+src="\/js\/(?:home-page|recent-work)\.js[^>]*><\/script>/g,'');
 fs.mkdirSync(path.join(ROOT,'repair-cases'),{recursive:true});
 for(const c of cases){
  const caseNotes=notes[c.slug]||[];
  if(onlySlug&&c.slug!==onlySlug)continue;
  const service=c.appliance==='range'?'stove':c.appliance;
  const servicePath=service==='diagnosis'?'services.html':c.city==='service-area'?`${service}-repair.html`:`${c.city}/${service}-repair-services.html`;
  const relatedPool=c.slug===lgDryerSlug?cases:c.slug===fishersSlug?cases.filter(x=>x.slug!==lgDryerSlug):[lgRangeStory,...storedCases.filter(x=>x.slug!==fishersSlug&&x.slug!==lgDryerSlug)];
  const pinned=(c.relatedSlugs||[]).map(slug=>{const match=cases.find(x=>x.slug===slug);if(!match)throw Error('Unknown related story: '+slug);return match;});
  const related=pinned.length?pinned:relatedPool.filter(x=>x.slug!==lgNoiseStory.slug&&x.slug!==whirlpoolWaterStory.slug&&x.slug!==lgFanStory.slug&&x.slug!==lgSwitchStory.slug&&x.slug!==carmelFridgeStory.slug&&x.slug!==geDryerStory.slug&&x.slug!==drawerStory.slug&&x.slug!==fridgeStory.slug&&x.slug!==samsungStory.slug&&x.slug!==c.slug&&x.slug!==washerStory.slug&&(c.slug===cafeSlug||x.slug!==cafeSlug)).sort((a,b)=>(b.appliance===c.appliance)-(a.appliance===c.appliance)).slice(0,3);
  const schema={'@context':'https://schema.org','@graph':[
   {'@type':'BlogPosting','@id':url(c)+'#article',url:url(c),mainEntityOfPage:url(c),headline:title(c),description:c.summary,image:[...c.photos,...overviewImages(c)].map(p=>BASE+p.src),datePublished:c.published,dateModified:c.modified,author:{'@type':'Organization',name:'Alex Appliance Repair',url:BASE+'about.html'},publisher:{'@type':'Organization',name:'Alex Appliance Repair',url:BASE},inLanguage:'en-US'},
   {'@type':'BreadcrumbList',itemListElement:[{name:'Home',item:BASE},{name:'Repair stories',item:BASE+'recent-work.html'},{name:title(c),item:url(c)}].map((x,i)=>({'@type':'ListItem',position:i+1,...x}))}
  ]};
  if(c.faqSchema) schema['@graph'].push(faqPage(url(c),editorialStories.get(c.slug)(c,image,esc)));
  const main=`<main class="local-seo-page repair-case-page">
<section class="case-heading"><div class="local-shell"><nav class="case-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/blog.html">Blog</a> / <a href="/recent-work.html">Repair stories</a></nav><p class="local-eyebrow">${esc(city(c))} · ${esc(c.applianceLabel||c.appliance)} service</p><h1>${esc(title(c))}</h1><p class="case-lead">${esc(c.summary)}</p><p class="case-byline">By <a href="/about.html">Alex Appliance Repair</a> · Published <time datetime="${c.published}">${date(c.published)}</time></p><a class="local-button" href="https://aleksappliancerepair.com/booking">Book service online</a></div></section>
<section class="local-section"><div class="local-shell case-layout"><article class="case-body"><figure class="case-cover"><a href="/${c.photos[0].src}">${image(c.photos[0],false)}</a><figcaption>${esc(c.photos[0].caption)}</figcaption></figure><h2>Service focus</h2><p>${esc(caseNotes[0])}</p><h2>Work documented</h2><p>${esc(caseNotes[1])}</p><h2>Understanding this repair</h2><p>${esc(caseNotes[2])}</p><p>For a similar concern, see our <a href="/${servicePath}">${esc(service==='diagnosis'?'appliance diagnosis and repair':service+' repair service')}</a>. Each appliance is evaluated before parts or repair work are recommended.</p>${c.photos.length>1?`<h2>Photos from this repair</h2><div class="case-photo-grid">${c.photos.slice(1).map(p=>`<figure><a href="/${p.src}">${image(p)}</a><figcaption>${esc(p.caption)}</figcaption></figure>`).join('')}</div>`:''}</article><aside class="case-summary"><h2>Visit overview</h2><dl><dt>Location</dt><dd>${esc(city(c))}</dd><dt>Appliance</dt><dd>${esc(c.appliance==='range'?'Range / oven':c.appliance)}</dd><dt>Work</dt><dd>${esc(c.title)}</dd><dt>Photographs</dt><dd>${c.photos.length}</dd></dl><a href="/${c.city==='carmel'?'carmel.html':'locations.html'}">View service coverage</a><hr><h2>Discuss your appliance</h2><p>Share the model, symptoms and installation details when booking.</p><a class="local-button" href="tel:+14632488429">Call our team</a></aside></div></section>
<section class="local-section local-section--soft"><div class="local-shell"><header class="local-section-header"><h2>More repair stories</h2><a href="/recent-work.html">View all repair stories</a></header><div class="case-grid">${related.map(c=>card(c)).join('')}</div></div></section>${cta}</main>`;
  let content=main;
  if(editorialStories.has(c.slug)) content=content.replace(/<article class="case-body">[\s\S]*?<\/article>/,editorialStories.get(c.slug)(c,image,esc));
  if(c.causeExplanation) content=content.replace('<h2>Work documented</h2>',`<h2>${esc(c.causeHeading||'What caused the connection to burn?')}</h2><p>${esc(c.causeExplanation)}</p><h2>Work documented</h2>`);
  if(c.model) content=content.replace('<dt>Work</dt>',`<dt>Model</dt><dd>${esc(c.model)}</dd><dt>Problem</dt><dd>${esc(c.problem)}</dd><dt>Cause</dt><dd>${esc(c.cause)}</dd><dt>Work</dt>`);
  if(c.brandPath) {
   const brandName=c.brandName||'LG';
   content=content.replace('<h2>Photos from this repair</h2>',`<p>Explore our <a href="/${esc(c.brandPath)}">${esc(brandName)} appliance repair services</a> and <a href="/carmel.html">Carmel service coverage</a>. Alex Appliance Repair is an independent appliance repair provider operated by Aksenov LLC.</p><h2>Photos from this repair</h2>`);
  }
  if(c.slug===fishersSlug) {
   content=content.replace('<dt>Photographs</dt>', '<dt>Repair time</dt><dd>Approximately 30 minutes for the repair itself</dd><dt>Result</dt><dd>No leaks found during post-repair checks of filling, circulation, washing and draining</dd><dt>Photographs</dt>');
  }
  if(c.overviewEntries) {
   content=content.replace(/<dl>[\s\S]*?<\/dl>/,`<dl>${c.overviewEntries.map(item=>`<dt>${esc(item.label)}</dt><dd>${esc(item.value)}</dd>`).join('')}</dl>`);
  }
  if(editorialStories.has(c.slug)) {
   if(c.slug===boschPumpStory.slug||c.slug===geProfileStory.slug||c.slug===kenmoreGasketStory.slug||c.slug===whirlpoolWaterStory.slug||c.slug===whirlpoolDryerStory.slug) content=content.replace('<a href="/locations.html">View service coverage</a>','<a href="/westfield.html">View Westfield service coverage</a>');
   if(c.slug===maytagMidCycleStory.slug||c.slug===whirlpoolNoblesvilleStory.slug||c.slug===kitchenAidWashStory.slug||c.slug===maytagNoblesvilleStory.slug||c.slug===noblesvilleWasherStory.slug||c.slug===lgFanStory.slug||c.slug===lgNoiseStory.slug) content=content.replace('<a href="/locations.html">View service coverage</a>','<a href="/noblesville.html">View Noblesville service coverage</a>');
   if(c.slug===lgDlg7051vBurntLintStory.slug||c.slug===lgDlg2241wIgniterStory.slug||c.slug===lgDle4970wRollersStory.slug||c.slug===samsungCarmelHeatPulleyStory.slug||c.slug===lgMcFanStory.slug||c.slug===estateDoorStory.slug||c.slug===samsungMcDrainStory.slug||c.slug===kitchenAidFloatStory.slug||c.slug===geIceStory.slug||c.slug===whirlpoolMcStory.slug||c.slug===samsungMcStory.slug||c.slug===lgBeltStory.slug||c.slug===lgIceStory.slug||c.slug===maytagDryerStory.slug||c.slug===samsungStory.slug||c.slug===lgSwitchStory.slug) content=content.replace('<a href="/locations.html">View service coverage</a>','<a href="/mccordsville.html">View McCordsville service coverage</a>');
   if(c.slug===electroluxE64Story.slug) content=content.replace('<a href="/locations.html">View service coverage</a>','<a href="/carmel.html">View Carmel service coverage</a>');
   if(c.slug!==geDryerStory.slug) content=content.replace('<a href="/locations.html">View service coverage</a>', '<a href="/fishers.html">View Fishers service coverage</a>');
   const diagrams=overviewImages(c);
   if(diagrams.length){
    const visual=diagrams.length===1?`<figure class="case-summary-visual${c.enlargeOverviewImage?" case-summary-visual--zoomable":""}">${c.enlargeOverviewImage?`<a class="gallery-item" href="/${esc(diagrams[0].src)}" aria-label="${esc(c.overviewZoomLabel||(c.slug===kitchenAidFloatStory.slug?'Enlarge float gasket diagram':'Enlarge oven ignition diagram'))}">${image(diagrams[0])}</a>`:image(diagrams[0])}</figure>`:`<div class="case-summary-visual repair-diagrams" data-diagram-slider role="region" aria-roledescription="carousel" aria-label="Repair diagrams"><div class="repair-diagrams-stage">${diagrams.map((p,i)=>`<a class="repair-diagram-slide gallery-item" href="/${esc(p.src)}" aria-label="Enlarge diagram ${i+1} of ${diagrams.length}">${image(p)}</a>`).join('')}</div><div class="repair-diagrams-controls" hidden><button type="button" data-diagram-prev aria-label="Previous diagram" title="Previous diagram"><span aria-hidden="true">&#8592;</span></button><span data-diagram-count role="status" aria-live="polite" aria-atomic="true">1 / ${diagrams.length}</span><button type="button" data-diagram-next aria-label="Next diagram" title="Next diagram"><span aria-hidden="true">&#8594;</span></button></div></div>`;
    content=content.replace('<aside class="case-summary">','<aside class="case-summary case-summary--with-image"><div class="case-summary-copy">').replace('</aside>',`</div>${visual}</aside>`);
   }
   content=content.replace(/(<article class="case-body editorial-story">[\s\S]*?<\/article>)(<aside class="case-summary">[\s\S]*?<\/aside>)/, '$2$1');
   content=content.replace(/(<article class="case-body editorial-story">[\s\S]*?<\/article>)(<aside class="case-summary case-summary--with-image">[\s\S]*?<\/aside>)/, '$2$1');
  }
  let page=shell.replace(/<main\b[\s\S]*?<\/main>/,content);
  page=metadata(styleLink(page),{name:c.seoTitle||title(c)+' | Alex Appliance Repair',description:c.description||c.summary,page:url(c),imageUrl:BASE+c.photos[0].src,type:'article',schema});
  if(editorialStories.has(c.slug)) {
   const editorialStyleVersion=c.slug===lgSwitchStory.slug||c.slug===carmelFridgeStory.slug||c.slug===geDryerStory.slug||c.slug===drawerStory.slug||c.slug===fridgeStory.slug||c.slug===samsungStory.slug||c.slug===cafeSlug||c.slug===washerStory.slug?'20260916-cafe-aligned':c.slug===fishersSlug?'20260911-highlighted-seal':'20260913-lg-dryer';
   page=page.replace('</head>',`<link rel="stylesheet" href="/css/repair-story-editorial.css?v=${c.slug===lgSwitchStory.slug?'20261001-lg-captions':editorialStyleVersion}">\n</head>`);
   if(c.editorialStylesheet) page=page.replace('</head>',`<link rel="stylesheet" href="/css/${esc(c.editorialStylesheet)}.css?v=20261023-spacing">\n</head>`);
   if(c.slug===lgMcFanStory.slug||c.slug===electroluxE64Story.slug||c.slug===maytagLaundryFishersStory.slug||c.slug===estateDoorStory.slug||c.slug===samsungMcDrainStory.slug||c.slug===whirlpoolNoblesvilleStory.slug||c.slug===kitchenAidFloatStory.slug||c.slug===kitchenAidCarmelOvenStory.slug||c.slug===whirlpoolFishersIceStory.slug||c.slug===lg3400Story.slug||c.slug===boschPumpStory.slug||c.slug===samsungFishersBeltStory.slug||c.slug===lgDrumStory.slug||c.slug===lgMaintenanceStory.slug||c.slug===geProfileStory.slug||c.slug===ovenStory.slug||c.slug===geIceStory.slug||c.slug===cafeNoiseStory.slug||c.slug===whirlpoolMcStory.slug||c.slug===samsungMcStory.slug||c.slug===lgGasketStory.slug||c.slug===geSuspensionStory.slug||c.slug===lgActuatorStory.slug||c.slug===kitchenAidWashStory.slug) page=page.replace('</head>','<style>.case-summary dd{overflow-wrap:anywhere}@media(max-width:900px){.case-layout:has(.editorial-story) > .case-summary dl{grid-template-columns:1fr;gap:6px}.case-layout:has(.editorial-story) > .case-summary dd{margin-bottom:12px}}</style>\n</head>');
   if(c.slug===lgBeltStory.slug) page=page.replace('</head>','<link rel="stylesheet" href="/css/lg-dle5977s-mccordsville.css?v=20261024-shared">\n</head>');
   if(c.enlargeOverviewImage) page=page.replace('</head>','<style>.case-summary--with-image .case-summary-visual--zoomable{display:grid;align-items:center}.case-summary-visual--zoomable a{display:block;height:auto!important;min-height:0!important}.case-summary--with-image .case-summary-visual--zoomable img{height:auto;max-height:590px;object-fit:contain!important}@media(max-width:900px){.case-summary--with-image .case-summary-visual--zoomable img{max-height:none}}</style>\n</head>');
   if(overviewImages(c).length>1) page=page.replace('</head>','<link rel="stylesheet" href="/css/repair-diagram-slider.css?v=20261024-contain"><script src="/js/repair-diagram-slider.js?v=20261018" defer></script>\n</head>');
   // Keep this standalone HTML preview usable from disk as well as from the site root.
   if(c.slug!==maytagDryerStory.slug&&c.slug!==whirlpoolDryerStory.slug&&c.slug!==lgNoiseStory.slug&&c.slug!==whirlpoolWaterStory.slug&&c.slug!==lgFanStory.slug&&c.slug!==lgSwitchStory.slug&&c.slug!==carmelFridgeStory.slug&&c.slug!==geDryerStory.slug&&c.slug!==drawerStory.slug&&c.slug!==fridgeStory.slug&&c.slug!==samsungStory.slug&&c.slug!==lgRangeStory.slug&&c.slug!==cafeSlug&&c.slug!==washerStory.slug) page=page.replace(/\b(href|src)="\/(?!\/)([^"]*)"/g,(_,attr,value)=>`${attr}="../${value||'index.html'}"`);
  }
  page=articleDividers(page,'../');
  fs.writeFileSync(path.join(ROOT,'repair-cases',c.slug+'.html'),page.replace(/[\t ]+$/gm,''));
 }
 // Preserve all historical fragment IDs on the archive cards.
 if(archive.includes('<!-- repair-case-cards:start -->'))archive=archive.replace(/<!-- repair-case-cards:start -->[\s\S]*?<!-- repair-case-cards:end -->/,`<!-- repair-case-cards:start -->${cases.map(c=>card(c,true)).join('\n')}<!-- repair-case-cards:end -->`);
 else {
  let first=true;
  archive=archive.replace(/<button\b[^>]*data-work-card[\s\S]*?<\/button>/g,()=>{if(!first)return '';first=false;return `<!-- repair-case-cards:start -->${cases.map(c=>card(c,true)).join('\n')}<!-- repair-case-cards:end -->`;});
  if(first)throw Error('Archive cards not found');
 }
 archive=archive.replace('Photos open in a focused gallery view.','Each story includes service details and photos.');
 archive=archive.replace('Open any card to view the full photo set.','Open a repair story for the service details and photographs.').replace('Choose a repair example to view the published photographs and the work they document.','Choose a repair story to read about the work and view photographs from the service visit.');
 archive=archive.replace(/<script[^>]+src="js\/home-page\.js[^>]*><\/script>/g,'');
 archive=archive.replace(/<button[^>]*data-filter-group="city"[^>]*>[\s\S]*?<\/button>/g,tag=>['all',...new Set(cases.map(c=>c.city))].includes(tag.match(/data-filter-value="([^"]+)"/)?.[1])?tag:'');
 if(!archive.includes('data-filter-value="fishers"')) archive=archive.replace(/(<button[^>]*data-filter-group="city"[^>]*data-filter-value="carmel"[^>]*>[\s\S]*?<\/button>)/,'$1\n<button class="recent-work-filter" type="button" data-filter-group="city" data-filter-value="fishers" aria-pressed="false">Fishers</button>');
 archive=metadata(styleLink(archive),{name:'Recent Appliance Repair Work | Alex Appliance Repair',description:'Read real appliance repair stories with service details and original photos from Alex Appliance Repair in Carmel and Central Indiana.',page:BASE+'recent-work.html',imageUrl:BASE+cases[0].photos[0].src,schema:{'@context':'https://schema.org','@type':'CollectionPage',url:BASE+'recent-work.html',name:'Recent Appliance Repair Work',mainEntity:{'@type':'ItemList',itemListElement:cases.map((c,i)=>({'@type':'ListItem',position:i+1,url:url(c),name:title(c)}))}}});
 if(!archive.includes('data-filter-value="mccordsville"')) archive=archive.replace(/(<button[^>]*data-filter-group="city"[^>]*data-filter-value="fishers"[^>]*>[\s\S]*?<\/button>)/,'$1\n<button class="recent-work-filter" type="button" data-filter-group="city" data-filter-value="mccordsville" aria-pressed="false">McCordsville</button>');
 if(!archive.includes('data-filter-value="indianapolis"')) archive=archive.replace(/(<button[^>]*data-filter-group="city"[^>]*data-filter-value="fishers"[^>]*>[\s\S]*?<\/button>)/,'$1\n<button class="recent-work-filter" type="button" data-filter-group="city" data-filter-value="indianapolis" aria-pressed="false">Indianapolis</button>');
 if(!archive.includes('data-filter-value="noblesville"')) archive=archive.replace(/(<button[^>]*data-filter-group="city"[^>]*data-filter-value="fishers"[^>]*>[\s\S]*?<\/button>)/,'$1\n<button class="recent-work-filter" type="button" data-filter-group="city" data-filter-value="noblesville" aria-pressed="false">Noblesville</button>');
 if(!archive.includes('data-filter-value="westfield"')) archive=archive.replace(/(<button[^>]*data-filter-group="city"[^>]*data-filter-value="fishers"[^>]*>[\s\S]*?<\/button>)/,'$1\n<button class="recent-work-filter" type="button" data-filter-group="city" data-filter-value="westfield" aria-pressed="false">Westfield</button>');
 fs.writeFileSync(path.join(ROOT,'recent-work.html'),archive.replace(/[\t ]+$/gm,''));
 let blog=fs.readFileSync(path.join(ROOT,'blog.html'),'utf8');
 const featured=cases.slice(0,6);
 const block=`<!-- repair-stories:start --><section class="local-section local-section--soft" id="repair-stories"><div class="local-shell"><header class="local-section-header"><p class="local-eyebrow">From our service visits</p><h2>Real appliance repair stories</h2><p>Explore the work, photographs and service details behind these repairs.</p><a class="local-button" href="/recent-work.html">View all repair stories</a></header><div class="case-grid">${featured.map(c=>card(c)).join('')}</div></div></section><!-- repair-stories:end -->`;
 if(blog.includes('<!-- repair-stories:start -->'))blog=blog.replace(/<!-- repair-stories:start -->[\s\S]*?<!-- repair-stories:end -->/,block);
 else blog=blog.replace(/(<section class="local-hero[\s\S]*?<\/section>)/,'$1\n'+block);
 blog=blog.replace('Helpful repair tips, maintenance advice, and local service updates from Alex Appliance Repair.','Real repair stories, original service photos, maintenance advice and appliance repair guides from Alex Appliance Repair.');
 fs.writeFileSync(path.join(ROOT,'blog.html'),styleLink(blog));
 // Insert through the existing carousel card markup and keep generation repeatable.
 for(const filename of ['index.html','carmel.html']) {
  let html=fs.readFileSync(path.join(ROOT,filename),'utf8');
  const marker='<!-- lg-range-story:start -->';
  const c=lgRangeStory;
  const preview=`${marker}<a class="home-repair-card" href="${url(c)}">${image(c.photos[0])}<span class="home-repair-card-copy"><small>Stove &amp; Oven Repair</small><strong>${esc(title(c))}</strong><span>Read repair story</span></span></a><!-- lg-range-story:end -->`;
  if(html.includes(marker)) html=html.replace(/<!-- lg-range-story:start -->[\s\S]*?<!-- lg-range-story:end -->/,preview);
   else html=html.replace(/(<div\b[^>]*class="[^"]*(?:home-repairs-track|carmel-repairs-track)[^"]*"[^>]*>)/,'$1'+preview);
  if(!html.includes(marker)) throw Error('Missing repair carousel: '+filename);
  fs.writeFileSync(path.join(ROOT,filename),html);
 }
 const datesPath=path.join(ROOT,'scripts/content-dates.json');const dates=JSON.parse(fs.readFileSync(datesPath,'utf8'));
 dates['blog.html']=cases[0].modified;dates['recent-work.html']=cases[0].modified;for(const c of cases)dates['repair-cases/'+c.slug+'.html']=c.modified;
 fs.writeFileSync(datesPath,JSON.stringify(dates,null,2)+'\n');
 return rebuildSitemaps(cases.map(c=>'repair-cases/'+c.slug+'.html'));
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url))console.log(buildRepairCases(process.argv[2]));
