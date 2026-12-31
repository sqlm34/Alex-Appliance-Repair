const base = 'images/repair-cases/maytag-mdb4949skz0-fishers/';
const model = 'MDB4949SKZ0';
const photo = (name,width,height,caption) => ({src:base+name+'.webp',width,height,caption});

export const maytagWontStartStory = {
 slug:'fishers-maytag-mdb4949skz0-dishwasher-wont-start-keeps-draining',
 title:'Maytag Dishwasher Won’t Start and Keeps Draining: Float Switch, Control Board and Pump',
 headline:'Maytag Dishwasher Won’t Start and Keeps Draining in Fishers, Indiana: 3 Failed Parts',
 seoTitle:'Maytag Dishwasher Won’t Start, Keeps Draining | Fishers, IN',
 description:'Maytag dishwasher won’t start, keeps draining and shows an error? See how we fixed an MDB4949SKZ0 in Fishers, IN: float switch, control board and pump.',
 summary:'A Fishers homeowner called because their Maytag dishwasher would not start any cycle. The drain pump came on first, then an error appeared. Alex Appliance Repair replaced the float switch, the electronic control board and a jammed circulation pump. All cycles were checked after the repair and work well.',
 city:'fishers',
 appliance:'dishwasher',
 published:'2026-12-31',
 modified:'2026-12-31',
 faqSchema:true,
 relatedSlugs:['ge-dishwasher-leak-repair-fishers-indiana','westfield-bosch-shp78cm6n-dishwasher-noise-circulation-pump-repair','noblesville-kitchenaid-kdtm404kps0-dishwasher-not-cleaning'],
 editorialStylesheet:'lg-fan-noblesville',
 overviewEntries:[
  {label:'Location',value:'Fishers, Indiana'},
  {label:'Appliance',value:'Maytag built-in dishwasher'},
  {label:'Model',value:model},
  {label:'Reported symptom',value:'No cycle starts; the drain pump comes on first, then an error appears'},
  {label:'Findings',value:'Float switch and control board needed replacement; circulation pump jammed'},
  {label:'Repair',value:'Replaced the float switch, the electronic control board and the complete circulation pump'},
  {label:'Result',value:'All cycles checked and working well'}
 ],
 overviewImages:[
  photo('circulation-pump-diagram',2480,3060,'Maytag MDB4949SKZ0 pump parts diagram with the circulation pump circled and a photo of the new pump from this repair'),
  photo('float-switch-diagram',2480,2820,'Maytag MDB4949SKZ0 tub and frame parts diagram with the float switch circled and a photo of it in the drip tray'),
  photo('control-board-diagram',2480,2580,'Maytag MDB4949SKZ0 door parts diagram with the electronic control board circled and a photo of the board')
 ],
 photos:[
  photo('maytag-dishwasher-new-pump',1398,1600,'Maytag dishwasher on its side in a Fishers kitchen, with the new circulation pump on the floor beside it'),
  photo('model-label',492,118,'Original Maytag dishwasher label cropped to show the model number'),
  photo('dishwasher-door-control',1600,1554,'Maytag dishwasher with the outer door panel off, showing the control board at the bottom of the door'),
  photo('float-switch-drip-tray',540,540,'Float switch, the clear round part with orange wires, in the drip tray under the Maytag dishwasher'),
  photo('electronic-control-board',1418,1600,'Electronic control board and its wiring inside the Maytag dishwasher door'),
  photo('dishwasher-pulled-out',1479,1600,'Maytag dishwasher pulled out of the cabinet to reach the parts underneath'),
  photo('old-circulation-pump',1374,1600,'Original circulation pump under the Maytag dishwasher before it was removed'),
  photo('chewed-pump-mesh',1600,1600,'Looking into the removed circulation pump: the fine metal mesh is torn and folded'),
  photo('removed-circulation-pump',999,1600,'Original Maytag circulation pump after removal, with the damaged mesh visible in the opening'),
  photo('new-circulation-pump',1374,1600,'New circulation pump fitted under the Maytag dishwasher during the repair')
 ]
};

