const base = 'images/repair-cases/whirlpool-wsz57l18dm00-defrost-carmel/';
const model = 'WSZ57L18DM00';
const photo = (name,width,height,caption) => ({src:base+name+'.webp',width,height,caption});

export const whirlpoolFreezerDefrostStory = {
 slug:'carmel-whirlpool-wsz57l18dm00-freezer-not-cooling-iced-evaporator',
 title:'Whirlpool Freezer Defrost Heater and Thermistor Replacement',
 headline:'Whirlpool Freezer Not Cooling Enough in Carmel, Indiana: Iced-Over Evaporator Coil',
 seoTitle:'Whirlpool Freezer Not Cooling, Frost Buildup | Carmel, IN',
 description:'Whirlpool upright freezer not cooling, with frost on the back wall? See how we fixed the iced-over evaporator in a WSZ57L18DM00 freezer in Carmel, IN.',
 summary:'A Carmel homeowner called because their Whirlpool upright freezer was not cooling enough and the temperature inside was above normal. Alex Appliance Repair found the evaporator coil covered in ice and snow, so cold air could not circulate. The evaporator thermistor and the defrost heating element were replaced, and the freezer is working again.',
 city:'carmel',
 appliance:'freezer',
 published:'2026-12-21',
 modified:'2026-12-23',
 faqSchema:true,
 relatedSlugs:['carmel-cafe-cve28dp2njs1-freezer-drain','carmel-frozen-evaporator-defrost','carmel-cafe-freezer-making-noise-fan-thermistor-repair'],
 editorialStylesheet:'lg-fan-noblesville',
 enlargeOverviewImage:true,
 overviewZoomLabel:'Enlarge Whirlpool freezer parts diagram',
 overviewEntries:[
  {label:'Location',value:'Carmel, Indiana'},
  {label:'Appliance',value:'Whirlpool upright freezer'},
  {label:'Model',value:model},
  {label:'Reported symptom',value:'Freezer not cooling enough, temperature above normal'},
  {label:'Finding',value:'Evaporator coil iced over and packed with snow, with no air circulation through it'},
  {label:'Repair',value:'Replaced the evaporator thermistor and the defrost heating element'},
  {label:'Result',value:'Freezer working'}
 ],
 overviewImage:photo('defrost-diagram',2560,2670,'Whirlpool WSZ57L18DM00 freezer parts diagram with the defrost heater and the evaporator thermistor circled and photos of the heater and the old and new thermistors'),
 photos:[
  photo('evaporator-iced',1600,1118,'Evaporator coil of the Whirlpool freezer covered in ice and snow'),
  photo('model-label',540,51,'Original Whirlpool freezer label cropped to show the model number'),
  photo('thermometer',650,680,'Thermometer inside the Whirlpool freezer reading in the mid 20s °F'),
  photo('panel-frost',1200,1600,'Frost on the inner back panel that covers the evaporator'),
  photo('evaporator-ice-left',1288,1600,'Left side of the coil, where snow had buried the tubing'),
  photo('evaporator-ice-right',1288,1600,'Right side of the coil, with ice between the fins'),
  photo('evaporator-clear',1329,1600,'The same evaporator coil with the ice cleared'),
  photo('evaporator-clear-left',1329,1600,'Left side of the coil with the ice cleared'),
  photo('thermistor-in-place',1200,1600,'Original thermistor clipped to the evaporator tubing'),
  photo('thermistor-old-new',1200,1600,'Old evaporator thermistor, top, and the new one, bottom'),
  photo('defrost-heater',1200,1600,'Defrost heating element for the Whirlpool freezer')
 ]
};

