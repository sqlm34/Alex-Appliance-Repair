const base = 'images/repair-cases/samsung-dv42h5200ef-carmel/';
const model = 'DV42H5200EF/A3';
const photo = (name,width,height,caption) => ({src:base+name+'.webp',width,height,caption});

export const samsungNoHeatFuseStory = {
 slug:'carmel-samsung-dv42h5200ef-dryer-runs-but-no-heat-thermal-fuse',
 title:'Samsung Dryer Heating Element, Thermal Fuse and Idler Pulley Replacement',
 headline:'Samsung Dryer Runs But No Heat in Carmel, Indiana: Broken Element and Thermal Fuse Replaced',
 cardTitle:'Samsung Dryer Runs But No Heat in Carmel: Element, Thermal Fuse and Idler Pulley',
 seoTitle:'Samsung Dryer Runs But No Heat | DV42H5200EF, Carmel IN',
 description:'Samsung dryer turns on but won’t heat or dry clothes? This DV42H5200EF/A3 in Carmel, IN heats again with a new element, thermal fuse and idler pulley.',
 summary:'A Samsung electric dryer in Carmel turned on and ran, but it did not heat and the clothes stayed wet. Alex Appliance Repair opened the dryer, found a broken heating element and replaced it together with the thermal fuse and the idler pulley. The inside of the dryer, full of lint and small debris, was cleaned before it went back together. After the repair the dryer heats again.',
 city:'carmel',
 appliance:'dryer',
 published:'2027-01-02',
 modified:'2027-01-02',
 faqSchema:true,
 relatedSlugs:['carmel-samsung-dve50r5200w-dryer-heating-element-rollers-idler-repair','carmel-samsung-dve45t3200w-dryer-heating-element-idler-pulley-replacement','fishers-electrolux-efme627utt1-dryer-not-heating-broken-blower-wheel'],
 editorialStylesheet:'lg-fan-noblesville',
 overviewEntries:[
  {label:'Location',value:'Carmel, Indiana'},
  {label:'Appliance',value:'Samsung front-load electric dryer'},
  {label:'Model',value:model},
  {label:'Reported symptom',value:'Dryer turns on but does not heat or dry clothes'},
  {label:'Finding',value:'Heating element coil broken, scorched lint in the heater housing'},
  {label:'Parts replaced',value:'Heating element, thermal fuse and idler pulley'},
  {label:'Cleaning',value:'Lint and debris removed from inside the dryer'},
  {label:'Result',value:'The dryer heats again'}
 ],
 overviewImages:[
  photo('heater-diagram',2150,2002,'Samsung DV42H5200EF/A3 heater parts diagram with the heating element and the thermal fuse circled and photos from this repair'),
  photo('idler-pulley-diagram',2570,1410,'Samsung DV42H5200EF/A3 motor and blower parts diagram with the idler pulley circled and a reference picture of the part')
 ],
 photos:[
  photo('samsung-dryer',1291,1600,'Samsung DV42H5200EF/A3 front-load electric dryer at the Carmel service visit'),
  photo('model-label',1020,126,'Original Samsung dryer label cropped to show the model number'),
  photo('old-heating-element',1250,1600,'Old Samsung heating element in its open housing, with a broken coil and scorched lint at the lower end'),
  photo('broken-heating-coil',1600,1600,'Close view of the old heating coil: stretched, out of its ceramic holders and broken'),
  photo('dryer-inside-before',1200,1600,'Inside the Samsung dryer with the drum out: lint and debris across the base, before cleaning'),
  photo('lint-and-debris',882,1070,'Lint, crayon pieces and a coin on the floor of the dryer cabinet'),
  photo('new-heating-element',1600,1600,'New Samsung dryer heating element in the cleaned housing, with the thermal fuse and the high-limit thermostat on its side'),
  photo('dryer-drum-out',1600,1342,'Samsung dryer drum and drive belt out of the cabinet during the repair'),
  photo('dryer-inside-after',1200,1600,'The same dryer base, motor and blower after the lint was cleaned out'),
  photo('clean-base-heater-outlet',1329,1600,'Clean cabinet base and the round opening where hot air enters the drum'),
  photo('clean-lint-duct',1020,1600,'Lint duct of the Samsung dryer after cleaning'),
  photo('dryer-reassembly',1233,1600,'Samsung dryer going back together with the drum, belt and front support in place'),
  photo('drum-and-front-bulkhead',1226,1600,'Front view of the drum and the blower before the front panel goes back on')
 ]
};

