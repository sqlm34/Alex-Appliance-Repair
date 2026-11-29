const base = 'images/repair-cases/kitchenaid-float-gasket-mccordsville/';
const source = 'https://www.kitchenaid.com/content/dam/global/documents/201809/parts-list-w11158877-rev-b.pdf';
export const kitchenAidFloatStory = {
  slug: 'mccordsville-kitchenaid-kdpe234gps0-dishwasher-float-gasket-leak',
  title: 'KitchenAid dishwasher float gasket replacement',
  headline: 'KitchenAid Dishwasher Leaking at the Front Right in McCordsville, IN',
  cardTitle: 'KitchenAid Dishwasher Leak: Float Gasket Replacement in McCordsville',
  seoTitle: 'KitchenAid Dishwasher Leak Repair in McCordsville, IN',
  description: 'A KitchenAid KDPE234GPS0 dishwasher dripped onto the floor during operation. See how a float base gasket replacement stopped the leak in McCordsville, Indiana.',
  summary: 'Water dripped onto the floor at the front right while this KitchenAid dishwasher ran. Diagnosis traced the leak to the overfill float assembly seal. We replaced the flat gasket and verified that the leak stopped.',
  city: 'mccordsville', appliance: 'dishwasher', published: '2026-11-29', modified: '2026-11-29',
  editorialStylesheet: 'lg-fan-noblesville',
  enlargeOverviewImage: true,
  overviewEntries: [
    ['Location', 'McCordsville, Indiana'], ['Appliance', 'KitchenAid built-in dishwasher'],
    ['Verified model', 'KDPE234GPS0'], ['Reported symptom', 'Dripping onto the floor at the front right during operation'],
    ['Diagnosis', 'Leak at the overfill float assembly seal'], ['Repair', 'Flat float housing gasket replaced'],
    ['Result', 'No leak observed during post-repair testing'],
  ].map(([label, value]) => ({label, value})),
  overviewImage: {
    src: base + 'float-diagram.webp', width: 850, height: 1219,
    caption: 'KitchenAid KDPE234GPS0 exploded diagram with position 11, the float housing gasket, circled and two service photo close-ups below',
  },
  photos: [
    ['dishwasher', 900, 1200, 'KitchenAid built-in dishwasher during the McCordsville service visit'],
    ['float-in-tub', 900, 1200, 'Overfill float near the front-right corner inside the dishwasher tub'],
    ['float-removed', 900, 1200, 'Float lifted from its opening, exposing the standpipe in the tub'],
    ['switch-housing', 900, 1200, 'Overfill switch housing and its standpipe removed during diagnosis'],
    ['gasket-detail', 900, 1200, 'Close view of the gasket seating area and the removed sealing pieces during service'],
    ['housing-under-tub', 1200, 900, 'Overfill switch housing at the underside of the dishwasher tub'],
  ].map(([name, width, height, caption]) => ({src: base + name + '.webp', width, height, caption})),
};

export function kitchenAidFloatArticle(c, image, esc) {
  const figure = (i, paired = false) => {
    const p = c.photos[i], max = paired ? 480 : Math.min(p.width, 520 * p.width / p.height);
    return `<figure class="lg-fan-photo" style="--photo-max:${max}px"><a class="gallery-item" href="/${p.src}">${image(p,i!==0).replace('<img ',`<img style="aspect-ratio:${p.width}/${p.height};object-fit:contain!important" `)}</a><figcaption>${esc(p.caption)}</figcaption></figure>`;
  };
  return `<article class="case-body editorial-story">
  <section class="repair-story-section lg-fan-row">${figure(0)}<div class="lg-fan-copy">
  <h2>The Call: Water on the Floor During a Cycle</h2>
  <p>A customer in <strong>McCordsville, Indiana</strong>, called because their KitchenAid dishwasher dripped water onto the kitchen floor while it was running. The water appeared at the <strong>front-right corner</strong> of the machine.</p>
  <p>Water showing up near the door does not necessarily come through the door seal. Where it lands is a clue; diagnosis means following it to where it first escapes. On this appliance, the leak was traced to the seal around the overfill float housing.</p>
  <p>The appliance label identifies the model as <strong>KitchenAid KDPE234GPS0</strong>. The full model number, including the final zero, matches the KitchenAid parts drawing used in the visit overview.</p>
  </div></section>
  <section class="repair-story-section">
  <h2>Diagnosis: The Leak Came From the Float Base</h2>
  <p>The round float sits inside the tub, and its switch housing mounts beneath it. The flat gasket seals the housing where it passes through the tub. In this job, the seal at that opening was the source of the drip. The repair was to replace the gasket, not the electrical switch.</p>
  <div class="case-photo-grid lg-fan-pair">${figure(1,true)}${figure(2,true)}</div>
  <p>In the overview drawing, the upper circle identifies <strong>position 11</strong>, the flat gasket below the retaining nut. The round insets show the gasket area and the housing beneath the tub on the actual dishwasher. <a href="${source}#page=8">View the original KitchenAid diagram</a>.</p>
  </section>
  <section class="repair-story-section lg-fan-row lg-fan-row--right">${figure(3)}<div class="lg-fan-copy">
  <h2>Replacing the Flat Gasket</h2>
  <p>We accessed the float housing and replaced its flat gasket. The close-up photographs show the housing, its sealing surface and where the assembly sits below the tub. These are photographs from the service visit, not stock product images.</p>
  <p>The gasket and the switch serve different purposes. The switch reacts to movement of the float, while the gasket keeps water from escaping at the mounting opening. Correcting a leak at that joint does not, by itself, call for replacing the switch.</p>
  </div></section>
  <section class="repair-story-section">
  <h2>Post-Repair Test: The Drip Stopped</h2>
  <p>After the new gasket was installed and the float assembly was put back together, we ran the dishwasher to check the repair. No water was seen dripping from the repaired area during the test.</p>
  <div class="case-photo-grid lg-fan-pair">${figure(4,true)}${figure(5,true)}</div>
  <p>That result confirmed the repair on this machine. A different dishwasher can leak at the same corner for another reason, so the front-right drip alone is not enough to select a replacement part.</p>
  </section>
  <section class="repair-story-section">
  <h2>Dishwasher Leak Diagnosis in McCordsville</h2>
  <p>If your dishwasher is dripping onto the floor, note where the water first appears and whether it happens while the machine fills, washes or drains. Share that information and the full model number when you book. We can use those details to start the diagnosis.</p>
  <p>For local help, see our <a href="/mccordsville/dishwasher-repair-services.html">dishwasher repair in McCordsville</a> or our <a href="/brands/kitchenaid-appliance-repair.html">KitchenAid appliance repair services</a>. Alex Appliance Repair is an independent repair service operated by Aksenov LLC.</p>
  </section></article>`;
}
