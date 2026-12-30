const base = 'images/repair-cases/electrolux-efme627-blower-wheel-fishers/';
const model = 'EFME627UTT1';
const photo = (name,width,height,caption) => ({src:base+name+'.webp',width,height,caption});

export const electroluxBlowerWheelStory = {
 slug:'fishers-electrolux-efme627utt1-dryer-not-heating-broken-blower-wheel',
 title:'Electrolux Dryer Blower Wheel Replacement',
 headline:'Electrolux Dryer Not Heating in Fishers, Indiana: Broken Blower Wheel Replaced',
 seoTitle:'Electrolux Dryer Not Heating | Blower Wheel Repair Fishers, IN',
 description:'Electrolux dryer not heating? See how we found and replaced a cracked blower wheel in an EFME627UTT1 dryer in Fishers, IN, and why it stops the heat.',
 summary:'A Fishers homeowner called because their Electrolux electric dryer was not heating. Alex Appliance Repair opened the dryer and found that the blower wheel, the fan that moves air through the drum, had cracked at its center and come loose on the motor shaft. We ordered a new blower wheel, installed it, put the dryer back together and checked it. The dryer now works properly.',
 city:'fishers',
 appliance:'dryer',
 published:'2026-12-30',
 modified:'2026-12-30',
 faqSchema:true,
 relatedSlugs:['carmel-electrolux-eimed60lt3-dryer-e64-heating-element','fishers-maytag-med5630hw2-dryer-not-heating-element-replacement','lg-dle3400w-dryer-thermostat-vent-repair-fishers-indiana'],
 editorialStylesheet:'lg-fan-noblesville',
 overviewEntries:[
  {label:'Location',value:'Fishers, Indiana'},
  {label:'Appliance',value:'Electrolux front-load electric dryer'},
  {label:'Model',value:model},
  {label:'Reported symptom',value:'Dryer not heating'},
  {label:'Finding',value:'Blower wheel cracked through the center and loose on the motor shaft'},
  {label:'Repair',value:'Replaced the blower wheel'},
  {label:'Result',value:'Checked after the repair: the dryer works properly'}
 ],
 enlargeOverviewImage:true,
 overviewZoomLabel:'Enlarge Electrolux dryer blower wheel parts diagram',
 overviewImage:photo('blower-wheel-diagram',2349,2462,'Electrolux EFME627UTT1 dryer parts diagram with the blower wheel circled and a photo of the new wheel from this repair'),
 photos:[
  photo('old-and-new-blower-wheel',1399,1600,'New Electrolux dryer blower wheel, front, and the old wheel with its broken center, behind it'),
  photo('model-label',1100,98,'Original Electrolux dryer label cropped to show the model number'),
  photo('electrolux-dryer',830,1600,'Electrolux front-load electric dryer on its pedestal at the Fishers service visit'),
  photo('dryer-opened-lint',1200,1600,'Electrolux dryer with the front off, showing the drum, the blower at the bottom right and lint in the base'),
  photo('lint-around-blower',1533,1600,'Heavy lint hanging from the blower housing inside the Electrolux dryer'),
  photo('cracked-wheel-in-housing',1600,1600,'Looking into the blower wheel: cracks run out from the hub at the center'),
  photo('cracked-blower-wheel-hub',1600,1600,'Close view of the cracked blower wheel hub with a gap around the metal insert on the motor shaft'),
  photo('metal-insert-on-motor-shaft',1546,1600,'Dryer motor with the metal insert of the old blower wheel still on the shaft'),
  photo('motor-shaft',1600,1600,'Threaded end of the dryer motor shaft after the old metal insert came off'),
  photo('old-blower-wheel',1321,1600,'Old Electrolux dryer blower wheel with the center broken out'),
  photo('blower-housing-empty',1472,1600,'Dryer blower housing with the motor shaft in the middle, before the new blower wheel goes on'),
  photo('dryer-back-in-place',1122,1600,'Electrolux dryer back together and in its place after the blower wheel replacement')
 ]
};

