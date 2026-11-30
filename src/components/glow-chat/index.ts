import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { contactActions } from "../../utils/contact.js";
import { schemeOf } from "../../utils/landing.js";
import { mount } from "../../utils/section.js";
import { sectionStyle } from "../../utils/styles.js";
import { emptyCopy } from "../../utils/ui.js";

const css = `
.gf-ch { display: grid; gap: 24px; align-items: center; padding: clamp(22px, 4vw, 48px); border-radius: 36px; background: var(--peach); }
@container (min-width: 880px) { .gf-ch { grid-template-columns: 1fr 1fr; } }
.gf-ch-chat { display: grid; gap: 10px; }
.gf-ch-bubble { max-width: 90%; padding: 14px 18px; border-radius: 24px 24px 24px 6px; background: var(--card); box-shadow: 0 10px 24px -20px rgba(45,27,36,.6); }
html[dir="rtl"] .gf-ch-bubble { border-radius: 24px 24px 6px 24px; }
.gf-ch-bubble .gf-h2 { font-size: clamp(1.5rem, 3vw, 2.2rem); }
.gf-ch-bubble.me { justify-self: end; background: var(--accent); color: #fff; border-radius: 24px 24px 6px 24px; }
html[dir="rtl"] .gf-ch-bubble.me { border-radius: 24px 24px 24px 6px; }
.gf-ch-chat .gf-kicker { justify-self: start; }
.gf-ch-hours { font-size: .82rem; color: var(--muted); }
.gf-ch-acts { display: grid; gap: 10px; }
.gf-ch-acts a { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 3.4rem; padding: 10px 22px; border-radius: 999px; background: var(--card); font-weight: 800; transition: transform .3s; }
.gf-ch-acts a:hover { transform: translateX(-4px); }
.gf-ch-acts a:first-child { background: var(--accent-2); color: #fff; }
.gf-ch-acts small { font-weight: 700; opacity: .75; }
.gf-ch-acts b { overflow-wrap: anywhere; }
`;

export default class GlowChat extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "gf-glow-chat", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {
    const cfg = getConfig(this.config);
    const actions = contactActions(cfg);
    return html`<section id="contact" class=${`gf-root gf-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="gf-wrap">
        <div class="gf-ch gf-rev">
          <div class="gf-ch-chat">
            ${localizedString(cfg.kicker) ? html`<p class="gf-kicker">${localizedString(cfg.kicker)}</p>` : nothing}
            ${localizedString(cfg.title) ? html`<div class="gf-ch-bubble"><h2 class="gf-h2">${localizedString(cfg.title)}</h2></div>` : nothing}
            ${localizedString(cfg.text) ? html`<div class="gf-ch-bubble me">${localizedString(cfg.text)}</div>` : nothing}
            ${localizedString(cfg.hours) ? html`<p class="gf-ch-hours">${localizedString(cfg.hours)}</p>` : nothing}
          </div>
          ${actions.length ? html`<div class="gf-ch-acts">${actions.map((item) => html`<a href=${item.href} target=${item.kind === "wa" ? "_blank" : "_self"} rel="noopener"><small>${item.kicker}</small><b>${item.value}</b></a>`)}</div>` : emptyCopy()}
        </div>
      </div>
    </section>`;
  }
}
