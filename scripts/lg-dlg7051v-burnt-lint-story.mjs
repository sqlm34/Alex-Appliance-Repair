const base = 'images/repair-cases/lg-dlg7051v-burnt-lint/';
const model = 'DLG7051V';
const photo = (name,width,height,caption) => ({src:base+name+'.webp',width,height,caption});

// This repair targets McCordsville searches but was done elsewhere in the service area,
// so the copy never says that the job itself took place in McCordsville.
export const lgDlg7051vBurntLintStory = {
 slug:'lg-dlg7051v-gas-dryer-burning-smell-repair-mccordsville',
 title:'LG Gas Dryer Burning Smell Repair',
 headline:'LG Gas Dryer Burning Smell and Burnt Lint: Dryer Repair for McCordsville, Indiana',
 seoTitle:'LG Gas Dryer Burning Smell | Dryer Repair McCordsville, IN',
 description:'LG gas dryer burning smell? See burnt lint at the burner of a DLG7051V, the two thermostats and thermistor we replaced, and dryer repair for McCordsville, IN.',
 summary:'A burning smell from a gas dryer is a reason to stop it right away. In this recent repair, lint had caught fire around the burner of an LG DLG7051V gas dryer, and the burner flame kept going out. We cleaned out the lint, replaced two high-limit thermostats and the thermistor, and ran the dryer. The flame now lights and stays on. We provide the same gas dryer repair for homeowners in McCordsville, Indiana.',
 city:'service-area',
 areaLabel:'Serving McCordsville, Indiana',
 appliance:'dryer',
 published:'2027-01-02',
 modified:'2027-01-02',
 faqSchema:true,
 relatedSlugs:['mccordsville-lg-dlg2241w-gas-dryer-not-heating-igniter','mccordsville-samsung-dve50r5200w-dryer-not-heating-repair','mccordsville-lg-dle4970w-dryer-rattling-drum-rollers-idler-pulley'],
 editorialStylesheet:'lg-fan-noblesville',
 overviewEntries:[
  {label:'Service area',value:'McCordsville, Indiana, and nearby cities'},
  {label:'Appliance',value:'LG front-load gas dryer'},
  {label:'Model',value:model},
  {label:'Reported symptom',value:'Burning smell from inside the dryer'},
  {label:'Finding',value:'Burnt lint around the gas burner, two failed thermostats'},
  {label:'Repair',value:'Removed the lint, replaced two high-limit thermostats and the thermistor'},
  {label:'Result',value:'Ran the dryer for 5 minutes: the flame lights and stays on'}
 ],
 enlargeOverviewImage:true,
 overviewZoomLabel:'Enlarge LG gas dryer thermostat and thermistor parts diagram',
 overviewImage:photo('thermostats-thermistor-diagram',2182,2545,'LG DLG7051V gas dryer parts diagram with two high-limit thermostats and the blower thermistor circled, and photos of the new parts'),
 photos:[
  photo('burnt-lint-gas-burner',1533,1600,'Burnt lint on top of the gas burner inside an LG DLG7051V dryer'),
  photo('model-label',1050,138,'Original LG dryer label cropped to show the DLG7051V model'),
  photo('lg-gas-dryer',1399,1600,'LG DLG7051V gas dryer with its door open at the service visit'),
  photo('dryer-opened-lint',1386,1600,'LG gas dryer with the front and drum out: lint covers the base, the blower and the gas burner'),
  photo('scorched-lint-close-up',1472,1600,'Close view of the charred lint on the gas burner'),
  photo('lint-on-gas-valve',1274,1600,'Lint on the gas valve and its coils inside the LG dryer'),
  photo('blower-cover-lint',1237,1600,'Lint and small debris packed into the opening of the dryer blower cover'),
  photo('heat-marks-drum-inlet',1248,1600,'Brown heat marks on the grille where hot air enters the dryer drum'),
  photo('new-thermostats-thermistor',1164,1600,'New parts for the LG gas dryer: the thermistor with red wires and two high-limit thermostats'),
  photo('dryer-cleaned-inside',1410,1510,'Inside of the LG gas dryer after the burnt lint was cleaned out')
 ]
};

