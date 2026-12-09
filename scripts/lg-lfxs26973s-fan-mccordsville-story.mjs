const base='images/repair-cases/lg-lfxs26973s-fan-mccordsville/';
const photo=(name,width,height,caption)=>({src:base+name+'.webp',width,height,caption});
const diagram=photo('factory-condenser-fan-diagram',760,436,'LG exploded view excerpt for this refrigerator. Callout 308C identifies the condenser fan motor; the inset shows the installed motor.');
export const lgMcFanStory={
 slug:'mccordsville-lg-lfxs26973s-refrigerator-squeaking-condenser-fan',
 title:'LG Refrigerator Squeaking: Condenser Fan Motor Repair',
 headline:'Squeaking LG Refrigerator in McCordsville: Condenser Fan Motor Repair',
 cardTitle:'Squeaking LG Refrigerator in McCordsville',
 seoTitle:'LG Refrigerator Squeaking Repair | McCordsville, IN',
 description:'An LG LFXS26973S/11 refrigerator in McCordsville was squeaking. We replaced the condenser fan motor beside the compressor and verified the noise was gone.',
 city:'mccordsville',appliance:'refrigerator',published:'2026-12-09',modified:'2026-12-09',editorialStylesheet:'lg-fan-noblesville',
 summary:'An LG LFXS26973S/11 French-door refrigerator in McCordsville was making a squeaking noise. We traced it to the condenser fan motor beside the compressor, replaced the motor and confirmed the squeak did not return during the post-repair check.',
 overviewEntries:[
 {label:'Location',value:'McCordsville, Indiana'},
 {label:'Appliance',value:'LG French-door refrigerator'},
 {label:'Model',value:'LFXS26973S/11'},
 {label:'Reported symptom',value:'Squeaking noise while running'},
 {label:'Diagnosis',value:'Condenser fan motor in the lower rear compartment'},
 {label:'Repair',value:'Condenser fan motor replacement'},
 {label:'Final check',value:'Refrigerator tested; squeaking noise eliminated'}],
 overviewImage:diagram,
 photos:[
 photo('refrigerator',760,887,'Lower front of the LG LFXS26973S/11 refrigerator serviced in McCordsville'),
 photo('model-label',560,81,'Cropped LG factory model label showing LFXS26973S/11'),
 photo('machine-compartment',800,1067,'Lower rear service compartment with the condenser fan beside the compressor'),
 photo('motor-comparison',800,1067,'Removed fan blade and condenser fan motors shown during replacement'),
 photo('fan-installed',800,1067,'Condenser fan mounted in its shroud after motor replacement'),
 photo('installed-motor-detail',800,1067,'Close-up of the motor mounted at the center of the condenser fan'),
 diagram]
};
export function lgMcFanArticle(c,image,esc){
 const figure=(i,paired=false)=>{const p=c.photos[i];const max=paired?480:Math.min(p.width,520*p.width/p.height);return `<figure class="lg-fan-photo" style="--photo-max:${max}px"><a class="gallery-item" href="/${p.src}">${image(p,i!==0).replace('<img ',`<img style="aspect-ratio:${p.width}/${p.height};object-fit:contain!important" `)}</a><figcaption>${esc(p.caption)}</figcaption></figure>`;};
 const row=(i,heading,copy,reverse=false)=>`<section class="repair-story-section lg-fan-row${reverse?' lg-fan-row--right':''}">${figure(i)}<div class="lg-fan-copy"><h2>${heading}</h2>${copy.map(p=>`<p>${p}</p>`).join('')}</div></section>`;
 const pair=(a,b)=>`<div class="case-photo-grid lg-fan-pair">${figure(a,true)}${figure(b,true)}</div>`;
 return `<article class="case-body editorial-story">
 ${row(0,'The Service Call: A Squeaking LG Refrigerator',[
 'A customer in <strong>McCordsville, Indiana</strong>, called after their LG French-door refrigerator started making a squeaking noise. During the service visit, we traced the sound to the <strong>condenser fan motor</strong> in the lower rear compartment beside the compressor.',
 'A squeak does not tell you by itself which part to replace. The important finding in this case was where the noise came from. The repair involved the motor that turns the rear cooling fan, not the compressor itself or the fan that circulates air inside the freezer.'
 ])}
 ${row(1,'Model Identification: LG LFXS26973S/11',[
 'The factory label identifies the refrigerator as <strong>LG LFXS26973S/11</strong>. The suffix matters when looking up the correct parts diagram, even when two refrigerators have the same appearance from the front.',
 'The exact product code on the service label was matched to the parts catalog. The original exploded view in the visit overview shows the condenser fan motor at <strong>callout 308C</strong>. The repair photo next to the drawing shows the motor installed on the actual refrigerator.'
 ],true)}
 ${row(2,'Where the Squeak Came From',[
 'The service photo shows the lower rear machine compartment. The condenser fan is mounted in a shroud near the compressor and condenser. Its job is to move air across the condenser so heat can leave the refrigerator.',
 'The inspection identified the fan motor as the source of the squeak. That is different from an evaporator fan noise that originates behind an inside panel. Because the noise was traced to the rear motor, the repair focused on that component instead of replacing the compressor or a fan inside the cabinet.'
 ])}
 <section class="repair-story-section"><h2>Replacing the Condenser Fan Motor</h2>
 <p>We accessed the lower rear compartment and replaced the motor that drives the condenser fan. The photos show the motor and fan blade during the repair and the fan back in its shroud after installation.</p>
 ${pair(3,4)}
 <p>Only the motor is circled in the <a href="https://www.ereplacementparts.com/models/refrigerator/lg/id1480941/gr-l268nssm-astcnab/" rel="noopener">exact-version LG parts diagram</a>. The fan blade, shroud and compressor appear in the photos for context; they are not listed as replacement parts for this job.</p></section>
 ${row(5,'Final Check: The Squeak Was Gone',[
 'After the new motor was installed and the refrigerator was reassembled, we ran the refrigerator and checked it for the sound reported by the customer. <strong>The squeaking noise was gone during the post-repair check.</strong>',
 'The result matched the original complaint: the refrigerator could run without the squeak coming from the rear fan. This case documents the repair and the check at the end of the visit.'
 ],true)}
 <section class="repair-story-section"><h2>Questions About a Squeaking LG Refrigerator</h2>
 <h3>Is the condenser fan motor the same as the compressor?</h3><p>No. The fan motor turns a blade that moves cooling air in the rear compartment. The compressor is a separate part of the sealed refrigeration system.</p>
 <h3>Does every squeak mean the condenser fan is bad?</h3><p>No. Where the sound comes from and when it occurs matter. This repair addressed a squeak traced to the rear condenser fan motor.</p>
 <h3>What information helps before a service visit?</h3><p>Send the full model number, describe the sound and mention whether it seems louder behind the refrigerator or inside it. A short recording can help document an intermittent noise.</p></section>
 <section class="repair-story-section"><h2>Book Refrigerator Repair in McCordsville</h2>
 <p>If your LG refrigerator squeaks, rattles or makes a new noise, contact Alex Appliance Repair for <a href="/mccordsville/refrigerator-repair-services.html">refrigerator repair in McCordsville</a>. Include the model and what you hear so we can prepare for the visit.</p>
 <p>See our <a href="/brands/lg-appliance-repair.html">LG appliance repair services</a> or <a href="tel:+14632488429">call (463) 248-8429</a>. Alex Appliance Repair is an independent service provider.</p>
 <a class="local-button" href="https://aleksappliancerepair.com/booking">Book refrigerator repair in McCordsville</a></section>
 </article>`;
}
