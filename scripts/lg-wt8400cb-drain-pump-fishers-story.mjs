const base = 'images/repair-cases/lg-wt8400cb-drain-pump-fishers/';
const model = 'WT8400CB';
const photo = (name,width,height,caption) => ({src:base+name+'.webp',width,height,caption});

export const lgWt8400cbDrainStory = {
 slug:'fishers-lg-wt8400cb-washer-not-draining-drain-pump-blade',
 title:'LG Washer Drain Pump Cleared of a Utility Knife Blade',
 headline:'LG Washer Not Draining in Fishers, Indiana: Blade Jammed the Drain Pump',
 seoTitle:'LG WT8400CB Washer Not Draining | Fishers, IN Repair',
 description:'A three-month-old LG WT8400CB washer in Fishers, IN would not drain. A piece of a utility knife blade had jammed the drain pump impeller. See the repair.',
 summary:'A Fishers homeowner called because their LG top-load washer, bought about three months earlier, would not drain. Alex Appliance Repair found the drain pump motor jammed, pumped the water out of the tub, opened the pump and removed a piece of a utility knife blade from the impeller. After reassembly and a test, the washer worked well.',
 city:'fishers',
 appliance:'washer',
 published:'2026-12-20',
 modified:'2026-12-20',
 editorialStylesheet:'lg-fan-noblesville',
 enlargeOverviewImage:true,
 overviewZoomLabel:'Enlarge LG drain pump diagram',
 overviewEntries:[
  {label:'Location',value:'Fishers, Indiana'},
  {label:'Appliance',value:'LG top-load washer, about three months old'},
  {label:'Verified model',value:model},
  {label:'Reported symptom',value:'Washer would not drain'},
  {label:'Finding',value:'Drain pump motor jammed by a piece of a utility knife blade in the impeller'},
  {label:'Repair',value:'Pumped out the tub, opened the drain pump and removed the blade fragment'},
  {label:'Result',value:'Washer reassembled, tested and working well'}
 ],
 overviewImage:photo('drain-pump-diagram',1276,1645,'LG WT8400CB parts diagram of the cabinet base with the drain pump circled and the blade fragment found inside it'),
 photos:[
  photo('drain-pump-in-base',1200,1600,'Drain pump in the base of the LG WT8400CB with its outlet hose connected'),
  photo('model-label',520,60,'Original LG washer label cropped to show the WT8400CB model'),
  photo('rear-panel',1200,1600,'Rear service panel of the LG top-load washer in Fishers, Indiana'),
  photo('blade-fragment',1200,1600,'Piece of a utility knife blade removed from the drain pump impeller'),
  photo('blade-fragment-hand',1200,1600,'The blade fragment held in hand to show its size')
 ]
};

export function lgWt8400cbDrainArticle(story,image,escapeHtml) {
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
 ${row(1,'Identifying the LG Washer',[
  'The original appliance label identifies this top-load washer as the LG <strong>'+model+'</strong>. The parts diagram above is the base section of LG’s exploded parts view for this model. The drain pump, callout F080, mounts on the base frame of the cabinet.',
  'The circled inset on the diagram shows what was actually found inside that pump on this visit: a small piece of a utility knife blade.'
 ])}
 ${row(2,'A Three-Month-Old Washer That Would Not Drain',[
  'A homeowner in <strong>Fishers, Indiana</strong>, called Alex Appliance Repair because their washer would not drain. The LG had been bought only about three months earlier, so a drain problem this early was unexpected.',
  'When a washer stops draining, the water stays in the tub and the cycle cannot finish. The cause can be anywhere along the drain path, from the hose to the pump itself, so the first step was to confirm where the water was being held.'
 ],true)}
 ${row(0,'Finding the Jammed Drain Pump Motor',[
  'During the diagnosis, our technician found that the drain pump motor was jammed. The pump could not turn, so it could not move water out of the washer.',
  'Before the pump could be opened, the water had to come out. We pumped the tub out completely, then opened the drain pump to see what was stopping it.'
 ])}
 <section class="repair-story-section">
 <h2>A Utility Knife Blade in the Pump Impeller</h2>
 <p>Inside the pump, a piece of a utility knife blade had lodged in the impeller. The impeller is the part that spins to push water toward the drain hose. With a hard metal fragment wedged in it, the impeller could not turn, and the motor stalled.</p>
 ${pair(3,4)}
 <p>We removed the blade fragment from the impeller. The photos show the piece after it came out of the pump, on the floor and in hand for scale. No replacement part was needed on this visit, because the pump itself was not damaged by the jam.</p>
 </section>
 <section class="repair-story-section">
 <h2>Reassembled, Tested and Draining Again</h2>
 <p>After the blade fragment was out, we reassembled the pump and the washer and checked the machine. The washer drained and worked well again.</p>
 <p>How the blade reached the pump was not something the visit could establish. In general, small hard items left in pockets can be carried out of the tub with the wash water and travel toward the drain pump. Checking pockets before loading is a simple habit that lowers the chance of this kind of jam.</p>
 </section>
 <section class="repair-story-section">
 <h2>Questions About an LG Washer That Will Not Drain</h2>
 <h3>Can a new washer stop draining?</h3>
 <p>Yes. This washer was about three months old. The problem was not wear but a foreign object that had jammed the drain pump impeller.</p>
 <h3>Does a jammed drain pump always need to be replaced?</h3>
 <p>Not always. On this LG, removing the blade fragment from the impeller was enough, and the washer worked well after reassembly and testing. Whether a pump can be reused depends on what the technician finds once it is opened.</p>
 <h3>Should I try to run the washer again if it will not drain?</h3>
 <p>If the tub stays full and the washer will not drain, stop running cycles and schedule a diagnosis. The water has to be removed before the drain pump can be opened safely.</p>
 </section>
 <section class="repair-story-section">
 <h2>Book LG Washer Repair in Fishers</h2>
 <p>Alex Appliance Repair provides <a href="/fishers/washer-repair-services.html">washer repair in Fishers, Indiana</a>, including diagnosis of <a href="/fishers/lg-appliance-repair.html">LG appliances</a>. Share the model from the label and describe the drain problem when you schedule a visit.</p>
 <p><a href="tel:+14632488429">Call (463) 248-8429</a> or book online.</p>
 <a class="local-button" href="https://aleksappliancerepair.com/booking">Book washer repair in Fishers</a>
 </section>
 </article>`;
}
