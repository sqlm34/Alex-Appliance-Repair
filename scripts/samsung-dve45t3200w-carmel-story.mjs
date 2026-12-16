const base = 'images/repair-cases/samsung-dve45t3200w-carmel/';
const model = 'DVE45T3200W/A3';
const photo = (name, width, height, caption) => ({src:base+name+'.webp', width, height, caption});

export const samsungCarmelHeatPulleyStory = {
 slug: 'carmel-samsung-dve45t3200w-dryer-heating-element-idler-pulley-replacement',
 title: 'Samsung Dryer Heating Element and Idler Pulley Replacement',
 headline: 'Samsung Dryer Not Heating Properly in Carmel, Indiana',
 seoTitle: 'Samsung Dryer Not Heating | Carmel, IN Dryer Repair',
 description: 'See how Alex Appliance Repair diagnosed a Samsung DVE45T3200W/A3 with weak heat in Carmel, IN, and replaced its heating element and idler pulley.',
 summary: 'A Carmel homeowner reported that a Samsung electric dryer was heating poorly. Alex Appliance Repair diagnosed the dryer and replaced its heating element and idler pulley.',
 city: 'carmel',
 appliance: 'dryer',
 published: '2026-12-16',
 modified: '2026-12-16',
 editorialStylesheet: 'lg-fan-noblesville',
 overviewEntries: [
  {label:'Location', value:'Carmel, Indiana'},
  {label:'Appliance', value:'Samsung electric dryer'},
  {label:'Verified model', value:model},
  {label:'Reported symptom', value:'Dryer heating poorly'},
  {label:'Work completed', value:'Replaced the heating element and idler pulley'}
 ],
 overviewImages: [
  photo('heating-element-diagram',677,551,'Samsung dryer heating assembly diagram highlighting the electric heating element'),
  photo('idler-pulley-diagram',648,551,'Samsung dryer drive assembly diagram highlighting the belt idler pulley')
 ],
 photos: [
  photo('dryer-open',1200,1600,'Samsung electric dryer opened for service in Carmel, with the drum removed'),
  photo('model-label',378,66,'Original Samsung dryer model label cropped to show DVE45T3200W/A3'),
  photo('heater-housing',1400,1050,'Original heating coil and ceramic supports inside the open dryer heater housing'),
  photo('heating-element-reference',1200,1200,'Reference image of the electric dryer heating element and its ceramic supports'),
  photo('idler-pulley-reference',1200,1200,'Reference image of the idler pulley wheel and tensioner arm'),
  photo('removed-and-replacement-parts',1200,1600,'Removed and replacement dryer heating elements and idler pulleys shown side by side'),
  photo('replacement-parts-closeup',900,1600,'Close-up of the replacement heating coil and white idler pulley wheel')
 ]
};

