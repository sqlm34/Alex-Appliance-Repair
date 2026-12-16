const base = 'images/repair-cases/maytag-mvw6200kw0-noblesville/';
const model = 'MVW6200KW0';
const photo = (name,width,height,caption) => ({src:base+name+'.webp',width,height,caption});

export const maytagMidCycleStory = {
 slug:'noblesville-maytag-mvw6200kw0-washer-stops-mid-cycle',
 title:'Maytag Washer Control Board and Drive Belt Replacement',
 headline:'Maytag Washer Stops Mid-Cycle in Noblesville, Indiana',
 seoTitle:'Maytag Washer Stops Mid-Cycle | Noblesville, IN Repair',
 description:'A Maytag MVW6200KW0 stopped mid-cycle in Noblesville, IN. See the diagnosis, control board replacement and initialization, and drive belt repair.',
 summary:'A Noblesville homeowner called when their Maytag washer stopped during a wash cycle. Alex Appliance Repair diagnosed a malfunctioning control board, ordered and installed a replacement, initialized it and replaced the drive belt. The washer worked normally after the repair.',
 city:'noblesville',
 appliance:'washer',
 published:'2026-12-16',
 modified:'2026-12-16',
 editorialStylesheet:'lg-fan-noblesville',
 enlargeOverviewImage:true,
 overviewZoomLabel:'Enlarge Maytag control board diagram',
 overviewEntries:[
  {label:'Location',value:'Noblesville, Indiana'},
  {label:'Appliance',value:'Maytag top-load washer'},
  {label:'Verified model',value:model},
  {label:'Reported symptom',value:'Stopped during the wash cycle'},
  {label:'Repair',value:'Replaced and initialized the control board, and replaced the drive belt'},
  {label:'Result',value:'Washer returned to normal operation'}
 ],
 overviewImage:photo('control-board-diagram',1500,1976,'Maytag MVW6200KW0 parts diagram highlighting the control board behind the console'),
 photos:[
  photo('washer',1087,1450,'Maytag top-load washer serviced in Noblesville, Indiana'),
  photo('model-label',297,62,'Original Maytag washer label cropped to show the full MVW6200KW0 model'),
  photo('open-wash-basket',1087,1450,'Open Maytag wash basket and low-profile wash plate'),
  photo('rear-console',1350,1013,'Control board visible through the partially opened rear console'),
  photo('console-open',1087,1450,'Raised Maytag control console showing the board and wiring harness'),
  photo('control-board-wiring',1087,1450,'Close-up of the control board and connected wiring inside the washer'),
  photo('control-boards-side-by-side',1200,775,'Removed and replacement washer control boards shown side by side'),
  photo('underside-access',1087,1450,'Maytag washer positioned for access to the underside drive assembly'),
  photo('belt-on-pulleys',1087,1450,'Drive belt seated on the two pulleys beneath the Maytag washer'),
  photo('reassembled-washer',1350,1013,'Maytag washer reassembled with the lid closed and the console powered on'),
  photo('cycle-status-panel',1087,1450,'Close-up of the reassembled washer console showing the cycle and lid indicators')
 ]
};

