const base = 'images/repair-cases/lg-dle4970w-drum-rollers-mccordsville/';
const model = 'DLE4970W';
const photo = (name,width,height,caption) => ({src:base+name+'.webp',width,height,caption});

export const lgDle4970wRollersStory = {
 slug:'mccordsville-lg-dle4970w-dryer-rattling-drum-rollers-idler-pulley',
 title:'LG Dryer Drum Rollers and Idler Pulley Replacement',
 headline:'LG Dryer Drum Rattling in McCordsville, Indiana: Worn Rear Drum Roller',
 seoTitle:'LG DLE4970W Dryer Rattling Noise | McCordsville, IN Repair',
 description:'An LG DLE4970W dryer in McCordsville, IN rattled because a rear drum roller was worn down. All four rollers and the idler pulley were replaced. See the repair.',
 summary:'A McCordsville homeowner called because the drum of their LG electric dryer was making a rattling, banging noise. Alex Appliance Repair opened the dryer and found one rear drum support roller worn down, which let the drum bounce on its rollers. All four drum rollers, front and rear, and the idler pulley were replaced together. The dryer was cleaned and vacuumed inside, reassembled, tested and working well.',
 city:'mccordsville',
 appliance:'dryer',
 published:'2026-12-18',
 modified:'2026-12-18',
 editorialStylesheet:'lg-fan-noblesville',
 enlargeOverviewImage:true,
 overviewZoomLabel:'Enlarge LG dryer drum and motor diagram',
 overviewEntries:[
  {label:'Location',value:'McCordsville, Indiana'},
  {label:'Appliance',value:'LG electric dryer'},
  {label:'Verified model',value:model},
  {label:'Reported symptom',value:'Drum making a rattling, banging noise'},
  {label:'Finding',value:'One rear drum support roller worn down, so the drum bounced on its rollers'},
  {label:'Repair',value:'Replaced all four drum rollers, front and rear, and the idler pulley; cleaned and vacuumed the dryer inside'},
  {label:'Result',value:'Dryer reassembled, tested and working well'}
 ],
 overviewImage:photo('drum-rollers-diagram',2112,1940,'LG DLE4970W drum and motor parts diagram with the drum rollers and idler pulley circled and photos of the worn rear roller and the idler pulley'),
 photos:[
  photo('worn-rear-roller',1200,1600,'Worn rear drum support roller found in the LG DLE4970W dryer'),
  photo('model-label',454,53,'Original LG dryer label cropped to show the DLE4970W model'),
  photo('dryer-front',1200,1600,'LG DLE4970W electric dryer in McCordsville, Indiana'),
  photo('rollers-before',1200,1600,'Rear bulkhead of the LG dryer with the original drum rollers before the repair'),
  photo('drum-removed',1200,1600,'LG dryer drum removed from the cabinet during the roller replacement'),
  photo('idler-pulley',1600,1200,'Idler pulley on the motor bracket of the LG DLE4970W dryer'),
  photo('rollers-after',1200,1600,'Rear bulkhead of the LG dryer with the new drum rollers installed'),
  photo('new-rear-roller',1200,1600,'New rear drum roller installed in the LG DLE4970W dryer'),
  photo('blower-lint',1200,1600,'Lint built up in the blower wheel of the LG dryer before cleaning'),
  photo('blower-clean',1200,1600,'The same blower wheel after cleaning'),
  photo('duct-lint',1200,1600,'Lint packed inside an air duct section of the LG dryer before cleaning'),
  photo('duct-clean',1200,1600,'The same duct section after cleaning')
 ]
};