export function whirlpoolFreezerDefrostArticle(story,image,escapeHtml) {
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
 ${row(1,'Whirlpool WSZ57L18DM00 Freezer: Model and Parts Diagram',[
  'The original appliance label identifies this upright freezer as the Whirlpool <strong>'+model+'</strong>. The parts diagram above is Whirlpool’s exploded view of the cooling unit for this model.',
  'On the diagram, the defrost heater is circled at callout 5 and the evaporator thermistor is circled at callout 9. The inset photos show the heater and the old and new thermistors from this repair.'
 ])}
 ${row(2,'Whirlpool Freezer Not Cooling Enough in Carmel',[
  'A homeowner in <strong>Carmel, Indiana</strong>, called Alex Appliance Repair because their Whirlpool freezer was not cooling enough. The temperature inside was higher than it should be.',
  'A home freezer is normally kept at about 0 °F. The thermometer inside this one was reading in the mid 20s, so the food was not being held at a proper freezer temperature.'
 ],true)}
 ${row(3,'Frost on the Back Wall of the Freezer',[
  'The evaporator coil sits behind the back panel at the bottom of the freezer. On this freezer, frost had formed on the panel itself.',
  'Frost in that spot is a reason to look at the coil behind it, so our technician removed the panel.'
 ])}
 <section class="repair-story-section">
 <h2>Frozen Evaporator Coil Packed With Ice</h2>
 <p>Behind the panel, the evaporator coil was iced over and covered in snow. The photos show both sides of the coil as it was found.</p>
 ${pair(4,5)}
 <p>The fan has to move air through the fins of this coil to cool the freezer. With the fins blocked by ice and snow, there was no circulation, and the compartment stayed too warm.</p>
 </section>
 ${row(0,'Why the Freezer Evaporator Iced Over',[
  'Some frost on an evaporator is normal. A frost-free freezer melts it off regularly with a heater mounted around the coil. A thermistor, a small temperature sensor clipped to the coil tubing, tells the control how cold the coil is. When the defrost system stops doing its job, the frost keeps building until air can no longer pass.',
  'Our diagnosis on this freezer was that two parts needed to be replaced: the evaporator thermistor and the defrost heating element.'
 ],true)}
 <section class="repair-story-section">
 <h2>The Coil With the Ice Cleared</h2>
 ${pair(6,7)}
 <p>With the ice gone, the fins and tubing are visible again. In the right photo, the thermistor is the small part clipped to the tubing at the upper left, and the black heater wire runs down the side of the coil.</p>
 </section>
 ${row(8,'Replacing the Evaporator Thermistor',[
  'The thermistor clips directly onto the evaporator tubing. Its electrical resistance changes with temperature, and the control uses that signal to read how cold the coil is. The photo shows the original one still in place.',
  'We removed it and installed a new thermistor.'
 ])}
 <section class="repair-story-section">
 <h2>Freezer Thermistor and Defrost Heater Replacement</h2>
 ${pair(9,10)}
 <p>The left photo compares the old thermistor with the new one. The right photo shows the heating element, a long loop that fits around the evaporator and melts the frost off during the defrost cycle. Both parts were replaced on this freezer.</p>
 </section>
 <section class="repair-story-section">
 <h2>The Whirlpool Freezer Is Working Again</h2>
 <p>With the new thermistor and defrost heating element installed, the repair was complete and the Whirlpool freezer is working.</p>
 </section>
 <section class="repair-story-section">
 <h2>Upright Freezer Not Freezing: Signs of a Defrost Problem</h2>
 <p>Soft food, frost on the back wall and weak airflow from the vents often appear together when an evaporator is icing over. The freezer can keep running the whole time, because the cold is there but the air cannot carry it into the compartment.</p>
 <p>While you wait for a repair, keep the door closed and move food to another freezer or a cooler with ice. Check that the door closes fully and that nothing blocks the vents inside. Do not chip the ice off with a sharp tool, because it can puncture the coil. A blocked drain is a different fault that also leaves ice in a freezer; our <a href="/repair-cases/carmel-cafe-cve28dp2njs1-freezer-drain.html">Café freezer drain repair in Carmel</a> shows one.</p>
 </section>
 <section class="repair-story-section">
 <h2>Questions About a Whirlpool Freezer That Is Not Cooling Enough</h2>
 <h3>Why is my Whirlpool freezer running but not cold enough?</h3>
 <p>On this WSZ57L18DM00, the evaporator coil was blocked with ice, so cold air could not circulate. Other faults can also make a freezer too warm, so the cause has to be confirmed on the appliance.</p>
 <h3>What does frost on the back wall of a freezer mean?</h3>
 <p>It can be a sign that the evaporator behind the panel is icing over. A defrost fault is one possible reason. A door that does not seal well can also let in moisture that turns to frost.</p>
 <h3>Will the problem go away if I defrost the freezer by hand?</h3>
 <p>Melting the ice can bring the cooling back for a while. If a defrost part has failed, the ice will build up again until that part is replaced.</p>
 <h3>Can a freezer defrost heater be replaced?</h3>
 <p>Yes. The heater is a separate part that fits around the evaporator. On this Whirlpool, the defrost heater and the evaporator thermistor were replaced and the freezer is working.</p>
 <h3>Do you repair Whirlpool freezers near Carmel?</h3>
 <p>Yes. We repair Whirlpool freezers and refrigerators in Carmel and also serve Fishers, Westfield, Noblesville, Zionsville, McCordsville and the north side of Indianapolis.</p>
 </section>
 <section class="repair-story-section">
 <h2>Book Whirlpool Freezer Repair in Carmel</h2>
 <p>Alex Appliance Repair provides <a href="/carmel/freezer-repair-services.html">freezer repair in Carmel, Indiana</a>, including diagnosis of <a href="/carmel/whirlpool-appliance-repair.html">Whirlpool appliances</a>. Share the model from the label and the temperature you see inside when you schedule a visit.</p>
 <p><a href="tel:+14632488429">Call (463) 248-8429</a> or book online.</p>
 <a class="local-button" href="https://aleksappliancerepair.com/booking">Book freezer repair in Carmel</a>
 </section>
 </article>`;
}
