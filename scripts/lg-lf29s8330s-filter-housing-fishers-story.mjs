const base = 'images/repair-cases/lg-lf29s8330s-filter-housing-fishers/';
const model = 'LF29S8330S';
const photo = (name,width,height,caption) => ({src:base+name+'.webp',width,height,caption});

export const lgFilterHousingStory = {
 slug:'fishers-lg-lf29s8330s-refrigerator-leaking-water-filter-housing',
 title:'LG Refrigerator Filter Housing Replacement for a Leak',
 headline:'LG Refrigerator Leaking at the Water Filter in Fishers, Indiana: Filter Housing Replacement',
 seoTitle:'LG Refrigerator Water Filter Leaking | Repair in Fishers, IN',
 description:'LG refrigerator leaking water at the filter, and the new filter will not lock in? See how we replaced the filter housing on an LF29S8330S in Fishers, IN.',
 summary:'A Fishers homeowner called because water was running where the filter connects inside their LG refrigerator, and the filter would not seat the way it should. Even a new filter came loose. Alex Appliance Repair traced the trouble to the water filter housing in the door and replaced it. The refrigerator was checked afterward, and the leak was gone.',
 city:'fishers',
 appliance:'refrigerator',
 published:'2026-12-30',
 modified:'2026-12-30',
 faqSchema:true,
 relatedSlugs:['westfield-whirlpool-wrs588fihz00-water-leak-frozen-fill-tube','mccordsville-lg-lfxc24726s-ice-maker-leak-light-repair','fishers-whirlpool-wrs325sdhz01-refrigerator-ice-maker-replacement'],
 editorialStylesheet:'lg-fan-noblesville',
 overviewEntries:[
  {label:'Location',value:'Fishers, Indiana'},
  {label:'Appliance',value:'LG French door refrigerator'},
  {label:'Model',value:model},
  {label:'Reported symptom',value:'Water running where the filter connects; the filter would not seat properly'},
  {label:'Finding',value:'Problem in the water filter housing, not in the filter itself'},
  {label:'Repair',value:'Replaced the water filter housing (filter head) in the left door'},
  {label:'Result',value:'Checked after the repair: no leak, and the refrigerator works well'}
 ],
 enlargeOverviewImage:true,
 overviewZoomLabel:'Enlarge LG refrigerator water filter parts diagram',
 overviewImage:photo('filter-housing-diagram',2400,1561,'LG LF29S8330S water filter parts diagram with the filter housing circled and a photo of the new housing from this repair'),
 photos:[
  photo('old-and-new-filter-housing',1600,943,'Old LG water filter housing in its white bracket, left, and the new filter housing, right'),
  photo('model-label',776,122,'Original LG refrigerator label cropped to show the model number'),
  photo('filter-housing-in-door',1600,1229,'Water filter housing in the LG refrigerator door with the filter out and water drops around it'),
  photo('inside-filter-housing',1600,1600,'Close view inside the wet water filter housing, where the filter plugs in and locks'),
  photo('water-drops-under-door',1600,941,'Water drops on the frame below the left refrigerator door'),
  photo('door-panel-water-parts',1600,1436,'Back of the door panel with the water tank, the valve and the gray filter housing at the bottom right'),
  photo('door-with-panel-removed',1286,1600,'LG refrigerator door with the inner panel off and the water lines and wiring unplugged'),
  photo('new-filter-housing-installed',1553,1600,'Door panel back together with the new gray filter housing at the bottom, before going back on the door')
 ]
};

