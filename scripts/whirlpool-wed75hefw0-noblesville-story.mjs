const base = 'images/repair-cases/noblesville-whirlpool-wed75hefw0/';
const source = 'https://www.whirlpool.com/content/dam/global/documents/202006/repair-parts-list-w10872606-revc.pdf';
const photos = (items) => items.map(([name,width,height,caption]) => ({src: base+name+'.webp',width,height,caption}));
export const whirlpoolNoblesvilleStory = {
 slug: 'noblesville-whirlpool-wed75hefw0-dryer-heating-element',
 title: 'Whirlpool electric dryer heating element replacement',
 headline: 'Whirlpool WED75HEFW0 Dryer Repair in Noblesville, IN',
 cardTitle: 'Whirlpool Dryer Not Heating Properly in Noblesville',
 seoTitle: 'Whirlpool Dryer Not Heating in Noblesville, IN | WED75HEFW0',
 description: 'A Whirlpool electric dryer in Noblesville was barely heating. See how we replaced the burned-out heating element, four drum rollers and the belt idler assembly.',
 summary: 'A Noblesville customer called because their Whirlpool electric dryer wasn’t getting hot enough. We diagnosed a burned-out heating element, replaced it along with four drum rollers and the belt idler assembly, and reversed the door swing.',
 city: 'noblesville', appliance: 'dryer', published: '2026-12-02', modified: '2026-12-02',
 editorialStylesheet: 'lg-fan-noblesville',
 overviewEntries: [
  ['Location','Noblesville, Indiana'],['Appliance','Whirlpool electric dryer'],['Verified model','WED75HEFW0'],
  ['Reported symptom','Weak heat'],['Diagnosis','Burned-out heating element'],
  ['Work completed','Heating element, two front and two rear drum support rollers, complete belt idler assembly, and door swing reversal']
 ].map(([label,value])=>({label,value})),
 overviewImages: photos([
  ['whirlpool-dryer-heater-and-drum-rollers',1400,1701,'Whirlpool bulkhead diagram: heating element and drum support rollers circled in black'],
  ['whirlpool-dryer-idler-assembly',1400,1601,'Whirlpool cabinet diagram: belt idler pulley assembly circled in black with a service photo'],
  ['whirlpool-dryer-door-hinge-and-catch',1400,1420,'Whirlpool door diagram with black callouts and photos of the hinge and catch'],
 ]),
 photos: photos([
  ['whirlpool-dryer',675,900,'Whirlpool WED75HEFW0 electric dryer during the Noblesville service visit'],
  ['dryer-disassembly',675,900,'Whirlpool dryer opened to access the internal components'],
  ['heating-element-installed',675,900,'Heating element and housing inside the Whirlpool electric dryer'],
  ['rear-drum-rollers',900,675,'Two rear drum support rollers on the rear bulkhead'],
  ['idler-pulley-installed',900,675,'Belt idler pulley and its mounting arm next to the motor'],
  ['dryer-door-disassembled',675,900,'Dryer door removed and opened up during the door swing reversal'],
  ['model-label',284,122,'Original Whirlpool appliance label showing model WED75HEFW0'],
  ['heating-element-removed',675,900,'Heating element removed from the Whirlpool dryer, with its exposed coil and terminals'],
 ]),
};
export function whirlpoolNoblesvilleArticle(c,image,esc) {
 const figure=(i, paired=false)=>{
  const p=c.photos[i], max=paired?480:Math.min(p.width,520*p.width/p.height);
  return `<figure class="lg-fan-photo" style="--photo-max:${max}px"><a class="gallery-item" href="/${p.src}">${image(p,i!==0).replace('<img ',`<img style="aspect-ratio:${p.width}/${p.height};object-fit:contain!important" `)}</a><figcaption>${esc(p.caption)}</figcaption></figure>`;
 };
 return `<article class="case-body editorial-story">
 <section class="repair-story-section lg-fan-row">${figure(0)}<div class="lg-fan-copy">
 <h2>Why this Whirlpool dryer wasn’t heating properly</h2>
 <p>The customer in <strong>Noblesville, Indiana</strong>, called because their Whirlpool electric dryer wasn’t getting hot enough. Inspection identified a burned-out heating element.</p>
 <p>We diagnosed the heating fault separately from the drum support and belt work that was completed during the same visit.</p></div></section>
 <section class="repair-story-section lg-fan-row lg-fan-row--right">${figure(6)}<div class="lg-fan-copy">
 <h2>Model Confirmed: Whirlpool WED75HEFW0</h2>
 <p>The original appliance label identifies this dryer as <strong>Whirlpool WED75HEFW0</strong>. The photograph shows the model field only; the serial number is left out. All three factory diagrams above match this model.</p>
 </div></section>
 <section class="repair-story-section lg-fan-row">${figure(1)}<div class="lg-fan-copy">
 <h2>Opening the Dryer for Diagnosis</h2>
 <p>We opened the dryer to access the heating assembly. This view shows the appliance with the top removed during access, before the heating element was taken out of its housing.</p>
 </div></section>
 <section class="repair-story-section">
 <h2>Replacing the burned-out heating element</h2>
 <p>We replaced the failed element in its housing. The heating element was the diagnosed cause of the weak heat in this dryer. The roller, idler and door work were separate from the heating fault.</p>
 <div class="case-photo-grid lg-fan-pair">${figure(2,true)}${figure(7,true)}</div>
 <p>The service photos show the heating element in the open housing and then removed, with the coil and terminals exposed. In the first diagram, the black callouts identify the heating element and the front and rear drum support roller locations. The original drawings are in the <a href="${source}">Whirlpool repair parts list</a>.</p>
 </section>
 <section class="repair-story-section">
 <h2>Four drum rollers and the belt idler assembly</h2>
 <p>During the same visit, we replaced two front and two rear drum support rollers. These four rollers support the drum as it turns. We also replaced the complete belt idler pulley assembly, which keeps tension on the drive belt. We replaced the assembly, not just the pulley wheel.</p>
 <div class="case-photo-grid lg-fan-pair">${figure(3,true)}${figure(4,true)}</div>
 <p>The second diagram identifies the idler assembly in the cabinet. The close-up shows its white pulley beside the motor.</p>
 </section>
 <section class="repair-story-section lg-fan-row lg-fan-row--right">${figure(5)}<div class="lg-fan-copy">
 <h2>Door swing reversed: hinge on the left</h2>
 <p>We moved the hinge from the right side to the left and relocated the door catch to the right, as viewed from the front. The existing door now swings in the opposite direction. The third diagram highlights the hinge and catch hardware that was moved.</p>
 </div></section>
 <section class="repair-story-section">
 <h2>Need dryer repair in Noblesville?</h2>
 <p>If the drum turns but the dryer doesn’t heat well, the symptom alone doesn’t tell you which part failed. When booking, share the full model number and describe what the dryer is doing so we can start with the right checks.</p>
 <p>See our <a href="/noblesville/dryer-repair-services.html">dryer repair services in Noblesville</a> or <a href="https://aleksappliancerepair.com/booking">schedule a service visit</a>.</p>
 </section></article>`;
}