export function maytagMidCycleArticle(story,image,escapeHtml) {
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
 ${row(1,'Identifying the Maytag Washer',[
  'The original appliance label identifies this top-load washer as the <strong>'+model+'</strong>. The label crop includes the final zero, which identifies the version serviced. The parts diagram above shows the control board mounted at the top of the cabinet behind the console.',
  'This model has a wash plate at the bottom of the basket. The service photos show the same washer from the top, behind the console and underneath at the belt drive.'
 ])}
 ${row(0,'The Washer Stopped During a Wash Cycle',[
  'A homeowner in <strong>Noblesville, Indiana</strong>, contacted Alex Appliance Repair after the washer started a load and then stopped before the cycle finished. During the on-site diagnosis, our technician found that the main control board was malfunctioning.',
  'A washer can stop during different stages for different reasons. Knowing whether it stopped while washing, rinsing or trying to spin helps guide the next check. Maytag also lists load imbalance as a possible cause of a spin interruption. <a href="https://producthelp.maytag.com/Laundry/Washers/Top_Load_Washer/Cycle_Concerns/Stops_Mid_Cycle-_Washer" target="_blank" rel="noopener">Maytag’s guidance on mid-cycle stops</a>'
 ],true)}
 <section class="repair-story-section">
 <h2>Accessing and Diagnosing the Main Control</h2>
 <p>The front-facing console contains the cycle selector and status lights. Its main control board is mounted behind it, where the service photographs show the board and its connections. The board coordinates the washer’s operation as it moves through the selected program.</p>
 ${pair(3,4)}
 <p>On this washer, the diagnosis called for replacing the control board. We ordered the replacement for the model shown on the rating label. The next photos show the wiring at the board and the removed and replacement assemblies side by side.</p>
 ${pair(5,6)}
 </section>
 ${row(2,'Installing and Initializing the Replacement Board',[
  'After the replacement arrived, we installed the board and initialized it on the washer. Initialization was part of putting the new electronic control into service. It took place after the physical replacement, before the washer was returned to regular use.',
  'The electronic control and the belt drive perform separate jobs. The board coordinates the cycle while the drive belt transfers motor motion to the washer’s drive system. The service work addressed both assemblies.'
 ],true)}
 <section class="repair-story-section">
 <h2>Replacing the Drive Belt Under the Washer</h2>
 <p>The belt runs beneath the washer cabinet between the smaller motor pulley and the larger drive pulley. The wide photo shows the position used to access the underside, while the close view shows the belt seated across both pulleys.</p>
 ${pair(7,8)}
 <p>We replaced the drive belt during the repair. The pulleys in the photos show how the belt routes through the drive. The work performed was replacement of the belt on the pulleys.</p>
 </section>
 <section class="repair-story-section">
 <h2>The Maytag Returned to Normal Operation</h2>
 <p>After the new control board was installed and initialized and the drive belt was replaced, the washer worked normally again. The closing photos show the reassembled Maytag and its cycle-status panel.</p>
 ${pair(9,10)}
 <p>For a similar problem, it helps to report what the machine was doing at the time of the stop. Details such as water remaining in the basket, a light flashing on the panel or an interruption during spin give the technician a more specific symptom to investigate.</p>
 </section>
 <section class="repair-story-section">
 <h2>Questions About a Maytag Washer That Stops Mid-Cycle</h2>
 <h3>Does a mid-cycle stop mean the control board needs replacement?</h3>
 <p>Several conditions can interrupt a cycle. The stage where the washer stops and the behavior of its lights, basket and water level help narrow the diagnosis. On this particular Maytag, the technician confirmed a control-board problem.</p>
 <h3>What was done after installing the control board?</h3>
 <p>The replacement board was initialized on the washer. The technician also replaced the drive belt, and the machine returned to normal operation after the work.</p>
 <h3>What information should I share when booking?</h3>
 <p>Share the full appliance model from the label and describe when the washer stopped. If you noticed a panel indicator or whether the tub still held water, include that detail in your service request.</p>
 </section>
 <section class="repair-story-section">
 <h2>Book Maytag Washer Repair in Noblesville</h2>
 <p>Alex Appliance Repair provides <a href="/noblesville/washer-repair-services.html">washer repair in Noblesville, Indiana</a>, including diagnosis of <a href="/noblesville/maytag-appliance-repair.html">Maytag appliances</a>. Describe the cycle interruption and share the model when you schedule a visit.</p>
 <p><a href="tel:+14632488429">Call (463) 248-8429</a> or book online.</p>
 <a class="local-button" href="https://aleksappliancerepair.com/booking">Book washer repair in Noblesville</a>
 </section>
 </article>`;
}
