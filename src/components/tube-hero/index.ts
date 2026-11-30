import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { renderCta, schemeOf } from "../../utils/landing.js";
import { mount } from "../../utils/section.js";
import { sectionStyle } from "../../utils/styles.js";
import { localDigits, rows } from "../../utils/ui.js";

const css = `
.gf-th { position: relative; overflow: hidden; padding-block: clamp(36px, 6vw, 84px); }
.gf-th .gf-blob:nth-of-type(1) { width: 380px; height: 380px; background: var(--lilac); inset-inline-end: -120px; top: -100px; }
.gf-th .gf-blob:nth-of-type(2) { width: 300px; height: 300px; background: var(--mint); inset-inline-start: -80px; bottom: -120px; }
.gf-th-grid { position: relative; display: grid; gap: clamp(28px, 5vw, 56px); align-items: center; }
@container (min-width: 860px) { .gf-th-grid { grid-template-columns: 1.05fr .95fr; } }
.gf-th-rate { display: inline-flex; align-items: center; gap: 8px; padding: 6px 14px; border-radius: 999px; background: var(--card); font-size: .84rem; font-weight: 700; box-shadow: 0 10px 20px -16px rgba(45,27,36,.6); }
.gf-th-rate b { color: #f5a623; }
.gf-th h1 { font-family: var(--display); font-weight: 800; font-size: clamp(2.3rem, 6vw, 4.3rem); line-height: 1.08; margin: 16px 0 14px; }
.gf-th h1 em { font-style: normal; position: relative; z-index: 0; white-space: nowrap; }
.gf-th h1 em::after { content: ""; position: absolute; z-index: -1; inset-inline: -4px; bottom: 6%; height: 36%; border-radius: 999px; background: color-mix(in srgb, var(--accent) 35%, transparent); }
.gf-th-text { color: var(--muted); max-width: 46ch; font-size: 1.04rem; }
.gf-th-shades { display: flex; align-items: center; gap: 6px; margin: 22px 0; }
.gf-th-shades span { width: 28px; height: 28px; border-radius: 50%; background: var(--c); box-shadow: 0 0 0 3px var(--card); }
.gf-th-shades small { margin-inline-start: 8px; color: var(--muted); font-weight: 700; }
.gf-th-buy { display: flex; flex-wrap: wrap; align-items: center; gap: 14px 20px; }
.gf-th-price { display: grid; line-height: 1.2; }
.gf-th-price b { font-size: 1.6rem; }
.gf-th-price s { color: var(--muted); }
.gf-th-art { position: relative; width: min(100%, 460px); margin-inline: auto; aspect-ratio: 1; }
.gf-th-shape { position: absolute; inset: 0; border-radius: 46% 54% 42% 58% / 52% 44% 56% 48%; overflow: hidden; background: linear-gradient(135deg, var(--peach), var(--lilac)); animation: gf-th-morph 12s ease-in-out infinite; }
.gf-th-shape img, .gf-th-shape .gf-ph { width: 100%; height: 100%; object-fit: cover; border-radius: 0; }
.gf-th-tag { position: absolute; display: inline-flex; align-items: center; gap: 8px; padding: 10px 16px; border-radius: 999px; background: var(--card); font-size: .84rem; font-weight: 700; box-shadow: 0 14px 30px -18px rgba(45,27,36,.6); animation: gf-th-bob 5s ease-in-out infinite; }
.gf-th-tag::before { content: ""; width: 10px; height: 10px; border-radius: 50%; background: var(--accent); }
.gf-th-tag:nth-of-type(2) { top: 8%; inset-inline-start: -4%; }
.gf-th-tag:nth-of-type(3) { bottom: 10%; inset-inline-end: -4%; animation-delay: -2.5s; }
.gf-th-tag:nth-of-type(3)::before { background: var(--accent-2); }
@keyframes gf-th-morph { 50% { border-radius: 58% 42% 54% 46% / 44% 56% 44% 56%; } }
@keyframes gf-th-bob { 50% { transform: translateY(-10px); } }
`;

export default class TubeHero extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "gf-tube-hero", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {
    const cfg = getConfig(this.config);
    const shades = rows<Record<string, any>>(cfg, "shades").map((row) => String(row.color || "")).filter(Boolean).slice(0, 8);
    const tags = rows<Record<string, any>>(cfg, "tags").map((row) => localizedString(row.text)).filter(Boolean).slice(0, 2);
    const image = String(cfg.image || "").trim();
    return html`<section id="hero" class=${`gf-root gf-th ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <span class="gf-blob" aria-hidden="true"></span><span class="gf-blob" aria-hidden="true"></span>
      <div class="gf-wrap gf-th-grid">
        <div class="gf-rev">
          ${localizedString(cfg.rating) ? html`<span class="gf-th-rate"><b aria-hidden="true">★</b>${localDigits(localizedString(cfg.rating))}</span>` : nothing}
          <h1>${localizedString(cfg.title)} ${localizedString(cfg.title_accent) ? html`<em>${localizedString(cfg.title_accent)}</em>` : nothing}</h1>
          ${localizedString(cfg.text) ? html`<p class="gf-th-text">${localizedString(cfg.text)}</p>` : nothing}
          ${shades.length ? html`<div class="gf-th-shades" aria-hidden="true">${shades.map((c) => html`<span style=${`--c:${c}`}></span>`)}${localizedString(cfg.shades_label) ? html`<small>${localizedString(cfg.shades_label)}</small>` : nothing}</div>` : nothing}
          <div class="gf-th-buy">
            ${renderCta(cfg.primary_label, String(cfg.primary_url || ""))}
            ${localizedString(cfg.price) ? html`<p class="gf-th-price"><b>${localDigits(localizedString(cfg.price))}</b>${localizedString(cfg.old_price) ? html`<s>${localDigits(localizedString(cfg.old_price))}</s>` : nothing}</p>` : nothing}
          </div>
        </div>
        <div class="gf-th-art gf-rev" style="--i:2">
          <figure class="gf-th-shape">${image ? html`<img src=${image} alt=${localizedString(cfg.image_alt) || localizedString(cfg.title)} />` : html`<span class="gf-ph"></span>`}</figure>
          ${tags.map((tag) => html`<span class="gf-th-tag">${tag}</span>`)}
        </div>
      </div>
    </section>`;
  }
}