export function samsungCarmelHeatPulleyArticle(story, image, escapeHtml) {
 const figure = (index, paired = false) => {
  const item = story.photos[index];
  const maxWidth = paired ? 480 : Math.min(item.width, 520 * item.width / item.height);
  const img = image(item, index !== 0).replace('<img ', '<img style="aspect-ratio:'+item.width+'/'+item.height+';object-fit:contain!important" ');
  return `<figure class="lg-fan-photo" style="--photo-max:${maxWidth}px"><a class="gallery-item" href="/${item.src}">${img}</a><figcaption>${escapeHtml(item.caption)}</figcaption></figure>`;
 };
 const pair = (left, right) => `<div class="case-photo-grid lg-fan-pair">${figure(left,true)}${figure(right,true)}</div>`;
 const row = (index, heading, paragraphs, right = false) =>
  `<section class="repair-story-section lg-fan-row${right ? ' lg-fan-row--right' : ''}">${figure(index)}<div class="lg-fan-copy"><h2>${heading}</h2>${paragraphs.map(text=>`<p>${text}</p>`).join('')}</div></section>`;

 return `<article class="case-body editorial-story">
 ${row(1,'Identifying the Samsung Electric Dryer',[
  'The original label on the dryer identifies it as a <strong>'+model+'</strong>. The crop shows the full model code, including the A3 suffix. Samsung lists this model as an electric dryer with Sensor Dry. <a href="https://www.samsung.com/us/laundry/dryers/electric-dv3000a-7-2-cu-ft-electric-dryer-with-sensor-dry-in-white-sku-dve45t3200w-a3/" target="_blank" rel="noopener">Samsung model information</a>',
  'The diagrams above locate the two parts replaced during the visit. The first shows the heating element in the heater housing. The second shows where the idler pulley sits in the drum drive system.'
 ])}
 ${row(0,'The Service Call for Weak Dryer Heat',[
  'A homeowner in <strong>Carmel, Indiana</strong>, contacted Alex Appliance Repair because the dryer was heating poorly. Weak heat gives the technician a starting symptom. Cycle selection, airflow and the heating system can all affect how a load dries.',
  'Following the on-site diagnosis, we replaced the <strong>heating element</strong> and the <strong>idler pulley</strong>. The open-cabinet photograph shows the space behind the front panel with the drum out, exposing the lower drive area and air duct.'
 ],true)}
 ${row(2,'Replacing the Heating Element',[
  'The electric heating element warms the air that passes through the dryer. Inside the metal housing, ceramic supports keep the resistance coil positioned. The service close-up shows the original coil and supports after the housing was opened.',
  'The heating element was replaced during this repair. On a different dryer, a low-heat complaint may require a different repair. Samsung’s troubleshooting guide also addresses cycle settings and exhaust restrictions when clothing is taking longer to dry. <a href="https://www.samsung.com/us/support/troubleshoot/TSG10001001/" target="_blank" rel="noopener">Samsung drying and heating troubleshooting</a>'
 ])}
 <section class="repair-story-section">
 <h2>Why the Idler Pulley Was Part of the Repair</h2>
 <p>The idler pulley keeps tension on the belt that turns the drum. The pulley and heating element serve separate functions. The coil heats the air, while the pulley guides and tensions the belt as the drum turns.</p>
 ${pair(3,4)}
 <p>During this visit we replaced both components identified in the diagnosis. The reference photos show the shape of the heater and the tensioner. The service photos below show the removed and replacement components from the Carmel job.</p>
 </section>
 <section class="repair-story-section">
 <h2>Photos of the Removed and Replacement Parts</h2>
 <p>In the wider service photo, the removed heating element sits beside its replacement, with the two pulley assemblies below. The close-up shows the replacement coil, its support plate and the white pulley wheel. The dryer repair was completed with both components replaced.</p>
 ${pair(5,6)}
 <p>The heating and drive components are easier to identify side by side than from the front of the assembled dryer. Use the diagrams at the top of the page to see where each sits inside this model.</p>
 </section>
 <section class="repair-story-section">
 <h2>Questions About a Samsung Dryer That Heats Poorly</h2>
 <h3>Does weak heat always mean the heating element should be replaced?</h3>
 <p>Several conditions can lead to poor drying. A cycle may use lower heat, or restricted exhaust airflow can keep moisture from leaving the drum. An on-site diagnosis helps identify which system needs attention.</p>
 <h3>What does the idler pulley do?</h3>
 <p>It keeps tension on the drum belt. A pulley problem can affect drum movement or produce noise. The dryer in this case was serviced for weak heat, and both the pulley and the heating element were replaced after diagnosis.</p>
 <h3>What information should I share when booking?</h3>
 <p>Share the full model number, whether the dryer heats at all, and which cycle you were using. Mention any new noise or change in drum movement you observed. Those details help the technician distinguish the heating complaint from a possible drive issue.</p>
 </section>
 <section class="repair-story-section">
 <h2>Book Samsung Dryer Repair in Carmel</h2>
 <p>Alex Appliance Repair provides <a href="/carmel/dryer-repair-services.html">dryer diagnosis and repair in Carmel, Indiana</a>, including service for <a href="/carmel/samsung-appliance-repair.html">Samsung appliances</a>. Tell us how the dryer behaves during a load when you request a visit.</p>
 <p><a href="tel:+14632488429">Call (463) 248-8429</a> or book online.</p>
 <a class="local-button" href="https://aleksappliancerepair.com/booking">Book dryer repair in Carmel</a>
 </section>
 </article>`;
}
