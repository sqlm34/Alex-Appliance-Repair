const base = 'images/repair-cases/fishers-maytag-laundry/';
const photos = (items) => items.map(([name, width, height, caption]) => ({src: base + name + '.webp', width, height, caption}));

export const maytagLaundryFishersStory = {
 slug: 'fishers-maytag-washer-dryer-repair',
 title: 'Maytag washer and dryer repair',
 headline: 'Maytag Washer and Dryer Repair in Fishers, IN',
 cardTitle: 'Two Maytag Laundry Repairs in Fishers',
 seoTitle: 'Maytag Washer & Dryer Repair in Fishers, IN | Alex Repair',
 description: 'Fishers, IN repair case: a Maytag dryer stopped tumbling and a washer stalled mid-cycle. See the belt, roller and drain pump repairs with photos.',
 summary: 'Two Maytag appliances needed service at the same Fishers home. The dryer drum wouldn’t turn and the washer was stuck in its wash cycle. We replaced the dryer’s belt and two drum support rollers, replaced the washer’s drain pump, and tested both machines.',
 city: 'fishers', appliance: 'dryer', applianceLabel: 'washer & dryer', applianceTypes: ['dryer', 'washer'],
 published: '2026-12-04', modified: '2026-12-04',
 editorialStylesheet: 'lg-fan-noblesville',
 overviewEntries: [
  ['Location', 'Fishers, Indiana'],
  ['Dryer model', 'Maytag MEDX6STBW0'],
  ['Washer model', 'Maytag MVWX655DW1'],
  ['Dryer repair', 'Drive belt and two drum support rollers'],
  ['Washer repair', 'Drain pump replacement'],
  ['Result', 'Both appliances tested and working'],
 ].map(([label, value])=>({label,value})),
 overviewImages: photos([
  ['dryer-drive-belt-catalog',1100,1419,'Maytag MEDX6STBW0 cabinet parts diagram with drive belt position 37 circled and linked to a repair photo'],
  ['dryer-support-rollers-catalog',1100,1419,'Maytag MEDX6STBW0 bulkhead parts diagram with both drum support rollers at position 27 circled and linked to repair photos'],
  ['washer-drain-pump-catalog',1100,1419,'Maytag MVWX655DW1 gearcase, motor and pump parts diagram with drain pump position 1 circled and linked to a repair photo'],
 ]),
 photos: photos([
  ['maytag-electric-dryer',735,980,'Maytag MEDX6STBW0 electric dryer at the Fishers service visit'],
  ['maytag-top-load-washer',735,980,'Maytag MVWX655DW1 top-load washer at the same Fishers home'],
  ['dryer-drum-removed',735,980,'Maytag dryer cabinet opened for inspection with the drum removed'],
  ['left-drum-support-roller',735,980,'Left rear drum support roller inside the Maytag dryer'],
  ['right-drum-support-roller',735,980,'Right rear drum support roller inside the Maytag dryer'],
  ['dryer-drive-belt',1050,788,'Torn black drive belt beside the orange replacement belt on the exposed dryer drum'],
  ['removed-washer-drain-pump',1050,788,'Drain pump removed from the Maytag washer'],
  ['washer-drain-pump-mount',735,980,'Washer drain pump mounting area and the hose that connects it to the tub'],
  ['dryer-model-label',205,72,'Original dryer model label showing Maytag MEDX6STBW0'],
  ['washer-model-label',500,140,'Original washer model label showing Maytag MVWX655DW1'],
 ]),
};

