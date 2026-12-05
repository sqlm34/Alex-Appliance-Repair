const base = 'images/repair-cases/mccordsville-estate-door-switch/';
const reference = 'https://s3.amazonaws.com/sm-backend-production-attachments/parts-list-W10123736.pdf#page=3';
const photo = (name,width,height,caption) => ({src:base+name+'.webp',width,height,caption});

export const estateDoorStory = {
 slug:'mccordsville-estate-eed4300tq0-dryer-door-switch',
 title:'Estate dryer door switch replacement',
 headline:'Estate EED4300TQ0 Dryer Wouldn’t Start in McCordsville, IN',
 cardTitle:'Estate Dryer Door Switch Repair in McCordsville',
 seoTitle:'Estate Dryer Won’t Start: Door Switch Repair | McCordsville, IN',
 description:'An Estate EED4300TQ0 dryer wouldn’t start in McCordsville, IN. See how a failed door switch was identified and replaced, with an annotated parts diagram.',
 summary:'An Estate electric dryer in McCordsville would not start. The issue was a broken door switch. We replaced the switch and the dryer started again.',
 city:'mccordsville', appliance:'dryer', published:'2026-12-04', modified:'2026-12-04',
 editorialStylesheet:'lg-fan-noblesville',
 enlargeOverviewImage:true, overviewZoomLabel:'Enlarge Estate dryer door-switch diagram',
 overviewEntries:[
  ['Location','McCordsville, Indiana'],['Appliance','Estate electric dryer'],
  ['Verified model','EED4300TQ0'],['Reported symptom','Dryer would not start'],
  ['Diagnosis','Broken door switch'],['Repair','Door switch replaced'],
 ].map(([label,value])=>({label,value})),
 overviewImage:photo('door-switch-diagram',1000,1240,'Estate EED4300TQ0 cabinet diagram with the door switch circled in black and an enlarged drawing of the switch'),
 photos:[
  photo('estate-dryer',755,950,'Estate electric dryer photographed during the McCordsville service visit'),
  photo('model-label',290,141,'Original Estate label showing model EED4300TQ0; serial number not shown'),
  photo('lint-screen',850,718,'The dryer’s top-mounted lint screen during the same service visit'),
 ],
};

export function estateDoorArticle(c,image,esc) {
 const figure=(i)=>{
  const p=c.photos[i], max=Math.min(p.width,520*p.width/p.height);
  return `<figure class="lg-fan-photo" style="--photo-max:${max}px"><a class="gallery-item" href="/${p.src}">${image(p,i!==0).replace('<img ',`<img style="aspect-ratio:${p.width}/${p.height};object-fit:contain!important" `)}</a><figcaption>${esc(p.caption)}</figcaption></figure>`;
 };
 return `<article class="case-body editorial-story">
 <section class="repair-story-section lg-fan-row">${figure(0)}<div class="lg-fan-copy">
 <h2>A Dryer That Would Not Start</h2>
 <p>A customer in <strong>McCordsville, Indiana</strong>, called about an Estate electric dryer that would no longer start. The door switch was broken. This switch tells the dryer whether the door is closed. If it doesn’t register a closed door, the dryer can stay stopped even when the door itself shuts normally.</p>
 <p>This was a no-start complaint, not a dryer that ran but failed to heat. That distinction matters because the two symptoms point to different parts of the machine.</p>
 </div></section>
 <section class="repair-story-section lg-fan-row lg-fan-row--right">${figure(1)}<div class="lg-fan-copy">
 <h2>Verified Model: Estate EED4300TQ0</h2>
 <p>The model sticker identifies the dryer as <strong>Estate EED4300TQ0</strong>. The full model number, including the final zero, matches the cabinet drawing in the visit overview. The black circle shows the door switch assembly; the enlarged inset shows the connector, wiring and switch body together.</p>
 </div></section>
 <section class="repair-story-section">
 <h2>Replacing the Door Switch</h2>
 <p>We replaced the broken door switch, and the dryer started again. The switch is part of the dryer’s door safety circuit, so the repair was to replace it, not bypass it. The <a href="${reference}">original Estate cabinet diagram</a> identifies the switch at position 10. The inset is a close-up of that drawing, while the appliance photos are from the service visit.</p>
 </section>
 <section class="repair-story-section lg-fan-row lg-fan-row--right">${figure(2)}<div class="lg-fan-copy">
 <h2>What to Report When a Dryer Won’t Start</h2>
 <p>When you request service, say whether pressing Start does nothing, produces a click or hum, or starts the motor without turning the drum. Also mention whether the door closes securely. Those details help distinguish a possible door-switch problem from other no-start causes, such as a power issue, a failed thermal fuse or a start switch.</p>
 <p>A photo of the model label helps match the appliance to the right diagram before parts are selected.</p>
 </div></section>
 <section class="repair-story-section">
 <h2>Need Dryer Repair in McCordsville?</h2>
 <p>See our <a href="/mccordsville/dryer-repair-services.html">dryer repair services in McCordsville</a> or <a href="https://aleksappliancerepair.com/booking">schedule a service visit</a>. Share the full model number and what happens when you press Start.</p>
 </section></article>`;
}
