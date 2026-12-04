const base = 'images/repair-cases/mccordsville-samsung-wf448aap/';
const photos = (items) => items.map(([name, width, height, caption]) => ({src: base + name + '.webp', width, height, caption}));

export const samsungMcDrainStory = {
 slug: 'mccordsville-samsung-wf448aap-washer-not-draining',
 title: 'Samsung front-load washer drain pump repair',
 headline: 'Samsung WF448AAP/XAA-02 Washer Not Draining in McCordsville, IN',
 cardTitle: 'Samsung Washer Not Draining in McCordsville',
 seoTitle: 'Samsung Washer Not Draining in McCordsville, IN | WF448AAP',
 description: 'See how Alex Appliance Repair diagnosed a failed drain pump on a Samsung WF448AAP/XAA-02 front-load washer in McCordsville, Indiana.',
 summary: 'A Samsung front-load washer in McCordsville wouldn’t drain. We diagnosed a failed drain pump and replaced the pump motor. The service photos show the motor, the filter housing and where they sit in the washer.',
 city: 'mccordsville', appliance: 'washer', published: '2026-12-04', modified: '2026-12-04',
 editorialStylesheet: 'lg-fan-noblesville',
 overviewEntries: [
  ['Location', 'McCordsville, Indiana'], ['Appliance', 'Samsung front-load washer'],
  ['Verified model', 'WF448AAP/XAA-02'], ['Reported symptom', 'Washer would not drain'],
  ['Diagnosis', 'Failed drain pump'], ['Work completed', 'Drain pump motor replacement'],
 ].map(([label, value])=>({label,value})),
 overviewImage: photos([
  ['drain-pump-diagram',1300,1145,'Samsung WF448 washer cabinet diagram with the drain pump circled in black and a close-up from the McCordsville repair'],
 ])[0],
 photos: photos([
  ['samsung-washer',675,900,'Samsung WF448AAP/XAA-02 front-load washer during the McCordsville service visit'],
  ['model-label',530,95,'Original Samsung washer label showing model WF448AAP/XAA, revision 02'],
  ['washer-front-open',675,900,'Samsung washer with the front panel removed to reach the drain pump'],
  ['pump-motor-and-housing',675,900,'Drain pump motor and impeller next to the removed filter housing'],
  ['pump-mounted-in-cabinet',675,900,'Drain pump mounted low in the Samsung washer cabinet'],
  ['rinse-spin-display',675,900,'Samsung washer control display showing the Rinse + Spin cycle'],
 ]),
};

export function samsungMcDrainArticle(c, image, esc) {
 const figure = (i, paired=false) => {
  const p = c.photos[i], max = paired ? 480 : Math.min(p.width, 520*p.width/p.height);
  return `<figure class="lg-fan-photo" style="--photo-max:${max}px"><a class="gallery-item" href="/${p.src}">${image(p,i!==0).replace('<img ',`<img style="aspect-ratio:${p.width}/${p.height};object-fit:contain!important" `)}</a><figcaption>${esc(p.caption)}</figcaption></figure>`;
 };
 return `<article class="case-body editorial-story">
 <section class="repair-story-section lg-fan-row">${figure(0)}<div class="lg-fan-copy">
 <h2>A Samsung washer that wouldn’t drain</h2>
 <p>The customer in <strong>McCordsville, Indiana</strong>, called because their Samsung front-load washer was no longer draining. We traced the problem to a failed drain pump. The pump moves used water out of the tub; when it stops working, the washer can leave water behind rather than move into a normal spin.</p>
 </div></section>
 <section class="repair-story-section lg-fan-row lg-fan-row--right">${figure(1)}<div class="lg-fan-copy">
 <h2>Model Confirmed: Samsung WF448AAP/XAA-02</h2>
 <p>The original label identifies the washer as <strong>WF448AAP/XAA</strong>, revision <strong>02</strong>. The label crop shows the model and revision only. That suffix matters when looking up components because parts can vary between revisions of the same washer.</p>
 </div></section>
 <section class="repair-story-section lg-fan-row">${figure(2)}<div class="lg-fan-copy">
 <h2>Finding the failed pump</h2>
 <p>The drain pump sits low behind the front panel, next to the filter housing and drain hoses. The photo shows the washer opened for access. In this case, the failed component was the pump motor, not the entire washer or drum assembly.</p>
 </div></section>
 <section class="repair-story-section">
 <h2>Replacing the drain pump motor</h2>
 <p>The photos show the pump motor separated from the filter housing and the pump in its mounting position inside the cabinet. The black callout in the overview diagram singles out the motor and connects it to a close-up from this repair. That’s the component that drives the impeller and pushes water out through the drain hose.</p>
 <div class="case-photo-grid lg-fan-pair">${figure(3,true)}${figure(4,true)}</div>
 <p>The illustration uses the <a href="https://www.searspartsdirect.com/model/46zfcptph1-001482/samsung-WF448AAP-XAA-05-washer-parts">Samsung WF448 frame-and-cover drawing</a> to show the pump’s location. The photographed model label identifies the specific washer serviced here.</p>
 </section>
 <section class="repair-story-section lg-fan-row lg-fan-row--right">${figure(5)}<div class="lg-fan-copy">
 <h2>What to tell us if your washer won’t drain</h2>
 <p>A washer can stop draining for several reasons, including a blocked filter, a kinked drain hose or a failed pump. If yours stops mid-cycle, let us know whether water stays in the drum, whether you hear the pump run and whether a code appears on the display. A photo of the full model label helps us identify your washer’s exact revision.</p>
 </div></section>
 <section class="repair-story-section">
 <h2>Need washer repair in McCordsville?</h2>
 <p>See our <a href="/mccordsville/washer-repair-services.html">washer repair services in McCordsville</a> or <a href="https://aleksappliancerepair.com/booking">schedule a service visit</a>.</p>
 </section></article>`;
}
