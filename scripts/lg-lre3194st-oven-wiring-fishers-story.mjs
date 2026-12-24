const base = 'images/repair-cases/lg-lre3194st-oven-wiring-fishers/';
const model = 'LRE3194ST';
const photo = (name,width,height,caption) => ({src:base+name+'.webp',width,height,caption});

export const lgLre3194stWiringStory = {
 slug:'fishers-lg-lre3194st-oven-not-reaching-temperature-burnt-wires',
 title:'LG Oven Burnt Wire and Connector Repair',
 headline:'LG Oven Not Reaching Set Temperature in Fishers, Indiana: Burnt Element Wires',
 seoTitle:'LG LRE3194ST Oven Not Heating to Temperature | Fishers, IN',
 description:'An LG LRE3194ST oven in Fishers, IN would not reach the set temperature. The heating element was good, but both of its wires had burnt off. See the repair.',
 summary:'A Fishers homeowner called because their LG oven would not heat up to the set temperature. Alex Appliance Repair tested the heating element and found it working, but both wires had burnt off at their contacts, at the relay and at the element. The wires were repaired, the connectors were replaced, and the range was put back together. Preheat was then started with the oven set to 460°F, and the oven is working well.',
 city:'fishers',
 appliance:'range',
 published:'2026-12-22',
 modified:'2026-12-22',
 editorialStylesheet:'lg-fan-noblesville',
 enlargeOverviewImage:true,
 overviewZoomLabel:'Enlarge LG oven parts diagram',
 overviewEntries:[
  {label:'Location',value:'Fishers, Indiana'},
  {label:'Appliance',value:'LG electric range'},
  {label:'Verified model',value:model},
  {label:'Reported symptom',value:'Oven not heating up to the set temperature'},
  {label:'Finding',value:'Heating element tested good; both wires burnt off at the contacts, at the relay and at the element'},
  {label:'Repair',value:'Repaired the wires and replaced the connectors'},
  {label:'Result',value:'Range reassembled, preheat started at a 460°F setting, oven working well'}
 ],
 overviewImage:photo('oven-wiring-diagram',2640,2930,'LG LRE3194ST oven parts diagram with the bake element terminals and the relay board circled and photos of the burnt wire and the relay connections'),
 photos:[
  photo('burnt-wire-orange',1200,1600,'Burnt orange wire separated from the heating element terminal on the LG LRE3194ST range'),
  photo('model-label',738,68,'Original LG range label cropped to show the LRE3194ST model'),
  photo('range-front',1200,1600,'LG LRE3194ST electric range in Fishers, Indiana, preheating after the repair'),
  photo('range-back',1530,1600,'Back of the LG range with the rear covers in place'),
  photo('back-open',1200,1600,'LG range with the rear cover removed, showing the wiring, relay board and element terminals'),
  photo('burnt-wire-white',1200,1600,'Second element wire burnt off at its connector'),
  photo('element-test',1200,1600,'Oven heating element removed from the LG range, with the multimeter beside it'),
  photo('element-removed',1200,1600,'Close-up of the removed oven heating element'),
  photo('relay-board',1200,1600,'Wire connections on the oven relay board of the LG LRE3194ST'),
  photo('new-connector-orange',1200,1600,'Orange wire with a new connector on the element terminal'),
  photo('new-connector-white',1200,1600,'Second element wire with a new connector on its terminal'),
  photo('preheating',1500,1600,'LG oven display showing the oven preheating after the wiring repair')
 ]
};