export function lgFilterHousingArticle(story,image,escapeHtml) {
 const figure = index => {
  const item=story.photos[index];
  const maxWidth=Math.min(item.width,520*item.width/item.height);
  const img=image(item,index!==1).replace('<img ','<img style="aspect-ratio:'+item.width+'/'+item.height+';object-fit:contain!important" ');
  return `<figure class="lg-fan-photo" style="--photo-max:${maxWidth}px"><a class="gallery-item" href="/${item.src}">${img}</a><figcaption>${escapeHtml(item.caption)}</figcaption></figure>`;
 };
 const row=(index,heading,paragraphs,right=false)=>
  `<section class="repair-story-section lg-fan-row${right?' lg-fan-row--right':''}">${figure(index)}<div class="lg-fan-copy"><h2>${heading}</h2>${paragraphs.map(text=>`<p>${text}</p>`).join('')}</div></section>`;

 return `<article class="case-body editorial-story">
 ${row(1,'LG LF29S8330S Refrigerator: Model and Water Filter Diagram',[
  'The original label identifies this refrigerator as the LG <strong>'+model+'</strong>, a French door model with the water filter in the left door. The diagram above is LG’s own exploded view for this model.',
  'The part circled at callout 624G is the water filter housing. LG lists it as the filter head. The filter itself is a separate part, shown at callout 624A. The round photo is the new housing from this repair.'
 ])}
 ${row(2,'LG Refrigerator Leaking Water at the Filter in Fishers',[
  'A homeowner in <strong>Fishers, Indiana</strong>, called Alex Appliance Repair about water running inside their LG refrigerator, right where the filter connects. The filter also refused to go in properly.',
  'It looks like a bad filter, so the natural first step is to buy a new one. The homeowner did exactly that and followed the installation directions. The new filter came loose and popped out of its connection.'
 ],true)}
 ${row(3,'A New Filter Will Not Stay In: Why We Looked at the Housing',[
  'When a new, correct filter will not hold, the next suspect is the part that is supposed to hold it. This photo looks straight into the filter housing. The filter plugs into the round opening and turns, and the plastic tabs around the edge keep it there.',
  'That makes the housing do two jobs at once: it has to lock the filter in place and keep the water sealed inside. On this refrigerator, our diagnosis was that the filter housing needed to be replaced.'
 ])}
 ${row(4,'Where the Water Goes When a Door Filter Leaks',[
  'The filter sits low in the left door, so a leak does not stay near the filter. In this kitchen there were drops on the door panel around the filter slot and more on the frame below the door.',
  'That is a useful clue. Water under the left door of an LG French door refrigerator does not always come from the ice maker or a drain. Take a look at the filter first.'
 ],true)}
 ${row(5,'Behind the Door Panel: Filter Housing, Water Tank and Valve',[
  'The filter housing is not something you can reach from the front. It is mounted on the back of the inner door panel together with the water tank and the water valve. In the photo it is the gray part at the bottom right.',
  'Water comes to the housing through a line in the door, passes through the filter, and goes on to the tank and the valve that feed the dispenser and the ice maker.'
 ])}
 ${row(6,'Taking the LG Refrigerator Door Panel Apart',[
  'To get to the housing, the whole panel has to come off the door. The water lines and the wiring plug are disconnected, and the panel goes to a table where the parts can be separated.',
  'Several water lines come out of the door here. Each one has to return to its own port and go in all the way, so we take our time. A line that is not fully seated can start a new leak.'
 ],true)}
 ${row(0,'Old and New LG Water Filter Housing Side by Side',[
  'Here are both housings on the counter. The old one is still in its white bracket on the left. The new one is on the right, with the opening for the filter facing the camera and the water ports on its sides.',
  'The bracket, the tank and the fittings move over to the new housing. The small rubber O-rings on those connections matter as much as the housing itself, because they keep the water in.'
 ])}
 ${row(7,'New Filter Housing Installed in the LG Door Panel',[
  'This is the panel after the housing was replaced. The new gray housing sits at the bottom, held by the bracket, with the water tank and the valve back in their places.',
  'From here the panel goes back on the door, and the water lines and the wiring are connected again.'
 ],true)}
 <section class="repair-story-section">
 <h2>Result: No Leak, and a Clean Floor Behind the Refrigerator</h2>
 <p>With the new filter housing in place, we checked the refrigerator. There was no leak, and everything was working well.</p>
 <p>Some water had also reached the floor behind the refrigerator. We removed it and cleaned the area before finishing the job. The homeowner was happy with the result.</p>
 </section>
 <section class="repair-story-section">
 <h2>LG Water Filter Leaking or Not Locking In: What to Check First</h2>
 <p>Start by turning off the water supply to the refrigerator. Then remove the filter and keep a towel under the door, because a little water always comes out.</p>
 <ol style="margin:0 0 20px;padding-left:22px;font-size:16px;line-height:1.9;color:#43516a">
 <li><strong>Check that the filter is the right one.</strong> Compare it with the filter type in your owner’s manual. Filters for different LG models can look alike.</li>
 <li><strong>Look at the filter neck.</strong> Remove the protective cap, if there is one, and make sure the O-rings are clean, whole and not twisted.</li>
 <li><strong>Seat it fully.</strong> LG’s directions for this type of filter are to push it in straight and turn it clockwise until it stops. Do not force it.</li>
 <li><strong>Look inside the housing with a flashlight.</strong> Broken plastic, a loose piece or a missing tab means the housing cannot hold the filter.</li>
 </ol>
 <p>If a new, correct filter still leaks, will not lock or pops out, leave it out and keep the water turned off until the housing is checked. A door filter is under water pressure, and a small drip can turn into water on the floor.</p>
 </section>
 <section class="repair-story-section">
 <h2>Questions About an LG Refrigerator Leaking at the Water Filter</h2>
 <h3>Why is my LG refrigerator leaking from the water filter?</h3>
 <p>Common reasons are a filter that is not fully seated, a wrong filter, a damaged O-ring or a worn or broken filter housing. On this LF29S8330S in Fishers, a new filter did not hold. After the housing was replaced, the leak was gone.</p>
 <h3>Why won’t my LG water filter lock in or stay in place?</h3>
 <p>If the filter is the right type and it still turns without locking, or pops out, the tabs inside the housing may be damaged. Another new filter will not fix that. The housing has to be inspected.</p>
 <h3>What is the part called that the LG water filter goes into?</h3>
 <p>Most people call it the water filter housing. LG calls it the filter head or filter head assembly. On this model it is mounted behind the inner panel of the left door.</p>
 <h3>Can an LG water filter housing be replaced without a new door?</h3>
 <p>Yes. On this refrigerator the housing is a separate part. The inner door panel comes off, the housing is replaced, and the same door stays in use.</p>
 <h3>Can I keep using the refrigerator while the filter leaks?</h3>
 <p>Turn off the water supply line first. The refrigerator can keep food cold without it, but the water dispenser and the ice maker will not work until the leak is fixed.</p>
 <h3>Do you repair LG refrigerators near Fishers?</h3>
 <p>Yes. We repair LG refrigerators in Fishers and also serve Carmel, Noblesville, Westfield, Zionsville, McCordsville and the north side of Indianapolis.</p>
 </section>
 <section class="repair-story-section">
 <h2>Book LG Refrigerator Repair in Fishers</h2>
 <p>Alex Appliance Repair provides <a href="/fishers/refrigerator-repair-services.html">refrigerator repair in Fishers, Indiana</a>, and service for other <a href="/brands/lg-appliance-repair.html">LG appliances</a>. When you schedule a visit, share the model from the label, tell us where you see the water and whether you have already tried a new filter.</p>
 <p>We have traced other refrigerator leaks to a <a href="/repair-cases/westfield-whirlpool-wrs588fihz00-water-leak-frozen-fill-tube.html">frozen fill tube on a Whirlpool in Westfield</a> and a <a href="/repair-cases/mccordsville-lg-lfxc24726s-ice-maker-leak-light-repair.html">leaking water valve on an LG in McCordsville</a>.</p>
 <p><a href="tel:+14632488429">Call (463) 248-8429</a> or book online.</p>
 <a class="local-button" href="https://aleksappliancerepair.com/booking">Book refrigerator repair in Fishers</a>
 </section>
 </article>`;
}
