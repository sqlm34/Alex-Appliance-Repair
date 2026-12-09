const base='images/repair-cases/electrolux-e64-carmel/';
const photo=(name,width,height,caption)=>({src:base+name+'.webp',width,height,caption});
const diagram=photo('factory-heater-diagram',2130,2820,'Electrolux parts diagram for the EIMED60LT3. The circled item 1 identifies the heating element and its cylindrical housing.');
export const electroluxE64Story={
 slug:'carmel-electrolux-eimed60lt3-dryer-e64-heating-element',
 title:'Electrolux Dryer E64 Heating Element Repair',
 headline:'Electrolux Dryer Stops After a Few Minutes With E64 in Carmel',
 cardTitle:'Electrolux Dryer E64 Heating Element Repair in Carmel',
 seoTitle:'Electrolux Dryer E64 Repair in Carmel, IN | Alex Appliance Repair',
 description:'An Electrolux EIMED60LT3 dryer in Carmel stopped after 3–5 minutes with E64. We replaced the full heating assembly and verified normal operation for 25 minutes.',
 city:'carmel',appliance:'dryer',published:'2026-12-09',modified:'2026-12-09',editorialStylesheet:'lg-fan-noblesville',
 summary:'This Electrolux EIMED60LT3 electric dryer stopped 3–5 minutes into a cycle and displayed E64. We replaced the complete heating element and cylindrical housing, then verified normal operation in a 25-minute test.',
 overviewEntries:[
 {label:'Location',value:'Carmel, Indiana'},
 {label:'Appliance',value:'Electrolux electric dryer'},
 {label:'Model',value:'EIMED60LT3'},
 {label:'Reported symptom',value:'Started normally, then stopped after 3–5 minutes'},
 {label:'Display',value:'E64 / CALL SERVICE'},
 {label:'Repair',value:'Replaced the heating element assembly with its cylindrical housing'},
 {label:'Final check',value:'25 minutes of normal operation without the error returning'}],
 overviewImage:diagram,
 photos:[
 photo('dryer',840,1120,'Electrolux EIMED60LT3 electric dryer at the Carmel service visit'),
 photo('label',635,94,'Cropped factory model label showing EIMED60LT3'),
 photo('e64-display',840,1120,'Electrolux dryer electronic display showing E64 and CALL SERVICE'),
 photo('top-open',840,1120,'Electrolux dryer with the top panel removed during service'),
 photo('front-open',840,1120,'Open front of the dryer during access to the heating assembly'),
 photo('heater-housings',840,1120,'Two cylindrical heater housings side by side during the assembly replacement'),
 photo('heater-access',840,1120,'Heating assembly location below and to the right of the dryer drum'),
 diagram]
};
export function electroluxE64Article(c,image,esc){
 const fig=(i,paired=false)=>{const p=c.photos[i];const max=paired?480:Math.min(p.width,520*p.width/p.height);return `<figure class="lg-fan-photo" style="--photo-max:${max}px"><a class="gallery-item" href="/${p.src}">${image(p,i!==0).replace('<img ',`<img style="aspect-ratio:${p.width}/${p.height};object-fit:contain!important" `)}</a><figcaption>${esc(p.caption)}</figcaption></figure>`;};
 const row=(i,heading,ps,reverse=false)=>`<section class="repair-story-section lg-fan-row${reverse?' lg-fan-row--right':''}">${fig(i)}<div class="lg-fan-copy"><h2>${heading}</h2>${ps.map(p=>`<p>${p}</p>`).join('')}</div></section>`;
 const pair=(a,b)=>`<div class="case-photo-grid lg-fan-pair">${fig(a,true)}${fig(b,true)}</div>`;
 return `<article class="case-body editorial-story">
 ${row(0,'The Call: The Dryer Started, Then Stopped',[
 'A customer in <strong>Carmel, Indiana</strong>, called because their Electrolux electric dryer would start a cycle but shut down about <strong>three to five minutes</strong> later. The screen displayed <strong>E64</strong> with a “Call Service” message. The service photos show the actual dryer and the error on its display.',
 'That timing was useful. The dryer was able to start, but it could not keep running through the beginning of a drying cycle. The model label and the code gave us a starting point for the heating-system diagnosis.'
 ])}
 ${row(1,'Model Identification: Electrolux EIMED60LT3',[
 'The factory sticker inside the door opening identifies the dryer as an <strong>Electrolux EIMED60LT3</strong>. The close-up shows the model marking from that label. The exact model matters because visually similar dryers can use different heater assemblies.',
 'The factory exploded view in the visit overview is for this dryer. Its circled callout identifies the heating assembly that was replaced, including the cylindrical metal housing shown in the repair photos.'
 ],true)}
 ${row(2,'What the E64 Code Means',[
 'The <a href="https://www.appliancerepair.homedepot.com/assets/manuals/D3FE330FE6B6469290A64160C9F18B4F1FD99AE6.pdf#page=1" rel="noopener">dryer technical data sheet</a> identifies E64 as an <strong>open heater circuit</strong>. The code points to the heater circuit, but it does not, by itself, distinguish a failed element from a fault in its wiring or connections.',
 'For this service visit, the repair was replacement of the complete heating element assembly. We did not replace just the coil or treat the display code alone as proof that the same part would fix another dryer.'
 ])}
 <section class="repair-story-section"><h2>Accessing the Heating Assembly</h2>
 <p>The electric heater sits inside a cylindrical metal housing below the drum. The photos show the cabinet opened during service and the area around the drum and heater. This was internal service work, not a reset or an adjustment at the control panel.</p>
 ${pair(3,4)}
 <p>On the <a href="https://partsdr.com/appliance-models/eimed60lt3-electrolux-dryer/diagrams/3337022" rel="noopener">original Electrolux parts-catalog view</a>, the heater and its housing are shown together at callout <strong>1</strong>. That is the only component marked on the diagram; other callouts are left unmarked.</p></section>
 ${row(5,'Replacing the Element and Cylindrical Housing',[
 'We replaced the <strong>complete heating element assembly, including its cylindrical metal housing</strong>. The side-by-side photograph shows the two heater housings during the repair. The housing pictured is part of the heater assembly, not the flexible exhaust vent behind the dryer.',
 'The factory view helps identify the assembly; the photos show the parts handled on this visit. The replacement was installed and the dryer was reassembled before the operational test.'
 ],true)}
 ${row(6,'Final Check: 25 Minutes of Normal Operation',[
 'After reassembly, we ran the dryer for <strong>25 minutes</strong>. It continued operating normally without the E64 message returning or the dryer stopping at the earlier three-to-five-minute point.',
 'The longer run mattered because a quick start alone would not have shown whether the original symptom had cleared. The dryer was working normally at the end of the visit.'
 ])}
 <section class="repair-story-section"><h2>Questions About Electrolux Dryer E64</h2>
 <h3>Does E64 always mean the heating element must be replaced?</h3><p>No. The code identifies an open heater circuit. The element, wiring or connections can be involved, so the cause needs to be diagnosed before ordering a part.</p>
 <h3>What was replaced on this Electrolux dryer?</h3><p>The complete heating element assembly and its cylindrical metal housing were replaced together.</p>
 <h3>How was the repair checked?</h3><p>The dryer ran normally for 25 minutes after reassembly, without E64 or the earlier shutdown returning.</p>
 <h3>What should I tell the technician?</h3><p>Share the model number, the exact code on the display and how long the dryer runs before it stops. A photo of the display is helpful.</p>
 </section>
 <section class="repair-story-section"><h2>Book Dryer Repair in Carmel, Indiana</h2>
 <p>If your dryer stops early or displays a service code, contact <strong>Alex Appliance Repair</strong> for <a href="/carmel/dryer-repair-services.html">dryer repair in Carmel</a>. Tell us the model and how the problem starts so we can prepare for the visit.</p>
 <p>Alex Appliance Repair is an independent appliance repair business operated by Aksenov LLC. <a href="tel:+14632488429">Call (463) 248-8429</a> or book online.</p>
 <a class="local-button" href="https://aleksappliancerepair.com/booking">Book dryer repair in Carmel</a></section>
 </article>`;
}