export function lgLre3194stWiringArticle(story,image,escapeHtml) {
 const figure = (index,paired=false) => {
  const item=story.photos[index];
  const maxWidth=paired?480:Math.min(item.width,520*item.width/item.height);
  const img=image(item,index!==0).replace('<img ','<img style="aspect-ratio:'+item.width+'/'+item.height+';object-fit:contain!important" ');
  return `<figure class="lg-fan-photo" style="--photo-max:${maxWidth}px"><a class="gallery-item" href="/${item.src}">${img}</a><figcaption>${escapeHtml(item.caption)}</figcaption></figure>`;
 };
 const pair=(left,right)=>`<div class="case-photo-grid lg-fan-pair">${figure(left,true)}${figure(right,true)}</div>`;
 const row=(index,heading,paragraphs,right=false)=>
  `<section class="repair-story-section lg-fan-row${right?' lg-fan-row--right':''}">${figure(index)}<div class="lg-fan-copy"><h2>${heading}</h2>${paragraphs.map(text=>`<p>${text}</p>`).join('')}</div></section>`;

 return `<article class="case-body editorial-story">
 ${row(1,'Identifying the LG Range',[
  'The original appliance label identifies this electric range as the LG <strong>'+model+'</strong>. The parts diagram above is the exploded view of the oven cavity for this model.',
  'On the diagram, the terminals of the bake element are circled at callout 5514, and the relay board is circled at callout 5070. These are the two ends of the wiring that was repaired. The inset photos come from this range.'
 ])}
 ${row(2,'An Oven That Would Not Reach Temperature in Fishers',[
  'A homeowner in <strong>Fishers, Indiana</strong>, called Alex Appliance Repair because their LG oven would not heat up to the temperature they set.',
  'When an oven falls short of its setting, the heating element is an easy part to blame. The element, its wiring and the relay that switches it all have to work together, so our technician diagnosed the oven before deciding what to repair.'
 ],true)}
 ${row(3,'Getting to the Oven Wiring',[
  'The oven element connects to its wires at the back of the range, behind the rear covers. The range was moved out so the covers could come off.',
  'The relay board that switches the oven heat is behind the same covers, so both ends of the element wiring can be checked from there.'
 ])}
 ${row(4,'What Was Behind the Cover',[
  'With the cover off, the photo shows the wiring harness running down to the relay board, with the element terminals near the bottom of the range.',
  'Here the problem was visible: the wires had burnt off at their contacts.'
 ],true)}
 <section class="repair-story-section">
 <h2>Both Element Wires Burnt Off</h2>
 <p>The heating element is fed by two wires, and both of them had burnt off at the contacts, at the relay and at the element. The photos show the two wire ends at the element, with what was left of the old connectors still on the terminals.</p>
 ${pair(0,5)}
 <p>With its wires burnt off, the element could not get the power it needs, so the oven could not reach the set temperature.</p>
 </section>
 <section class="repair-story-section">
 <h2>The Heating Element Tested Good</h2>
 <p>We checked the heating element itself, and it was working. It did not need to be replaced.</p>
 ${pair(6,7)}
 <p>The left photo shows the element out of the oven with the multimeter beside it. The right photo is a closer view of the same element. Replacing it would not have solved the problem, because the fault was in the wiring.</p>
 </section>
 ${row(8,'Repairing the Connections at the Relay',[
  'The repair covered both ends of the wiring. At the relay, the burnt wire ends were repaired and the connectors were replaced.',
  'The photo shows the wire connections on the relay board of this range.'
 ])}
 <section class="repair-story-section">
 <h2>New Connectors at the Heating Element</h2>
 <p>The same work was done at the element. Both wires were repaired and fitted with new connectors, then connected to the element terminals again.</p>
 ${pair(9,10)}
 <p>Compare these with the burnt wire ends above: each wire now sits in a new connector on its terminal.</p>
 </section>
 ${row(11,'Reassembled and Preheated',[
  'We put the range back together in reverse order and started a preheat with the oven set to 460°F. The photo was taken while the oven was still heating up.',
  'The oven is working well again, with its original heating element.'
 ],true)}
 <section class="repair-story-section">
 <h2>Questions About an LG Oven That Will Not Reach Temperature</h2>
 <h3>Can an oven stay too cool if the heating element is good?</h3>
 <p>Yes. On this LRE3194ST, the element tested good, but both of its wires had burnt off at the contacts. An element that has lost its wiring cannot heat, so the wires and connectors need to be checked along with the element.</p>
 <h3>Why do oven wires burn at the connector?</h3>
 <p>In general, an oven element draws a lot of current, and a connection that has become loose or worn can overheat at the contact. We did not confirm what started the damage on this range, only that the wires had burnt off and needed repair.</p>
 <h3>Is it safe to keep using an oven with burnt wires?</h3>
 <p>No. If you notice a burning smell, scorch marks or an oven that suddenly heats poorly, stop using it, switch off its breaker and schedule a diagnosis.</p>
 </section>
 <section class="repair-story-section">
 <h2>Book LG Oven Repair in Fishers</h2>
 <p>Alex Appliance Repair provides <a href="/fishers/stove-repair-services.html">oven and range repair in Fishers, Indiana</a>, including diagnosis of <a href="/fishers/lg-appliance-repair.html">LG appliances</a>. Share the model from the label and describe how the oven is heating when you schedule a visit.</p>
 <p><a href="tel:+14632488429">Call (463) 248-8429</a> or book online.</p>
 <a class="local-button" href="https://aleksappliancerepair.com/booking">Book oven repair in Fishers</a>
 </section>
 </article>`;
}
