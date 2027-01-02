const base = 'images/repair-cases/whirlpool-shift-actuator-fishers/';
const photo = (name,width,height,caption) => ({src:base+name+'.webp',width,height,caption});

// The appliance label was not photographed. WTW4816FW is a match by control panel only,
// so the article always calls it the closest match and never the confirmed model.
export const whirlpoolShiftActuatorStory = {
 slug:'whirlpool-washer-grinding-noise-shift-actuator-repair-fishers-indiana',
 title:'Whirlpool Washer Shift Actuator Replacement',
 headline:'Whirlpool Washer Grinding Noise Near Fishers, Indiana: Shift Actuator Replaced',
 cardTitle:'Whirlpool Washer Making a Grinding Noise Near Fishers',
 seoTitle:'Whirlpool Washer Grinding Noise | Washer Repair Fishers, IN',
 description:'Whirlpool washer making a grinding noise? See how we found a broken shift actuator in a home near Fishers, IN, replaced it and tested the washer on spin and wash.',
 summary:'A homeowner near Fishers, Indiana, called because their Whirlpool top-load washer made a grinding noise when it was turned on. Alex Appliance Repair found that the shift actuator, the small motor that moves the clutch, had failed, so the clutch did not release far enough and its teeth were grinding. We replaced the actuator, put the washer back together, and tested it on spin and on a regular wash cycle. The noise is gone.',
 city:'fishers',
 // The job was next to Fishers, so the copy says "near Fishers", never "in Fishers".
 areaLabel:'Near Fishers, Indiana',
 appliance:'washer',
 published:'2027-01-02',
 modified:'2027-01-02',
 faqSchema:true,
 relatedSlugs:['fishers-whirlpool-wtw5057lw0-washer-not-spinning-capacitor-replacement','noblesville-maytag-mvw6200kw0-washer-stops-mid-cycle','carmel-lg-wt7400cv-washer-spins-but-wont-agitate'],
 editorialStylesheet:'lg-fan-noblesville',
 overviewEntries:[
  {label:'Location',value:'Near Fishers, Indiana'},
  {label:'Appliance',value:'Whirlpool high-efficiency top-load washer'},
  {label:'Closest model match',value:'WTW4816FW, by its control panel'},
  {label:'Reported symptom',value:'Grinding noise when the washer is turned on'},
  {label:'Finding',value:'Failed shift actuator: the clutch did not release far enough'},
  {label:'Repair',value:'Replaced the shift actuator'},
  {label:'Result',value:'Tested on spin and a regular wash cycle: no grinding noise'}
 ],
 enlargeOverviewImage:true,
 overviewZoomLabel:'Enlarge Whirlpool washer shift actuator parts diagram',
 overviewImage:photo('shift-actuator-diagram',2420,2210,'Whirlpool WTW4816FW gearcase, motor and pump diagram with the shift actuator circled and a photo of the actuator from this repair'),
 photos:[
  photo('whirlpool-washer',1447,1600,'Whirlpool top-load washer with a grinding noise at a service visit near Fishers, Indiana'),
  photo('control-panel',1600,547,'Whirlpool washer control panel with Soil Level, Wash Temp, Rinse Options and Water Level knobs'),
  photo('shift-actuator',1600,1159,'Shift actuator from this Whirlpool washer repair, in its box'),
  photo('actuator-motor-and-lever',800,1100,'The round motor of the shift actuator and the green lever that it moves'),
  photo('actuator-switch-and-spring',800,1100,'The other end of the shift actuator, with its switch block, wiring and spring'),
  photo('rinse-and-locked-lights',680,500,'Whirlpool washer running at the visit near Fishers, Indiana, with the Rinse and Locked lights on')
 ]
};

