const base = 'images/repair-cases/ge-pdt715syn2fs-spray-arm-carmel/';
const model = 'PDT715SYN2FS';
const photo = (name,width,height,caption) => ({src:base+name+'.webp',width,height,caption});

export const geSprayArmStory = {
 slug:'carmel-ge-pdt715syn2fs-dishwasher-leaking-burned-spray-arm',
 title:'GE Dishwasher Spray Arm Replacement for a Leak',
 headline:'GE Dishwasher Leaking Water on the Floor in Carmel, Indiana: Burned Spray Arm',
 seoTitle:'GE Dishwasher Leaking on Floor: Spray Arm Fix | Carmel, IN',
 description:'GE dishwasher leaking water on the floor while it runs? See how we found a burned lower spray arm and fixed the leak on a PDT715SYN2FS in Carmel, IN.',
 summary:'A Carmel homeowner called because water ran onto the floor while their GE dishwasher was running with the door closed. Alex Appliance Repair found the lower spray arm melted and burned at one end. The lower spray arm was replaced, a wash cycle was run, and the leak was gone.',
 city:'carmel',
 appliance:'dishwasher',
 published:'2026-12-24',
 modified:'2026-12-24',
 faqSchema:true,
 relatedSlugs:['ge-dishwasher-leak-repair-fishers-indiana','carmel-dishwasher-fill-funnel','mccordsville-kitchenaid-kdpe234gps0-dishwasher-float-gasket-leak'],
 editorialStylesheet:'lg-fan-noblesville',
 overviewEntries:[
  {label:'Location',value:'Carmel, Indiana'},
  {label:'Appliance',value:'GE built-in dishwasher'},
  {label:'Model',value:model},
  {label:'Reported symptom',value:'Water running onto the floor while the dishwasher runs with the door closed'},
  {label:'Finding',value:'Lower spray arm melted and burned at one end'},
  {label:'Repair',value:'Replaced the lower spray arm'},
  {label:'Result',value:'Wash cycle run and checked, leak gone'}
 ],
 enlargeOverviewImage:true,
 overviewZoomLabel:'Enlarge GE dishwasher parts diagram',
 overviewImage:photo('lower-spray-arm-diagram',2400,2700,'GE PDT715SYN2FS dishwasher parts diagram with the lower spray arm circled and a photo of the burned arm from this repair'),
 photos:[
  photo('lower-spray-arm-burned',1593,1600,'Lower spray arm of the GE dishwasher with its end melted and burned above the heating element'),
  photo('model-label',936,88,'Original GE dishwasher label cropped to show the model number'),
  photo('lower-spray-arm-tip',1600,1600,'Close view of the burned end of the lower spray arm, with holes through the plastic'),
  photo('new-lower-spray-arm',1593,1600,'New lower spray arm installed in the GE dishwasher with its spray holes facing up'),
  photo('new-lower-spray-arm-installed',1593,1600,'GE dishwasher tub with the new lower spray arm in place above the filter')
 ]
};