export function lgDle4970wRollersArticle(story,image,escapeHtml) {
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
 ${row(1,'Identifying the LG Dryer',[
  'The original appliance label identifies this electric dryer as the LG <strong>'+model+'</strong>. The parts diagram above is LG’s exploded view of the drum and motor assembly for this model.',
  'On the diagram, the two drum roller sets are circled at callout K250, and the idler pulley assembly is circled at callout K650. The inset photos show the worn rear roller and the idler pulley from this dryer.'
 ])}
 ${row(2,'A Rattling Drum in McCordsville',[
  'A homeowner in <strong>McCordsville, Indiana</strong>, called Alex Appliance Repair because the drum of their LG dryer was making a rattling, banging noise while it turned.',
  'The drum of this dryer rides on support rollers, and the belt is kept tight by an idler pulley. A rattle or a bang from the drum often points to one of these parts, so the dryer had to be opened to see them.'
 ],true)}
 ${row(3,'Opening the Dryer',[
  'Our technician opened the dryer to reach the drum supports. The photo shows the rear bulkhead with the original drum rollers still in place.',
  'Checking each roller showed the cause of the noise: one of the rear drum support rollers was worn down.'
 ])}
 <section class="repair-story-section">
 <h2>A Rear Drum Roller Worn Down</h2>
 <p>A drum roller should have a round, even running surface. On this dryer, one rear support roller had worn down. With that roller no longer holding the drum evenly, the drum bounced on its rollers as it turned, which made the rattling and banging the homeowner heard.</p>
 ${pair(0,7)}
 <p>The photo on the left shows the worn rear roller as it was found. The photo on the right shows a new roller installed in the same place.</p>
 </section>
 ${row(5,'Replacing All Four Rollers and the Idler Pulley',[
  'Only one rear roller was worn down, but with the dryer already apart, the decision was made to replace everything at once: all four drum rollers, the two front and the two rear, and the idler pulley.',
  'The drum came out of the cabinet so the front and rear rollers could be reached, and the idler pulley was replaced on the motor bracket.'
 ],true)}
 <section class="repair-story-section">
 <h2>Drum Out, New Rollers In</h2>
 ${pair(4,6)}
 <p>The left photo shows the drum removed from the cabinet. The right photo shows the rear bulkhead with the new drum rollers installed.</p>
 </section>
 <section class="repair-story-section">
 <h2>Cleaning Lint From the Blower and Ducts</h2>
 <p>While the dryer was open, we cleaned it and vacuumed it out throughout. Lint had built up in the blower wheel and inside the air duct sections.</p>
 ${pair(8,9)}
 ${pair(10,11)}
 <p>Each pair shows the same part before and after cleaning. In general, lint inside a dryer restricts airflow, so cleaning it out while the cabinet is already open is a sensible part of a drum repair.</p>
 </section>
 <section class="repair-story-section">
 <h2>Reassembled and Tested</h2>
 <p>After the new rollers and idler pulley were in and the inside was clean, we put the dryer back together in reverse order and tested it. The drum turned smoothly, and the dryer worked well.</p>
 </section>
 <section class="repair-story-section">
 <h2>Questions About an LG Dryer That Rattles or Bangs</h2>
 <h3>What makes an LG dryer drum rattle or bang?</h3>
 <p>On this DLE4970W, a worn rear drum support roller let the drum bounce on its rollers. Other parts of the drum support and belt system can also make noise, so the dryer has to be opened to find the actual cause.</p>
 <h3>Why replace all four rollers if only one was worn?</h3>
 <p>On this visit, the dryer was already apart and the drum was out, so all four rollers and the idler pulley were replaced at the same time. That way everything the drum rides on was new after the repair.</p>
 <h3>Should I keep using a dryer that is banging?</h3>
 <p>If the drum starts rattling or banging, it is best to stop using the dryer and schedule a diagnosis before the noise gets worse.</p>
 </section>
 <section class="repair-story-section">
 <h2>Book LG Dryer Repair in McCordsville</h2>
 <p>Alex Appliance Repair provides <a href="/mccordsville/dryer-repair-services.html">dryer repair in McCordsville, Indiana</a>, including diagnosis of <a href="/mccordsville/lg-appliance-repair.html">LG appliances</a>. Share the model from the label and describe the noise when you schedule a visit.</p>
 <p><a href="tel:+14632488429">Call (463) 248-8429</a> or book online.</p>
 <a class="local-button" href="https://aleksappliancerepair.com/booking">Book dryer repair in McCordsville</a>
 </section>
 </article>`;
}
