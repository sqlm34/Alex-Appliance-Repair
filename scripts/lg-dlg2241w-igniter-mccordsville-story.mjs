const base = 'images/repair-cases/lg-dlg2241w-igniter-mccordsville/';
const model = 'DLG2241W';
const photo = (name,width,height,caption) => ({src:base+name+'.webp',width,height,caption});

export const lgDlg2241wIgniterStory = {
 slug:'mccordsville-lg-dlg2241w-gas-dryer-not-heating-igniter',
 title:'LG Gas Dryer Igniter Replacement',
 headline:'LG Gas Dryer Not Heating in McCordsville, Indiana: Igniter Replacement',
 seoTitle:'LG Gas Dryer Not Heating: DLG2241W Igniter | McCordsville',
 description:'LG gas dryer not heating? See how we replaced the igniter on an LG DLG2241W in McCordsville, IN, with photos, a burner diagram and what to check first.',
 summary:'A McCordsville homeowner called because their dryer was not heating. On site, Alex Appliance Repair found that it was an LG gas dryer and that its igniter needed to be replaced. A new igniter was ordered and installed, and the dryer is working again.',
 city:'mccordsville',
 appliance:'dryer',
 published:'2026-12-23',
 modified:'2026-12-23',
 faqSchema:true,
 relatedSlugs:['mccordsville-samsung-dve50r5200w-dryer-not-heating-repair','mccordsville-whirlpool-wed6200sw1-dryer-not-heating','mccordsville-lg-dle4970w-dryer-rattling-drum-rollers-idler-pulley'],
 editorialStylesheet:'lg-fan-noblesville',
 enlargeOverviewImage:true,
 overviewZoomLabel:'Enlarge LG gas dryer drum, motor and burner diagram',
 overviewEntries:[
  {label:'Location',value:'McCordsville, Indiana'},
  {label:'Appliance',value:'LG gas dryer'},
  {label:'Verified model',value:model},
  {label:'Reported symptom',value:'Dryer not heating'},
  {label:'Finding',value:'The igniter in the gas burner needed replacement'},
  {label:'Repair',value:'Ordered and installed a new igniter'},
  {label:'Result',value:'Dryer working again'}
 ],
 overviewImage:photo('igniter-diagram',2196,2055,'LG DLG2241W gas dryer parts diagram with the igniter circled and a photo of the new igniter'),
 photos:[
  photo('new-igniter',1600,913,'New igniter for the LG DLG2241W gas dryer before installation'),
  photo('model-label',332,34,'Original LG dryer label cropped to show the DLG2241W model'),
  photo('dryer-front',1200,1600,'LG DLG2241W gas dryer stacked on a front-load washer in McCordsville, Indiana'),
  photo('front-panel-off',1110,1480,'LG gas dryer with the front panel removed for access to the burner area'),
  photo('gas-valve',1200,1600,'Gas valve and wiring at the lower right of the LG DLG2241W dryer'),
  photo('igniter-out',1200,1600,'Igniter out of the burner assembly, beside the burner tube inside the LG gas dryer')
 ]
};

