const layers = [
  ['Interface', 'What people touch: responsive, accessible screens.', ['Flutter', 'Dart', 'Kotlin', 'Swift']],
  ['Services', 'The logic and contracts between app and data.', ['Node.js', 'Express.js', 'REST APIs', 'GraphQL']],
  ['Platform', 'Auth, data, storage, analytics and delivery.', ['Firebase', 'Cloud Firestore', 'Cloud technologies']],
  ['Intelligence', 'AI features added where they help the user.', ['OpenAI integrations', 'AI APIs']],
];

// Isometric slabs, drawn bottom layer first so upper ones overlap correctly.
const slab = (i) => {
  const y = 300 - i * 70;
  return `<g class="slab" data-slab="${i}"><g>
    <path class="top" d="M200 ${y - 70}l150 70-150 70-150-70Z"/>
    <path class="left" d="M50 ${y}l150 70v18L50 ${y + 18}Z"/>
    <path class="right" d="M350 ${y}l-150 70v18l150-70Z"/>
  </g></g>`;
};

export const stack = () => `<section class="section stack light" id="technology" aria-labelledby="stack-title">
  <div class="wrap">
    <div class="section-head">
      <p class="kicker">Technology &amp; engineering</p>
      <h2 id="stack-title">A stack in layers, chosen for the job.</h2>
    </div>
    <div class="stack-grid" data-stack>
      <svg class="iso" viewBox="0 0 400 400" aria-hidden="true">
        ${[0, 1, 2, 3].map(slab).join('')}
      </svg>
      <ol class="layers">
        ${layers.map(([name, text, tech], i) => `<li data-layer="${i}" tabindex="0" data-reveal>
          <div><h3>${name}</h3><p>${text}</p></div>
          <ul>${tech.map((t) => `<li>${t}</li>`).join('')}</ul>
        </li>`).reverse().join('\n        ')}
      </ol>
    </div>
  </div>
</section>`;