export function maytagWontStartArticle(story,image,escapeHtml) {
 const figure = (index,uniform=false) => {
  const item=story.photos[index];
  const maxWidth=uniform?520:Math.min(item.width,520*item.width/item.height);
  const style=uniform?'aspect-ratio:3/4;object-fit:cover!important':'aspect-ratio:'+item.width+'/'+item.height+';object-fit:contain!important';
  const img=image(item,index!==0).replace('<img ','<img style="'+style+'" ');
  return `<figure class="lg-fan-photo" style="--photo-max:${maxWidth}px"><a class="gallery-item" href="/${item.src}">${img}</a><figcaption>${escapeHtml(item.caption)}</figcaption></figure>`;
 };
 const row=(index,heading,paragraphs,right=false)=>
  `<section class="repair-story-section lg-fan-row${right?' lg-fan-row--right':''}">${figure(index)}<div class="lg-fan-copy"><h2>${heading}</h2>${paragraphs.map(text=>`<p>${text}</p>`).join('')}</div></section>`;

 const pair=(left,right)=>`<div class="case-photo-grid lg-fan-pair">${figure(left,true)}${figure(right,true)}</div>`;

 return `<article class="case-body editorial-story">
 ${row(1,'Maytag MDB4949SKZ0 Dishwasher: Model and Parts Diagrams',[
  'The original appliance label identifies this dishwasher as the Maytag <strong>'+model+'</strong>. The three diagrams above are the exploded parts views for this exact model.',
  'Each replaced part is circled: the circulation pump at callout 1, the float switch at callout 13 and the electronic control board at callout 6. The round photos come from this repair.'
 ])}
 ${row(0,'Maytag Dishwasher Won’t Start Any Cycle in Fishers',[
  'A homeowner in <strong>Fishers, Indiana</strong>, called Alex Appliance Repair because their Maytag dishwasher would not start. It did not matter which cycle they picked.',
  'Every time, the drain pump came on first, as if the dishwasher had gone into an emergency mode. Then it showed an error and no wash began.',
  'We tested the dishwasher at the home and found not one but three problems.'
 ],true)}
 ${row(3,'Problem 1: The Float Switch That Keeps the Drain Pump Running',[
  'The float switch sits in the drip tray under the tub. Its job is to catch a leak. If water collects in the tray, the float rises and the switch warns the control board.',
  'The dishwasher then runs the drain pump and will not start a cycle. A faulty float switch can cause the same behavior. Our diagnosis was that this one needed to be replaced.'
 ])}
 ${row(2,'Problem 2: The Electronic Control Board in the Door',[
  'With the outer door panel off, the control board is at the bottom of the door. It reads the switches and sensors and decides when to fill, wash, heat and drain.',
  'Testing showed that this board had to be replaced too. That is why we diagnose before ordering parts: with only a new float switch, this dishwasher would still have had a bad board.'
 ],true)}
 ${row(4,'Replacing the Maytag Dishwasher Control Board',[
  'Several groups of wires plug into the board, for the door, the pumps, the water valve and the sensors. Each one has to go back to its own place.',
  'The board also has to match the full model number. Boards that look the same can be made for different dishwashers.'
 ])}
 ${row(7,'Problem 3: A Jammed Circulation Pump With a Chewed Mesh',[
  'The third problem was inside the circulation pump, the pump that pushes water through the spray arms. Something had got into it, and the pump was stuck.',
  'Inside the pump housing, next to the impeller, there is a fine metal mesh. The impeller had chewed it up. In the photo, the mesh is torn and folded.'
 ],true)}
 <section class="repair-story-section">
 <h2>Pulling Out the Dishwasher to Reach the Pump</h2>
 <p>On this model the circulation pump is under the tub. We pulled the dishwasher out of the cabinet and laid it on its side, with towels to protect the floor. From below, the pump, its hoses, the drain pump and the drip tray are all in reach.</p>
 ${pair(5,6)}
 </section>
 <section class="repair-story-section">
 <h2>New Maytag Dishwasher Circulation Pump Installed</h2>
 <p>We ordered the parts and came back when they arrived. The pump was replaced as a complete new unit, because the damage was inside the old one. The new float switch and the new control board went in as well, and the dishwasher was put back together.</p>
 ${pair(8,9)}
 </section>
 <section class="repair-story-section">
 <h2>Test After the Repair: All Cycles Work</h2>
 <p>With all three parts replaced, we started the dishwasher and checked its cycles. They start and run as they should, and every cycle works well.</p>
 </section>
 <section class="repair-story-section">
 <h2>Dishwasher Won’t Start and the Drain Pump Keeps Running: What to Check</h2>
 <p>First, write down the error code or the way the lights blink. Then look at the floor around the dishwasher and, if you can do it safely, under the front edge. Water there means there may be a real leak, and the dishwasher is trying to protect your kitchen.</p>
 <p>Turn the dishwasher off at the breaker for a few minutes and try again. If the drain pump comes back on and no cycle starts, stop there. Running it again and again will not clear a stuck float switch, a bad control board or a jammed pump.</p>
 <p>Between visits, keep the filter clean and check the bottom of the tub for broken glass, labels, seeds and bits of plastic. Small pieces that get past the filter can reach a pump. We have also repaired a <a href="/repair-cases/westfield-bosch-shp78cm6n-dishwasher-noise-circulation-pump-repair.html">noisy circulation pump on a Bosch in Westfield</a> and a <a href="/repair-cases/ge-dishwasher-leak-repair-fishers-indiana.html">leaking pump seal on a GE in Fishers</a>.</p>
 </section>
 <section class="repair-story-section">
 <h2>Questions About a Maytag Dishwasher That Won’t Start</h2>
 <h3>Why won’t my Maytag dishwasher start a cycle?</h3>
 <p>On this MDB4949SKZ0, the float switch and the control board had to be replaced, and the circulation pump was jammed. A door latch, a blown fuse or the power supply can also stop a dishwasher from starting, so the cause has to be confirmed by testing.</p>
 <h3>Why does my dishwasher drain pump run constantly?</h3>
 <p>Most often the dishwasher believes there is water in the drip tray. That can be a real leak or a float switch that is stuck or has failed. A bad control board can keep the drain pump on too.</p>
 <h3>What does error code F8E4 mean on a Maytag dishwasher?</h3>
 <p>It points to the drip tray and the float switch under the dishwasher. The dishwasher starts to drain and will not run a cycle. A code shows where to start testing; it does not name the failed part by itself.</p>
 <h3>Can a jammed circulation pump be repaired?</h3>
 <p>Sometimes a loose object can be removed. On this dishwasher the mesh inside the pump was already torn, so we installed a complete new pump.</p>
 <h3>Do you repair Maytag dishwashers in Fishers?</h3>
 <p>Yes. We repair Maytag dishwashers in Fishers and also serve Carmel, Noblesville, Westfield, Zionsville, McCordsville and the north side of Indianapolis.</p>
 </section>
 <section class="repair-story-section">
 <h2>Book Maytag Dishwasher Repair in Fishers</h2>
 <p>Alex Appliance Repair provides <a href="/fishers/dishwasher-repair-services.html">dishwasher repair in Fishers, Indiana</a>, and service for other <a href="/fishers/maytag-appliance-repair.html">Maytag appliances in Fishers</a>. When you schedule a visit, share the model from the label, the error on the display and what the dishwasher does when you press Start.</p>
 <p><a href="tel:+14632488429">Call (463) 248-8429</a> or book online.</p>
 <a class="local-button" href="https://aleksappliancerepair.com/booking">Book dishwasher repair in Fishers</a>
 </section>
 </article>`;
}