export function lgDlg2241wIgniterArticle(story,image,escapeHtml) {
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
 ${row(1,'LG DLG2241W Gas Dryer: Model and Parts Diagram',[
  'The original appliance label identifies this dryer as the LG <strong>'+model+'</strong>, a gas model. The parts diagram above is LG’s exploded view of the drum, motor and gas burner parts for this dryer.',
  'On the diagram, the igniter is circled at callout M160, next to the burner tube and the gas valve. The inset photo shows the new igniter used for this repair.'
 ])}
 ${row(2,'LG Dryer Not Heating in McCordsville',[
  'A homeowner in <strong>McCordsville, Indiana</strong>, called Alex Appliance Repair because their dryer was not heating.',
  'When our technician arrived, the dryer turned out to be a gas model, stacked on top of a front-load washer. That matters for the diagnosis: a gas dryer does not have the electric heating element found in an electric dryer. It makes heat with a gas burner. For an electric model with the same complaint, see our <a href="/repair-cases/mccordsville-samsung-dve50r5200w-dryer-not-heating-repair.html">Samsung electric dryer not heating in McCordsville</a>.'
 ],true)}
 <section class="repair-story-section">
 <h2>Opening the Gas Dryer to Reach the Burner</h2>
 ${pair(3,4)}
 <p>With the front panel removed, the gas valve and burner area can be seen at the lower right of the cabinet. The second photo is a closer view of the gas valve and its wiring.</p>
 <p>The check of this dryer showed that the igniter needed to be replaced.</p>
 </section>
 <section class="repair-story-section">
 <h2>What the Igniter Does in a Gas Dryer</h2>
 <p>The igniter is a small part with an important job. When a gas dryer calls for heat, the igniter gets hot enough to glow. The gas valve then opens, and the glowing igniter lights the burner. The blower pulls that heated air through the drum.</p>
 <p>If the igniter does not do its job, the burner does not light. The drum can still turn and the dryer can seem to run normally, but the clothes stay damp because the air is not heated.</p>
 </section>
 ${row(0,'The New LG Dryer Igniter',[
  'The new igniter was ordered for this LG model. The photo shows it before installation: the dark spiral section is the part that glows, the metal clip holds it in position, and the two wires end in a plug that connects to the dryer’s wiring.',
  'The glowing section is brittle, so a new igniter should be held by its ceramic base or metal clip and not by the dark spiral.'
 ],true)}
 ${row(5,'LG Dryer Igniter Replacement',[
  'The igniter sits at the burner tube, low inside the cabinet. This photo was taken during the replacement and shows an igniter out of the burner assembly, with the round burner housing behind it.',
  'The new igniter was installed, and the dryer is working again.'
 ])}
 <section class="repair-story-section">
 <h2>LG Dryer Runs but Has No Heat: What to Check First</h2>
 <p>Some simple things can leave any gas dryer without heat. Make sure a heated cycle is selected, clean the lint filter, and check that the gas shutoff valve behind the dryer is open. If other gas appliances in the home are not working either, the problem may be the gas supply and not the dryer.</p>
 <p>A crushed or clogged vent can also cause weak heat and long drying times. If none of this helps, the burner parts have to be tested: the igniter, the flame sensor, the gas valve coils and the safety thermostats. That testing involves gas and household voltage, so it is a job for a technician.</p>
 </section>
 <section class="repair-story-section">
 <h2>Questions About an LG Gas Dryer That Does Not Heat</h2>
 <h3>Why does my LG gas dryer run but not heat?</h3>
 <p>On this DLG2241W, the igniter needed replacement. Other parts, such as the gas valve coils, the flame sensor, a safety thermostat or a blocked vent, can cause a similar symptom, so the dryer should be checked before any part is ordered.</p>
 <h3>How do I know if the igniter is bad on a gas dryer?</h3>
 <p>An igniter that never glows when the dryer calls for heat may have failed. It may also be getting no power because of another part in the circuit, so it should be tested before it is replaced.</p>
 <h3>Can the igniter be replaced without buying a new dryer?</h3>
 <p>Yes. The igniter is a separate part of the burner. On this LG DLG2241W, a new igniter was installed and the dryer is working again.</p>
 <h3>How can I tell if my dryer is gas or electric?</h3>
 <p>Look at the model label, usually found around the door opening. A gas dryer’s label usually lists the gas type, and the dryer has a gas supply line at the back as well as a power cord. If you are not sure, send us the model number when you book.</p>
 <h3>What should I do if I smell gas near the dryer?</h3>
 <p>Do not use the dryer, light anything or operate electrical switches. Leave the house and call your gas utility or 911 from outside. Schedule the dryer repair only after the gas supply has been checked and made safe.</p>
 <h3>Do you repair LG gas dryers near McCordsville?</h3>
 <p>Yes. We repair LG gas and electric dryers in McCordsville and also serve Fishers, Noblesville, Carmel, Westfield, Zionsville and the north side of Indianapolis.</p>
 </section>
 <section class="repair-story-section">
 <h2>Book LG Gas Dryer Repair in McCordsville</h2>
 <p>Alex Appliance Repair provides <a href="/mccordsville/dryer-repair-services.html">dryer repair in McCordsville, Indiana</a>, including diagnosis of <a href="/mccordsville/lg-appliance-repair.html">LG appliances</a>. Share the model from the label, and tell us whether the dryer is gas or electric if you know.</p>
 <p><a href="tel:+14632488429">Call (463) 248-8429</a> or book online.</p>
 <a class="local-button" href="https://aleksappliancerepair.com/booking">Book dryer repair in McCordsville</a>
 </section>
 </article>`;
}
