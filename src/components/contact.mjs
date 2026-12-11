import { site } from '../data/site.mjs';
import { icon } from './icons.mjs';
import { ext, esc } from './layout.mjs';
import { mark } from './mark.mjs';

const field = (id, label, control) => `<div class="field">
  <label for="${id}">${label}</label>
  ${control}
  <p class="error" id="${id}-error" hidden></p>
</div>`;

export const contact = () => {
  const direct = !site.formEndpoint;
  return `<section class="section contact" id="contact" aria-labelledby="contact-title">
  ${mark('contact-watermark')}
  <div class="wrap contact-grid">
    <div class="contact-copy" data-reveal>
      <p class="kicker">Let's build something</p>
      <h2 id="contact-title">Have an idea? Let's turn it into <em>something real.</em></h2>
      <p>Tell us what you want to build, who it is for and where you are today. A few lines is enough to start.</p>
      <ul class="channels">
        <li><a href="mailto:${site.email}">${icon('mail')}<span><small>Email</small>${site.email}</span></a></li>
        <li><a href="https://wa.me/${site.whatsapp.number}" ${ext}>${icon('chat')}<span><small>WhatsApp</small>${site.whatsapp.display}</span></a></li>
        <li><a href="${site.instagram.url}" ${ext}>${icon('instagram')}<span><small>Instagram</small>${site.instagram.handle}</span></a></li>
        <li><div>${icon('pin')}<span><small>Based in</small>${esc(site.address)}</span></div></li>
      </ul>
    </div>

    <form class="form" data-form data-email="${site.email}" data-whatsapp="${site.whatsapp.number}" data-endpoint="${esc(site.formEndpoint)}"
          action="${direct ? `mailto:${site.email}` : esc(site.formEndpoint)}" method="post"${direct ? ' enctype="text/plain"' : ''} data-reveal>
      ${field('name', 'Your name', '<input id="name" name="name" type="text" autocomplete="name" required maxlength="80">')}
      ${field('email', 'Your email', '<input id="email" name="email" type="email" autocomplete="email" required maxlength="120">')}
      ${field('topic', 'What do you need?', `<select id="topic" name="topic">
        <option>Mobile app</option><option>Custom software</option><option>AI integration</option><option>SaaS or digital product</option><option>Something else</option>
      </select>`)}
      ${field('message', 'About your idea', '<textarea id="message" name="message" rows="5" required minlength="20" maxlength="1500"></textarea>')}
      <button class="btn btn-primary btn-block" type="submit">${direct ? 'Compose email' : 'Send message'} ${icon('arrow')}</button>
      <p class="form-note">${direct ? 'This opens a pre-filled draft in your email app. Nothing is sent until you press send there.' : 'We use your details only to reply to you.'}</p>
      <div class="form-status" role="status" aria-live="polite" data-status hidden>
        <p data-status-text></p>
        <div class="actions" data-fallback>
          <button type="button" class="btn btn-ghost btn-sm" data-copy>Copy message</button>
          <a class="btn btn-ghost btn-sm" data-wa ${ext}>Send via WhatsApp</a>
        </div>
      </div>
    </form>
  </div>
</section>`;
};
