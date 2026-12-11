const principles = [
  ['Engineering mindset', 'We start from the problem and its constraints, then choose the simplest design that holds up.'],
  ['Practical innovation', 'New technology earns its place when it makes something easier for the person using it.'],
  ['Commitment to quality', 'Clear interfaces, maintainable code and testing on real devices are part of the work.'],
  ['Built to be useful', 'We care about products people return to, with foundations that can grow with them.'],
];

export const about = () => `<section class="section about light" id="about" aria-labelledby="about-title">
  <div class="wrap">
    <p class="kicker">About BitSyncr</p>
    <h2 class="statement" id="about-title" data-words>BitSyncr is an independent technology company. We build our own products, and we bring the same care to the software we build with others.</h2>
    <ul class="principles">
      ${principles.map(([t, d], i) => `<li data-reveal style="--d:${i * 80}ms"><span class="hexnum" aria-hidden="true">${i + 1}</span><h3>${t}</h3><p>${d}</p></li>`).join('\n      ')}
    </ul>
  </div>
</section>`;