export function whirlpoolShiftActuatorArticle(story,image,escapeHtml) {
 const figure = (index,paired=false) => {
  const item=story.photos[index];
  const maxWidth=paired?480:Math.min(item.width,520*item.width/item.height);
  const img=image(item,index!==0).replace('<img ','<img style="aspect-ratio:'+item.width+'/'+item.height+';object-fit:contain!important" ');
  return `<figure class="lg-fan-photo" style="--photo-max:${maxWidth}px"><a class="gallery-item" href="/${item.src}">${img}</a><figcaption>${escapeHtml(item.caption)}</figcaption></figure>`;
 };
 const row=(index,heading,paragraphs,right=false)=>
  `<section class="repair-story-section lg-fan-row${right?' lg-fan-row--right':''}">${figure(index)}<div class="lg-fan-copy"><h2>${heading}</h2>${paragraphs.map(text=>`<p>${text}</p>`).join('')}</div></section>`;
 const pair=(a,b)=>`<div class="case-photo-grid lg-fan-pair">${figure(a,true)}${figure(b,true)}</div>`;
 const list='style="margin:0 0 20px;padding-left:22px;font-size:16px;line-height:1.9;color:#43516a"';

 return `<article class="case-body editorial-story">
 ${row(0,'The Call: A Whirlpool Washer With a Grinding Noise',[
  'A homeowner near <strong>Fishers, Indiana</strong>, told us that their Whirlpool washer made a <strong>grinding noise</strong> when it was turned on. It sounded like gears that do not mesh the way they should.',
  'A noise like that can come from several places under the tub: the clutch, the gearcase, the belt or the motor. So we checked where it came from before we chose any part.'
 ])}
 ${row(1,'Which Whirlpool Washer Is This?',[
  'This is a high-efficiency Whirlpool top loader with four small knobs, one large cycle dial and a row of progress lights.',
  'We did not photograph the model label during this repair. The control panel matches the <strong>Whirlpool WTW4816FW</strong>, with the same knobs, the same 12 cycles and the same lights. That makes it the closest match, not a confirmed model number, and the diagram above is the parts diagram for that model.'
 ],true)}
 <section class="repair-story-section"><h2>Where the Shift Actuator Sits in a Whirlpool Washer</h2>
 <p>The diagram above shows the drive parts under the washer tub. The circled part, callout 10, is the <strong>shift actuator</strong>. People also call it the clutch motor or the shift motor. The round photo shows the actuator from this repair.</p>
 <p>It bolts under the gearcase, callout 5, right next to the clutch and the drive pulley, callout 15. The drive motor is callout 7, and the belt is callout 9.</p></section>
 ${row(2,'The Diagnosis: A Failed Shift Actuator',[
  'We found that the shift actuator had failed. It no longer moved the clutch far enough, so the clutch did not fully release.',
  'The clutch has teeth. When it is only partly released, those teeth still touch each other while the washer turns, and they grind. That was the noise the homeowner heard.'
 ])}
 <section class="repair-story-section"><h2>What a Washer Shift Actuator Does</h2>
 <p>This type of washer uses one motor for two different jobs. The shift actuator is what switches between them:</p>
 <ul ${list}>
 <li><strong>Wash:</strong> the clutch is released, so the agitator moves the clothes and the basket is not driven.</li>
 <li><strong>Spin:</strong> the clutch is engaged, so the basket turns together with the agitator and throws the water out.</li>
 </ul>
 ${pair(3,4)}
 <p>Inside the actuator, a small electric motor turns slowly and moves a lever, the green part in the photo. The lever pushes the clutch from one position to the other. The switch block at the other end tells the control board which position the clutch is in.</p></section>
 <section class="repair-story-section"><h2>Why a Bad Shift Actuator Makes a Grinding Noise</h2>
 <p>The clutch works well in only two positions: fully released or fully engaged. A weak or broken actuator can leave it somewhere in between.</p>
 <p>Then the tips of the teeth catch and slip, again and again. From the outside it sounds like stripped gears, and it is easy to think that the whole gearcase is gone. In this washer the gearcase stayed. The part that moves the clutch was the one that had to be replaced.</p>
 <p>It is better not to wait with a noise like this. Teeth that keep grinding wear down, and then the clutch may need to be replaced too.</p></section>
 <section class="repair-story-section"><h2>Replacing the Shift Actuator</h2>
 <p>We removed the failed actuator, installed a new one and put the washer back together in reverse order.</p>
 <p>The shift actuator was the only part we replaced. The drive motor, the gearcase and the clutch are the ones that were already in the washer.</p></section>
 ${row(5,'Result: Tested on Spin and a Regular Wash Cycle',[
  'After the repair we ran the washer on <strong>spin</strong> first and then on a <strong>regular wash cycle</strong>. Those are the two jobs the actuator switches between, so both had to be checked.',
  'The grinding noise was gone, and the washer worked well in both. The homeowner was happy with the result.'
 ],true)}
 <section class="repair-story-section">
 <h2>Whirlpool Washer Grinding: What You Can Check First</h2>
 <p>These checks are safe and need no tools:</p>
 <ol ${list}>
 <li><strong>Notice when it happens.</strong> Listen for the noise during wash, drain and spin. Grinding at the start of wash or spin points to the clutch and the parts around it. A noise only while the water drains points to the pump.</li>
 <li><strong>Look inside the empty basket.</strong> Coins, hairpins and bra wires can scrape against the tub.</li>
 <li><strong>Run a small load.</strong> If the noise comes only with a big load, the washer may be overloaded or out of balance.</li>
 <li><strong>Record the sound.</strong> A short phone video helps us a lot before the visit.</li>
 </ol>
 <p>If the grinding is loud or getting worse, stop the washer and unplug it until it is checked. Do not reach under it or open the cabinet while it is plugged in.</p>
 </section>
 <section class="repair-story-section">
 <h2>Questions About a Whirlpool Washer Grinding Noise</h2>
 <h3>Why is my Whirlpool washer making a grinding noise?</h3>
 <p>Common causes on a top loader are a failed shift actuator, worn clutch teeth, a worn gearcase, a loose pulley or something small stuck in the drain pump. On this washer near Fishers, the shift actuator had failed and the clutch did not release far enough.</p>
 <h3>What is a shift actuator on a washing machine?</h3>
 <p>It is a small motor with a lever that moves the clutch between wash and spin. It sits under the tub, next to the clutch and the drive pulley. Some people call it the clutch motor.</p>
 <h3>What are the signs of a bad washer shift actuator?</h3>
 <p>Look for grinding or clicking when the washer starts to wash or spin, a basket that turns during the wash, a washer that does not spin or does not agitate, or a cycle that stops partway. Other parts can cause the same signs, so the washer has to be tested.</p>
 <h3>Does a grinding noise mean the transmission is bad?</h3>
 <p>Not always. A clutch that is not fully released can sound just like a bad gearcase. In this washer, replacing the shift actuator stopped the noise, and the gearcase stayed in place.</p>
 <h3>Can I keep using a washer that grinds?</h3>
 <p>It is better to stop. Every load can wear the clutch teeth a little more, and a small repair can turn into a bigger one.</p>
 <h3>Do you repair noisy Whirlpool washers in Fishers?</h3>
 <p>Yes. We repair Whirlpool washers in Fishers, and we also serve Carmel, Noblesville, Westfield, Zionsville, McCordsville and the north side of Indianapolis.</p>
 </section>
 <section class="repair-story-section">
 <h2>Book Whirlpool Washer Repair in Fishers</h2>
 <p>Alex Appliance Repair provides <a href="/fishers/washer-repair-services.html">washer repair in Fishers, Indiana</a>, for top-load and front-load machines. When you schedule a visit, share the model number from the label under the lid and tell us when you hear the noise: during wash, drain or spin.</p>
 <p>Different washer problems can look alike. See a <a href="/repair-cases/fishers-whirlpool-wtw5057lw0-washer-not-spinning-capacitor-replacement.html">Whirlpool washer in Fishers that would not spin or agitate</a> because of a failed capacitor, and an <a href="/repair-cases/carmel-lg-wt7400cv-washer-spins-but-wont-agitate.html">LG top loader in Carmel that spun but would not wash</a>.</p>
 <p><a href="tel:+14632488429">Call (463) 248-8429</a> or book online.</p>
 <a class="local-button" href="https://aleksappliancerepair.com/booking">Book washer repair in Fishers</a>
 </section>
 </article>`;
}