export function lgDlg7051vBurntLintArticle(story,image,escapeHtml) {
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
 ${row(1,'LG DLG7051V Gas Dryer: Model and Parts Diagram',[
  'The original label identifies this dryer as the LG <strong>'+model+'</strong>, a gas model. The diagram above is LG’s exploded view of the drum, motor and gas burner parts for it.',
  'Three parts are circled. Callouts M220 and M230 are the two <strong>high-limit thermostats</strong> on the metal burner tube. Callout K550 is the <strong>thermistor</strong>, the small metal temperature probe on the blower housing. The round photos show the new parts from this repair.'
 ])}
 ${row(2,'The Problem: A Burning Smell From the Dryer',[
  'The customer called Alex Appliance Repair because a burning smell was coming from inside their LG gas dryer.',
  'This is one of the few dryer problems that should never wait until the next load. A little dust on a heater can smell for a minute after a long break. A smell of scorched lint or hot plastic is different. It means something inside the cabinet is getting hotter than it should.'
 ],true)}
 ${row(3,'What We Found Inside the LG Gas Dryer',[
  'With the front and the drum out, the reason was easy to see. Gray lint covered the base of the cabinet, the blower housing and the area around the gas burner.',
  'The burner is the part at the lower right, under the wide metal tube. That tube carries the burner’s heat up to the drum. Lint around it is fuel lying next to an open flame.'
 ])}
 ${row(0,'Burnt Lint Around the Gas Burner',[
  'This is the same place up close. The lint on top of the burner had caught fire and turned black and brown.',
  'The two thermostats sit on the side of the metal tube, right above this spot. Their job is to shut the burner off when this area gets too hot. Both had burned out.'
 ],true)}
 <section class="repair-story-section"><h2>A Closer Look at the Scorched Lint and Gas Valve</h2>
 <p>The first photo shows the charred layer on the burner. The second shows the gas valve next to it, with lint on its body and coils.</p>
 ${pair(4,5)}
 <p>None of this can be seen from the outside. A burning smell may be the first sign that lint has built up where it should not be.</p></section>
 ${row(6,'Lint Packed Into the Blower Cover',[
  'The blower pulls air through the drum and the lint screen and pushes it out through the vent. This is its cover, taken off and turned over. Lint had packed into the round opening, together with a few small bits of debris that got past the screen.',
  'Lint here slows the air. When less air moves through a dryer, the heat stays near the burner, clothes take longer to dry, and the safety thermostats have to step in more often.'
 ])}
 ${row(7,'Heat Marks Where Hot Air Enters the Drum',[
  'The grille at the back of the drum is where heated air comes in. The brown marks around its holes are heat marks.',
  'Marks like these, scorched lint and a burning smell all point the same way: the dryer needs to be opened, cleaned and tested, not just restarted.'
 ],true)}
 <section class="repair-story-section"><h2>Why the Burner Flame Kept Going Out</h2>
 <p>A burning smell was the main complaint, but this dryer had a second problem. The burner would light and then the flame would go out. Three parts that watch the temperature explain why:</p>
 <ul ${list}>
 <li><strong>The two high-limit thermostats</strong> are safety switches on the burner tube. If the area around the flame gets too hot, they open and cut the power to the gas valve. The valve closes and the flame goes out.</li>
 <li><strong>The thermistor</strong> sits on the blower housing and measures the air that leaves the drum. The control board uses its reading to decide when to turn the burner on and off.</li>
 </ul>
 <p>When a thermostat has been overheated, it can open too early or stay open. The dryer may then run with little heat or none at all. Bypassing a safety thermostat to get the heat back is dangerous, because nothing is left to stop the flame if the dryer overheats. The right repair is to remove the lint and fit new parts.</p></section>
 ${row(8,'New Thermostats and Thermistor for the LG Dryer',[
  'We ordered new parts for this model. The thermistor is the thin metal probe with the red wires. The two round parts on metal brackets are the high-limit thermostats.',
  'All three were replaced together. They had worked in the same overheated dryer, and both thermostats had already failed.'
 ])}
 ${row(9,'Lint Removed and the Dryer Put Back Together',[
  'The burnt and loose lint was cleaned out of the cabinet. In this photo the burner and the tube above it can be seen again without the black layer.',
  'Cleaning is part of this repair, not an extra. New thermostats in a dryer full of lint would be back in the same heat. With the lint gone and the new parts in, the dryer was put back together in reverse order.'
 ],true)}
 <section class="repair-story-section"><h2>Result: The Flame Lights and Stays On</h2>
 <p>We turned the dryer on and let it run for 5 minutes. The burner lit, and the flame no longer went out the way it had before the repair. Everything works, and the customer was happy with the result.</p></section>
 <section class="repair-story-section">
 <h2>Dryer Smells Like Burning: What to Do Right Away</h2>
 <ol ${list}>
 <li><strong>Stop the dryer.</strong> Do not run one more load to see if the smell goes away.</li>
 <li><strong>If you see smoke or flames, get everyone out and call 911.</strong></li>
 <li><strong>If you smell gas, leave the house.</strong> Do not touch switches or light anything. Call your gas utility or 911 from outside.</li>
 <li><strong>If there is no smoke, fire or gas smell, unplug the dryer.</strong> Leave it unplugged until it has been opened and checked.</li>
 <li><strong>Tell the technician what you noticed.</strong> The kind of smell, when it started and whether the clothes still get hot all help.</li>
 </ol>
 <p>After lint has scorched near a burner, the thermostats, wiring and connectors around it should be inspected before the dryer goes back into use.</p>
 </section>
 <section class="repair-story-section">
 <h2>How to Keep Lint Away From a Gas Dryer Burner</h2>
 <p>These steps follow the advice of the <a href="https://www.usfa.fema.gov/downloads/pdf/publications/clothes_dryer_fire_safety_flyer.pdf" target="_blank" rel="noopener">U.S. Fire Administration</a> and the <a href="https://www.cpsc.gov/s3fs-public/5022.pdf" target="_blank" rel="noopener">Consumer Product Safety Commission</a>:</p>
 <ul ${list}>
 <li><strong>Clean the lint screen with every load,</strong> and never run the dryer without it.</li>
 <li><strong>Check the outside vent.</strong> The flap should open while the dryer runs, and you should feel a good stream of air.</li>
 <li><strong>Use rigid or semi-rigid metal duct.</strong> Plastic and foil ducts trap more lint and are easier to crush.</li>
 <li><strong>Clean behind the dryer</strong> and have the vent duct cleaned from time to time.</li>
 <li><strong>Have the inside of the cabinet cleaned by a technician.</strong> The lint in this story was in places that a lint screen or a vent brush does not reach.</li>
 </ul>
 <p>Clothes that are still damp after a normal cycle are an early warning that air is not moving well. Our guide to <a href="/blog-dryer-vent-safety.html">dryer vent safety</a> covers the vent in more detail.</p>
 </section>
 <section class="repair-story-section">
 <h2>Gas Dryer Repair for McCordsville Homeowners</h2>
 <p>This is a recent repair from our service area, and we do the same work in <strong>McCordsville, Indiana</strong>. We come to homes across 46055, toward Geist Reservoir and in the nearby parts of Hancock County, and we work on both gas and electric dryers.</p>
 <p>Dryer heat and lint problems are familiar calls for us in McCordsville. We replaced the <a href="/repair-cases/mccordsville-lg-dlg2241w-gas-dryer-not-heating-igniter.html">igniter in an LG gas dryer in McCordsville</a> that was not heating, and vacuumed scorched lint out of a <a href="/repair-cases/mccordsville-samsung-dve50r5200w-dryer-not-heating-repair.html">Samsung electric dryer in McCordsville</a> while replacing its heating element.</p>
 </section>
 <section class="repair-story-section">
 <h2>Questions About a Gas Dryer With a Burning Smell</h2>
 <h3>Why does my gas dryer smell like it is burning?</h3>
 <p>Scorched lint near the burner is a common cause, and it is what we found in this LG DLG7051V. A slipping belt, a worn roller, a hot motor or damaged wiring can smell too. Stop the dryer and have it opened, because the smell alone does not show which one it is.</p>
 <h3>Can lint inside a gas dryer catch fire?</h3>
 <p>Yes. Lint burns easily, and a gas dryer has an open flame inside the cabinet. In this dryer, the lint on top of the burner had already caught fire and charred.</p>
 <h3>Why does my gas dryer light and then go out?</h3>
 <p>Common causes are a high-limit thermostat that opens, weak gas valve coils, a faulty thermistor or flame sensor, or poor airflow from lint or a blocked vent. In this LG dryer, we cleaned out the lint and replaced both high-limit thermostats and the thermistor, and the flame stayed on.</p>
 <h3>What does the thermistor do in an LG dryer?</h3>
 <p>It is a small metal temperature sensor on the blower housing. It tells the control board how hot the air leaving the drum is, and the board uses that reading to turn the burner on and off.</p>
 <h3>Is it safe to use a dryer that smells like burning?</h3>
 <p>No. Stop using it and unplug it until it has been checked. If you smell gas, leave the house and call your gas utility or 911 from outside.</p>
 <h3>Do you repair gas dryers in McCordsville, Indiana?</h3>
 <p>Yes. We repair gas and electric dryers in McCordsville, including LG models, and also serve Fishers, Noblesville, Carmel, Westfield, Zionsville and the north side of Indianapolis.</p>
 </section>
 <section class="repair-story-section">
 <h2>Book Dryer Repair in McCordsville</h2>
 <p>Alex Appliance Repair provides <a href="/mccordsville/dryer-repair-services.html">dryer repair in McCordsville, Indiana</a>, and service for other <a href="/mccordsville/lg-appliance-repair.html">LG appliances in McCordsville</a>. When you schedule a visit, share the model from the label inside the door and tell us about the smell, whether the drum turns and whether there is heat.</p>
 <p><a href="tel:+14632488429">Call (463) 248-8429</a> or book online.</p>
 <a class="local-button" href="https://aleksappliancerepair.com/booking">Book dryer repair in McCordsville</a>
 </section>
 </article>`;
}