export function electroluxBlowerWheelArticle(story,image,escapeHtml) {
 const figure = (index,paired=false) => {
  const item=story.photos[index];
  const maxWidth=paired?480:Math.min(item.width,520*item.width/item.height);
  const img=image(item,index!==1).replace('<img ','<img style="aspect-ratio:'+item.width+'/'+item.height+';object-fit:contain!important" ');
  return `<figure class="lg-fan-photo" style="--photo-max:${maxWidth}px"><a class="gallery-item" href="/${item.src}">${img}</a><figcaption>${escapeHtml(item.caption)}</figcaption></figure>`;
 };
 const row=(index,heading,paragraphs,right=false)=>
  `<section class="repair-story-section lg-fan-row${right?' lg-fan-row--right':''}">${figure(index)}<div class="lg-fan-copy"><h2>${heading}</h2>${paragraphs.map(text=>`<p>${text}</p>`).join('')}</div></section>`;
 const pair=(a,b)=>`<div class="case-photo-grid lg-fan-pair">${figure(a,true)}${figure(b,true)}</div>`;

 return `<article class="case-body editorial-story">
 ${row(1,'Electrolux EFME627UTT1 Dryer: Model and Blower Wheel Diagram',[
  'The original label identifies this dryer as the Electrolux <strong>'+model+'</strong>, a front-load electric model. The diagram above is the blower section of the manufacturer’s exploded view for this model.',
  'The part circled at callout 9 is the <strong>blower wheel</strong>. People also call it the blower fan or the fan wheel. It sits inside the round blower housing, callout 10, and turns together with the motor. The round photo shows the new wheel from this repair.'
 ])}
 ${row(2,'The Call: Electrolux Dryer Not Heating in Fishers',[
  'A homeowner in <strong>Fishers, Indiana</strong>, called Alex Appliance Repair because their Electrolux dryer was not heating.',
  'With an electric dryer, most people think of the heating element first. It is a common cause, but it is not the only one. The heat also depends on air moving through the dryer, so we opened the machine and checked it before choosing any part.'
 ],true)}
 ${row(3,'Inside the Electrolux Dryer: Drum, Blower and Lint',[
  'With the front off, the drum and the blower are both in view. The blower is the round metal housing at the bottom right, just under the drum.',
  'There was a thick layer of lint across the base of the cabinet and more of it hanging from the blower. Lint burns easily, and it does not belong inside the cabinet, so this alone was a good reason to look closely at how the dryer was moving air.'
 ])}
 ${row(4,'Heavy Lint Around the Dryer Blower',[
  'The opening in this photo is where air is pulled out of the drum. The curved plastic blades inside are the blower wheel.',
  'From a distance the wheel looked whole. The damage was deeper, at the center, where the wheel is fixed to the motor shaft.'
 ],true)}
 <section class="repair-story-section"><h2>The Cause: A Cracked Blower Wheel Hub</h2>
 <p>These two photos look straight into the wheel. The plastic hub in the middle had split in more than one place, and the cracks ran out into the wheel itself.</p>
 ${pair(5,6)}
 <p>In the close view you can see a gap between the plastic and the metal insert on the shaft. There should be no gap at all. That tight fit is what makes the wheel turn with the motor. Once the hub cracks open, the shaft can keep spinning while the wheel slips, wobbles or lags behind.</p></section>
 <section class="repair-story-section"><h2>Why a Broken Blower Wheel Can Leave a Dryer With No Heat</h2>
 <p>A dryer needs two things at once: heat and moving air. The blower wheel pulls air across the heating element, through the wet clothes in the drum, and pushes it out through the vent.</p>
 <p>When the wheel is broken, that air slows down or stops, and two things follow:</p>
 <ul style="margin:0 0 20px;padding-left:22px;font-size:16px;line-height:1.9;color:#43516a">
 <li><strong>The heat does not reach the clothes.</strong> Even a good heating element cannot warm the drum if little air carries the heat there.</li>
 <li><strong>The safety parts switch the heat off.</strong> Without airflow, the area around the element gets too hot. A high-limit thermostat then cuts the power to the element, and a thermal fuse can open for good.</li>
 </ul>
 <p>From the outside it looks like a failed heating element. A new element would not have fixed this dryer, because the wheel would still not have been moving the air.</p></section>
 ${row(7,'Metal Insert Left Behind on the Motor Shaft',[
  'With the blower housing out of the way, the motor tells the rest of the story. The textured metal sleeve on the shaft is the insert from the old blower wheel. It stayed tight on the motor while the plastic around it let go.',
  'So the motor was able to turn, and the metal insert turned with it. What failed was the connection between that insert and the plastic wheel.'
 ])}
 ${row(8,'Checking the Dryer Motor Shaft',[
  'The old insert has to come off before a new wheel can go on. Here is the bare shaft, with the threads that hold the blower wheel at its end.',
  'This step matters. A new wheel has to thread on straight and sit all the way down. If it does not, it can wobble, rub on the housing and crack again.'
 ],true)}
 ${row(0,'Old and New Electrolux Blower Wheel Side by Side',[
  'We ordered a new blower wheel for this model. In the photo it is the clean one in front, with its metal insert set firmly in a solid hub.',
  'The old wheel is behind it. Its blades are still there, but the center that should hold it on the shaft is gone.'
 ])}
 ${row(9,'What the Old Blower Wheel Looked Like',[
  'With the wheel off the shaft, the damage is easy to see. The middle is broken open, and only a piece of the hub is left. Lint is also stuck to the blades.',
  'A wheel in this condition cannot be glued or tightened. It spins at motor speed, so it has to be balanced and solid. Replacement is the right repair.'
 ],true)}
 ${row(10,'Installing the New Blower Wheel',[
  'This is the blower housing with the end of the motor shaft in the middle, ready for the new wheel. The lint that covered this part of the base in the first photos is no longer there.',
  'The new blower wheel goes on the shaft inside this housing. The front plate closes over it, and then the drum and the front of the dryer go back on.'
 ])}
 ${row(11,'Result: The Electrolux Dryer Works Again',[
  'After the new blower wheel was in, we put the dryer back together and checked it. Everything works properly now.',
  'The part we replaced was the blower wheel. The homeowner called about heat, and the answer was in the fan that moves it.'
 ],true)}
 <section class="repair-story-section">
 <h2>Electrolux Dryer Not Heating: What You Can Check First</h2>
 <p>A few checks are safe to do yourself and need no tools:</p>
 <ol style="margin:0 0 20px;padding-left:22px;font-size:16px;line-height:1.9;color:#43516a">
 <li><strong>Check the cycle.</strong> Make sure the dryer is not on an air-only or no-heat setting.</li>
 <li><strong>Clean the lint screen.</strong> Do this before every load.</li>
 <li><strong>Feel the air at the outside vent.</strong> While the dryer runs, the flap should open and you should feel a strong stream of air. Weak air points to a blocked vent or a blower problem.</li>
 <li><strong>Listen.</strong> A rattle, a thump or a scraping sound from the lower part of the dryer can come from a loose blower wheel.</li>
 <li><strong>Check the breaker.</strong> An electric dryer uses two power legs. If one is off, the drum may turn with no heat.</li>
 </ol>
 <p>If the air is weak, or the dryer rattles or smells hot, stop using it and unplug it until it is checked. A dryer that cannot move air can overheat.</p>
 </section>
 <section class="repair-story-section">
 <h2>Questions About an Electrolux Dryer That Is Not Heating</h2>
 <h3>Why is my Electrolux dryer running but not heating?</h3>
 <p>Common causes are a failed heating element, an open thermal fuse or thermostat, a lost power leg at the breaker, a blocked vent or a broken blower wheel. On this EFME627UTT1 in Fishers, the blower wheel had cracked and come loose on the motor shaft.</p>
 <h3>Can a bad blower wheel cause a dryer not to heat?</h3>
 <p>Yes. The blower wheel moves the hot air into the drum. If it breaks, little heat reaches the clothes, and the safety thermostat can switch the heating element off because the air around it is too hot.</p>
 <h3>What are the signs of a broken dryer blower wheel?</h3>
 <p>Look for weak air at the outside vent, clothes that stay damp, little or no heat, and a rattling, thumping or scraping noise. The wheel is inside the dryer, so a sure answer comes only after the cabinet is opened.</p>
 <h3>Where is the blower wheel on an Electrolux EFME627UTT1 dryer?</h3>
 <p>It is behind the front of the dryer, low on the right side, inside a round metal housing under the drum. It is mounted directly on the motor shaft.</p>
 <h3>Is it safe to use a dryer with a broken blower wheel?</h3>
 <p>No. Without normal airflow the dryer can overheat, and lint can collect inside the cabinet. Stop using it and unplug it until the wheel is replaced.</p>
 <h3>Do you repair Electrolux dryers near Fishers?</h3>
 <p>Yes. We repair Electrolux dryers in Fishers and also serve Carmel, Noblesville, Westfield, Zionsville, McCordsville and the north side of Indianapolis.</p>
 </section>
 <section class="repair-story-section">
 <h2>Book Electrolux Dryer Repair in Fishers</h2>
 <p>Alex Appliance Repair provides <a href="/fishers/dryer-repair-services.html">dryer repair in Fishers, Indiana</a>, and service for other <a href="/brands/electrolux-appliance-repair.html">Electrolux appliances</a>. When you schedule a visit, share the model from the label inside the door and tell us whether the drum turns, whether there is any heat, and whether you hear a new noise.</p>
 <p>A dryer with no heat does not always need the same part. See an <a href="/repair-cases/carmel-electrolux-eimed60lt3-dryer-e64-heating-element.html">Electrolux dryer with an E64 code in Carmel</a> that needed a heating element, and an <a href="/repair-cases/lg-dle3400w-dryer-thermostat-vent-repair-fishers-indiana.html">LG dryer in Fishers</a> with a failed blower thermostat and a crushed vent.</p>
 <p><a href="tel:+14632488429">Call (463) 248-8429</a> or book online.</p>
 <a class="local-button" href="https://aleksappliancerepair.com/booking">Book dryer repair in Fishers</a>
 </section>
 </article>`;
}
