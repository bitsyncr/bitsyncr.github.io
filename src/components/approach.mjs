const steps = [
  ['Discover', 'Understand the problem and requirements.', 'Scope & priorities'],
  ['Design', 'Create intuitive user experiences.', 'Flows & prototype'],
  ['Build', 'Engineer reliable and scalable products.', 'Working increments'],
  ['Launch', 'Deliver and deploy.', 'Store & production release'],
  ['Evolve', 'Maintain, improve, and scale.', 'Fixes & new features'],
];

export const approach = () => `<section class="section approach" id="approach" aria-labelledby="approach-title">
  <div class="wrap">
    <div class="section-head">
      <p class="kicker">Our approach</p>
      <h2 id="approach-title">From a rough idea to a product that keeps improving.</h2>
    </div>
    <ol class="track" data-track>
      ${steps.map(([t, d, out], i) => `<li>
        <span class="node-hex" aria-hidden="true">${i + 1}</span>
        <h3>${t}</h3>
        <p>${d}</p>
        <small>${out.replace('&', '&amp;')}</small>
      </li>`).join('\n      ')}
    </ol>
  </div>
</section>`;