export function geSprayArmArticle(story,image,escapeHtml) {
 const figure = index => {
  const item=story.photos[index];
  const maxWidth=Math.min(item.width,520*item.width/item.height);
  const img=image(item,index!==0).replace('<img ','<img style="aspect-ratio:'+item.width+'/'+item.height+';object-fit:contain!important" ');
  return `<figure class="lg-fan-photo" style="--photo-max:${maxWidth}px"><a class="gallery-item" href="/${item.src}">${img}</a><figcaption>${escapeHtml(item.caption)}</figcaption></figure>`;
 };
 const row=(index,heading,paragraphs,right=false)=>
  `<section class="repair-story-section lg-fan-row${right?' lg-fan-row--right':''}">${figure(index)}<div class="lg-fan-copy"><h2>${heading}</h2>${paragraphs.map(text=>`<p>${text}</p>`).join('')}</div></section>`;

 return `<article class="case-body editorial-story">
 ${row(1,'GE PDT715SYN2FS Dishwasher: Model and Parts Diagram',[
  'The original appliance label identifies this dishwasher as the GE <strong>'+model+'</strong>. The parts diagram above is GE’s exploded view for this model.',
  'The lower spray arm is circled at callout 501. It sits at the bottom of the tub, above the pump and the filter. The round photo comes from this repair.'
 ])}
 ${row(0,'GE Dishwasher Leaking Water on the Floor in Carmel',[
  'A homeowner in <strong>Carmel, Indiana</strong>, called Alex Appliance Repair because water ran onto the floor while their GE dishwasher was running. The door was closed, but the water still got out.',
  'Inside the tub, the lower spray arm was damaged. One end of the arm was melted and burned. In the photo, that end sits right above the heating element, the metal loop around the bottom of the tub.'
 ],true)}
 ${row(2,'The Lower Spray Arm Was Melted and Burned',[
  'Up close, the damage is easy to see. The plastic at the end of the arm had softened and sunk, with dark burn marks and holes where the surface should be solid.',
  'A spray arm is hollow. The wash pump pushes water into it, and the water should leave only through the small nozzles. Our diagnosis on this dishwasher was that the lower spray arm needed to be replaced.'
 ])}
 <section class="repair-story-section">
 <h2>How a Damaged Spray Arm Can Make a Dishwasher Leak</h2>
 <p>The jets from the nozzles do two jobs: they wash the dishes and they make the arm spin. When an arm is cracked, melted or split, water can escape through the damage in a direction the dishwasher was not designed for. A strong stream aimed at the front of the tub can push past the door and end up on the floor.</p>
 <p>An arm that cannot turn freely can cause a similar problem, because it keeps spraying the same place. That is why a leak at the door does not always mean a bad door seal, and why it helps to look at the spray arms before replacing a gasket.</p>
 </section>
 ${row(3,'Replacing the Lower Spray Arm',[
  'We ordered a new lower spray arm for this model and installed it. In the photo, its spray holes face up, toward the dishes.',
  'The lower arm washes the dishes in the lower rack. Spray arms can look alike from one dishwasher to another, but the right one has to match the full model number.'
 ],true)}
 ${row(4,'Wash Cycle Test: The Leak Is Gone',[
  'With the new lower spray arm in place, we started a wash cycle and checked the dishwasher while it ran. The leak was gone.'
 ])}
 <section class="repair-story-section">
 <h2>Dishwasher Leaking From the Front: What to Check First</h2>
 <p>Turn the dishwasher off, let it cool and pull out the lower rack. Look for cracks, melted spots or an open seam on the lower spray arm, then turn it by hand. It should spin without touching dishes, the rack or the heating element.</p>
 <p>Tall items, or a utensil that has fallen to the bottom of the tub, can block the arm. If it looks good and turns freely, the water may come from somewhere else. We have traced other dishwasher leaks to a <a href="/repair-cases/ge-dishwasher-leak-repair-fishers-indiana.html">circulation pump seal on a GE in Fishers</a> and to a <a href="/repair-cases/mccordsville-kitchenaid-kdpe234gps0-dishwasher-float-gasket-leak.html">float gasket on a KitchenAid in McCordsville</a>.</p>
 <p>Until the cause is found, stop using the dishwasher. Even a small leak can damage the floor and the cabinets around it.</p>
 </section>
 <section class="repair-story-section">
 <h2>Questions About a GE Dishwasher Leaking on the Floor</h2>
 <h3>Why is my GE dishwasher leaking when the door is closed?</h3>
 <p>On this PDT715SYN2FS, the lower spray arm was melted and burned, and the leak was gone after the repair. A worn door gasket, a pump seal, a hose or the float can also leak, so the cause has to be confirmed on the appliance.</p>
 <h3>Can a bad spray arm cause a dishwasher to leak?</h3>
 <p>Yes. Water can shoot out through a crack or a melted hole and hit the door area instead of the dishes. An arm that is stuck in one position can do the same.</p>
 <h3>Why would a dishwasher spray arm melt?</h3>
 <p>Spray arms are plastic, and on many dishwashers the lower one turns close to the heating element. Contact with a hot element can melt it. It can happen when an arm is not seated properly or something pushes it down.</p>
 <h3>Can I run a dishwasher with a broken spray arm?</h3>
 <p>It is better not to. The dishes may not come out clean, and water can reach the floor. A broken arm can be replaced without replacing the dishwasher.</p>
 <h3>Do you repair GE dishwashers near Carmel?</h3>
 <p>Yes. We repair GE dishwashers in Carmel and also serve Fishers, Westfield, Noblesville, Zionsville, McCordsville and the north side of Indianapolis.</p>
 </section>
 <section class="repair-story-section">
 <h2>Book GE Dishwasher Repair in Carmel</h2>
 <p>Alex Appliance Repair provides <a href="/carmel/dishwasher-repair-services.html">dishwasher repair in Carmel, Indiana</a>, and service for other <a href="/brands/ge-appliance-repair.html">GE appliances</a>. When you schedule a visit, share the model from the label and tell us where the water appears and when in the cycle it starts.</p>
 <p><a href="tel:+14632488429">Call (463) 248-8429</a> or book online.</p>
 <a class="local-button" href="https://aleksappliancerepair.com/booking">Book dishwasher repair in Carmel</a>
 </section>
 </article>`;
}