export function samsungNoHeatFuseArticle(story,image,escapeHtml) {
 const figure = (index,paired=false) => {
  const item=story.photos[index];
  const maxWidth=paired?480:Math.min(item.width,520*item.width/item.height);
  const img=image(item,index!==1).replace('<img ','<img style="aspect-ratio:'+item.width+'/'+item.height+';object-fit:contain!important" ');
  return `<figure class="lg-fan-photo" style="--photo-max:${maxWidth}px"><a class="gallery-item" href="/${item.src}">${img}</a><figcaption>${escapeHtml(item.caption)}</figcaption></figure>`;
 };
 const row=(index,heading,paragraphs,right=false)=>
  `<section class="repair-story-section lg-fan-row${right?' lg-fan-row--right':''}">${figure(index)}<div class="lg-fan-copy"><h2>${heading}</h2>${paragraphs.map(text=>`<p>${text}</p>`).join('')}</div></section>`;
 const pair=(a,b)=>`<div class="case-photo-grid lg-fan-pair">${figure(a,true)}${figure(b,true)}</div>`;
 const list='style="margin:0 0 20px;padding-left:22px;font-size:16px;line-height:1.9;color:#43516a"';

 return `<article class="case-body editorial-story">
 ${row(1,'Samsung DV42H5200EF/A3 Dryer: Model and Parts Diagrams',[
  'The original label identifies this dryer as the Samsung <strong>'+model+'</strong>, a front-load electric model. The two diagrams above come from the parts sheets for this exact model.',
  'On the heater sheet, callout 3 is the <strong>heating element</strong> and callout 4 is the <strong>thermal fuse</strong>, also called the thermal cut-off. On the motor sheet, callout 2-8-7 is the <strong>idler pulley</strong> with its bracket. These are the three parts we replaced.'
 ])}
 ${row(0,'The Complaint: Samsung Dryer Turns On but Does Not Dry Clothes',[
  'A homeowner in <strong>Carmel, Indiana</strong>, contacted Alex Appliance Repair about a Samsung dryer that turned on and ran but gave no heat. The load came out wet.',
  'When a dryer runs, the motor and the controls are doing their job. That moves the search to the heating side: the element, the safety parts mounted next to it, the power supply and the airflow.'
 ],true)}
 ${row(2,'What We Found: A Broken Samsung Dryer Heating Element',[
  'The heating element sits in a long metal housing. Here the housing is open and the old element is still inside. Its coil has come apart, and loose ends hang away from the plate.',
  'The dark patch at the lower end is lint that had collected in the housing and scorched. Lint does not belong near a hot coil, so the housing needed cleaning as well as a new element.'
 ])}
 ${row(3,'Why a Broken Coil Means No Heat at All',[
  'The coil is one long wire. Electricity has to travel through all of it before it can glow and warm the air. One break is enough to stop the heat completely.',
  'In the close view the coil is stretched, twisted and out of its white ceramic holders. A coil in this condition cannot be safely joined or bent back into place. The whole element is replaced.'
 ],true)}
 <section class="repair-story-section"><h2>Lint and Debris Inside the Dryer Cabinet</h2>
 <p>With the drum out, the base of the dryer was covered with lint. In the lint were pieces of crayon, a coin and other small items that had worked their way out of the laundry.</p>
 ${pair(4,5)}
 <p>None of this can be seen from the outside, even in a home where the lint screen is cleaned after every load. Lint around the motor, the blower and the heater holds heat in and slows the air down. It can also catch fire, so we clean it out while the dryer is open.</p></section>
 ${row(6,'New Heating Element and Thermal Fuse',[
  'The new element went into the same housing after the scorched lint was removed. The coil is even along its full length and held by every ceramic support.',
  'Two small parts are mounted on the side of the housing. The black one is the high-limit thermostat. The white one, farther along, is the <strong>thermal fuse</strong>. We replaced the fuse together with the element.'
 ])}
 <section class="repair-story-section"><h2>What the Thermal Fuse Does on a Samsung Dryer</h2>
 <p>The thermal fuse on the heater housing is a safety part. If the heater gets too hot, the fuse opens and cuts the power to the element. On this type of Samsung dryer the drum can still turn after that, so the dryer looks normal but stays cold.</p>
 <p>It works differently from the thermostat beside it:</p>
 <ul ${list}>
 <li><strong>High-limit thermostat.</strong> Switches the heat off when it is too hot, then back on after it cools down.</li>
 <li><strong>Thermal fuse.</strong> Opens once and does not reset. After that it has to be replaced.</li>
 </ul>
 <p>A new fuse on its own is not always the full repair. If the element is broken, or lint is blocking the air, the dryer can lose its heat again. That is why we look at the element, the fuse and the airflow together.</p></section>
 ${row(7,'Replacing the Idler Pulley While the Drum Was Out',[
  'The idler pulley keeps the drum belt tight so that the motor can turn the drum. It sits low in the cabinet next to the motor, and the drum has to come out to reach it.',
  'The pulley does not make heat, and it was not the reason the clothes stayed wet. It is a part that wears with every load, and we replaced it during this repair while the drum and the belt were already out.'
 ],true)}
 <section class="repair-story-section"><h2>Samsung Dryer Cleaned Inside: Base, Blower and Ducts</h2>
 <p>Here is the same base after cleaning. The motor, the blower housing and the exhaust pipe are clear, and the metal floor is visible again.</p>
 ${pair(8,9)}
 <p>We also cleaned the lint duct, the channel that carries air from the lint screen down to the blower. A dryer needs free airflow here, because moving air is what carries the moisture out of the clothes and keeps the heater at a safe temperature.</p></section>
 ${row(10,'The Lint Duct After Cleaning',[
  'The wide curved opening takes air from the lint screen. The round opening sends it into the blower. Lint that gets past the screen passes through this duct first.',
  'This is internal cleaning. The vent pipe that runs through the house to the outside is separate, and it should be kept clear too.'
 ])}
 <section class="repair-story-section"><h2>Putting the Samsung Dryer Back Together</h2>
 <p>With the new parts in and the inside clean, the drum went back onto its rollers and the belt was fitted around it. The front support, the front panel and the top close the cabinet.</p>
 ${pair(11,12)}
 <p>The repair came to three parts and a full internal cleaning: a new heating element, a new thermal fuse and a new idler pulley. After the repair the dryer <strong>heats again</strong>.</p></section>
 <section class="repair-story-section">
 <h2>Samsung Dryer Runs but No Heat: What You Can Check First</h2>
 <p>These checks are safe to do yourself and need no tools:</p>
 <ol ${list}>
 <li><strong>Check the cycle.</strong> Air Fluff runs without heat. Try Time Dry on a higher temperature.</li>
 <li><strong>Check the breaker.</strong> An electric dryer uses two power legs. If one is off, the drum can turn with no heat. Switch the dryer breaker fully off and then on, once.</li>
 <li><strong>Clean the lint screen.</strong> Do this before every load.</li>
 <li><strong>Feel the air at the outside vent.</strong> The flap should open and the stream should be strong. Weak air points to a blocked vent.</li>
 <li><strong>Empty pockets before washing.</strong> Coins, crayons and small toys can end up inside the dryer.</li>
 </ol>
 <p>If there is still no heat, the next step is testing the element and the thermal fuse inside the cabinet, where there is 240-volt wiring. Unplug the dryer and call a technician. If it smells hot or scorched, stop using it right away.</p>
 </section>
 <section class="repair-story-section">
 <h2>Questions About a Samsung Dryer That Runs but Does Not Heat</h2>
 <h3>Why does my Samsung dryer turn on but not heat?</h3>
 <p>Common causes are a broken heating element, an open thermal fuse, a failed thermostat, a lost power leg at the breaker or blocked airflow. On this DV42H5200EF/A3 in Carmel the heating element coil was broken. With the element and the thermal fuse replaced, it heats again.</p>
 <h3>Where is the thermal fuse on a Samsung DV42H5200EF dryer?</h3>
 <p>It is on the side of the metal heater housing inside the cabinet, farther along than the high-limit thermostat. The front of the dryer has to come off to reach it.</p>
 <h3>Will a Samsung dryer still run with a blown thermal fuse?</h3>
 <p>It can. When the fuse on the heater housing opens, it cuts the power to the heating element, while the drum can still turn. The dryer runs, but the clothes stay wet.</p>
 <h3>Should the thermal fuse be replaced with the heating element?</h3>
 <p>It depends on what the technician finds. The fuse works once and sits right beside the element, so it is checked every time the heater is open. In this repair both were replaced.</p>
 <h3>Why is there so much lint inside my dryer when I clean the screen?</h3>
 <p>Some lint slips past the screen and the drum seals and settles in the cabinet. It builds up over the years around the motor, the blower and the heater, and it can only be removed with the dryer open.</p>
 <h3>Do you repair Samsung dryers near Carmel?</h3>
 <p>Yes. We repair Samsung dryers in Carmel and also serve Fishers, Westfield, Noblesville, Zionsville, McCordsville and the north side of Indianapolis.</p>
 </section>
 <section class="repair-story-section">
 <h2>Book Samsung Dryer Repair in Carmel</h2>
 <p>Alex Appliance Repair provides <a href="/carmel/dryer-repair-services.html">dryer repair in Carmel, Indiana</a>, and service for other <a href="/brands/samsung-appliance-repair.html">Samsung appliances</a>. When you schedule a visit, share the model from the label inside the door and tell us whether the drum turns and whether you feel any heat at all.</p>
 <p>No heat does not always come down to the same parts. See a <a href="/repair-cases/carmel-samsung-dve50r5200w-dryer-heating-element-rollers-idler-repair.html">Samsung DVE50R5200W in Carmel</a> that also needed drum rollers, and an <a href="/repair-cases/fishers-electrolux-efme627utt1-dryer-not-heating-broken-blower-wheel.html">Electrolux dryer in Fishers</a> where the cause was a broken blower wheel.</p>
 <p><a href="tel:+14632488429">Call (463) 248-8429</a> or book online.</p>
 <a class="local-button" href="https://aleksappliancerepair.com/booking">Book dryer repair in Carmel</a>
 </section>
 </article>`;
}