export function maytagLaundryFishersArticle(c, image, esc) {
 const figure = (i, paired=false) => {
  const p = c.photos[i], max = paired ? 480 : Math.min(p.width, 520*p.width/p.height);
  return `<figure class="lg-fan-photo" style="--photo-max:${max}px"><a class="gallery-item" href="/${p.src}">${image(p,i!==0).replace('<img ',`<img style="aspect-ratio:${p.width}/${p.height};object-fit:contain!important" `)}</a><figcaption>${esc(p.caption)}</figcaption></figure>`;
 };
 return `<article class="case-body editorial-story">
 <section class="repair-story-section">
 <h2>Two Maytag appliances, two different symptoms</h2>
 <p>The homeowner in <strong>Fishers, Indiana</strong>, reported that the drum in their <strong>Maytag MEDX6STBW0 electric dryer</strong> would not turn. Their <strong>Maytag MVWX655DW1 top-load washer</strong> had stopped advancing through the wash cycle. We verified both models from the appliance labels. The two machines needed different repairs: one involved the dryer’s drum drive and supports, the other the washer’s drain system.</p>
 <h3>Model labels from the service visit</h3>
 <div class="case-photo-grid lg-fan-pair">${figure(8,true)}${figure(9,true)}</div>
 <p>We matched the model labels to the <a href="https://www.searspartsdirect.com/model/53jcq4oq68-003048/maytag-medx6stbw0-dryer-parts">MEDX6STBW0 dryer parts catalog</a> and the <a href="https://www.searspartsdirect.com/model/2glz7ab3jt-003048/maytag-mvwx655dw1-washer-parts">MVWX655DW1 washer parts catalog</a>. The overview carousel uses those three catalog drawings. Black circles and lines connect the belt, the two rollers and the drain pump to photos from this repair.</p>
 <div class="case-photo-grid lg-fan-pair">${figure(0,true)}${figure(1,true)}</div>
 </section>
 <section class="repair-story-section lg-fan-row lg-fan-row--right">${figure(2)}<div class="lg-fan-copy">
 <h2>Dryer: a torn belt and two rollers that would not turn</h2>
 <p>With the dryer open, we found a torn drive belt and two rear drum support rollers that would not rotate freely. The belt turns the drum; the rollers carry its weight as it spins. A new belt alone would not correct the roller problem. With the drum removed, we could inspect both support points and address all three parts during the same repair.</p>
 </div></section>
 <section class="repair-story-section">
 <h2>Replacing the dryer’s support rollers and belt</h2>
 <p>We replaced both rear drum support rollers and the drive belt. The close-ups show the two roller positions low on the rear support. They are separate from the belt tensioner and support the drum rather than tensioning the belt.</p>
 <div class="case-photo-grid lg-fan-pair">${figure(3,true)}${figure(4,true)}</div>
 <p>Once the dryer was back together, we ran it and confirmed that the drum turned.</p>
 </section>
 <section class="repair-story-section lg-fan-row">${figure(5)}<div class="lg-fan-copy">
 <h2>What the torn drive belt looked like</h2>
 <p>The drive-belt photo shows the loose ends of the torn black belt next to the orange replacement on the exposed drum. A belt that has separated can no longer transmit rotation from the motor to the drum. In this case the inspection also found the two stuck rollers, which is why all three parts were replaced.</p>
 </div></section>
 <section class="repair-story-section">
 <h2>Washer: a failed drain pump left the cycle stuck</h2>
 <p>The washer never advanced beyond its wash cycle. Diagnosis isolated the failure to the drain pump. The pump removes used water from the tub so the cycle can continue. We replaced the pump and tested the washer afterward. Both machines were operating when the visit was complete.</p>
 <div class="case-photo-grid lg-fan-pair">${figure(6,true)}${figure(7,true)}</div>
 <p>A washer that stalls mid-cycle does not always need a pump. If calling for service, note whether water remains in the tub, whether you hear the pump, and whether the controls show an error.</p>
 </section>
 <section class="repair-story-section">
 <h2>Need washer or dryer repair in Fishers?</h2>
 <p>If your dryer drum won’t turn or your washer gets stuck in a cycle, share the model number and what happens when you start it. See our <a href="/fishers/dryer-repair-services.html">Fishers dryer repair</a> and <a href="/fishers/washer-repair-services.html">Fishers washer repair</a> services, or <a href="https://aleksappliancerepair.com/booking">book a service visit</a>.</p>
 </section></article>`;
}
