import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { flag, getConfig, localizedString, t } from "../../utils/config.js";
import { renderCta, schemeOf } from "../../utils/landing.js";
import { mount } from "../../utils/section.js";
import { sectionStyle } from "../../utils/styles.js";
import { emptyCopy, heading, linesOf, localDigits, numOf, priceText, rows } from "../../utils/ui.js";

const css = `
.gf-kb { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 18px; align-items: stretch; }
.gf-kb-card { position: relative; display: grid; grid-template-rows: auto auto 1fr auto; gap: 14px; padding: 24px; border-radius: 30px; background: var(--card); box-shadow: 0 18px 40px -32px rgba(45,27,36,.5); }
.gf-kb-card.best { background: linear-gradient(160deg, var(--peach), var(--lilac)); box-shadow: 0 0 0 3px var(--accent), 0 24px 50px -30px var(--accent); }
.gf-kb-badge { position: absolute; top: -14px; inset-inline-start: 50%; translate: -50% 0; padding: 6px 16px; border-radius: 999px; background: var(--accent); color: #fff; font-size: .78rem; font-weight: 800; white-space: nowrap; }
html[dir="rtl"] .gf-kb-badge { translate: 50% 0; }
.gf-kb-card figure { aspect-ratio: 4/3; border-radius: 22px; overflow: hidden; background: var(--peach); }
.gf-kb-card img, .gf-kb-card .gf-ph { width: 100%; height: 100%; object-fit: cover; }
.gf-kb-card h3 { font-family: var(--display); font-size: 1.4rem; font-weight: 800; }
.gf-kb-card ul { display: grid; align-content: start; gap: 6px; font-size: .9rem; }
.gf-kb-card li::before { content: "•"; color: var(--accent); font-weight: 800; margin-inline-end: 8px; }
.gf-kb-price { display: flex; align-items: baseline; flex-wrap: wrap; gap: 4px 10px; }
.gf-kb-price b { font-size: 1.6rem; }
.gf-kb-price s { color: var(--muted); }
.gf-kb-price span { padding: 3px 10px; border-radius: 999px; background: var(--mint); font-size: .76rem; font-weight: 800; }
.gf-kb-card .gf-btn { width: 100%; }
`;

export default class KitBundles extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "gf-kit-bundles", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {
    const cfg = getConfig(this.config);
    const kits = rows<Record<string, any>>(cfg, "kits")
      .map((row) => ({ name: localizedString(row.name), items: linesOf(row.items), price: numOf(row.price), worth: numOf(row.worth), image: String(row.image || "").trim(), best: flag(row.best), badge: localizedString(row.badge), button: row.button, url: String(row.url || "") }))
      .filter((row) => row.name);
    return html`<section id="kits" class=${`gf-root gf-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="gf-wrap">
        ${heading(cfg)}
        ${kits.length ? html`<div class="gf-kb">${kits.map((kit, at) => html`<article class=${`gf-kb-card gf-rev ${kit.best ? "best" : ""}`} style=${`--i:${at}`}>
          ${kit.best && kit.badge ? html`<span class="gf-kb-badge">${kit.badge}</span>` : nothing}
          <figure>${kit.image ? html`<img src=${kit.image} alt=${kit.name} loading="lazy" />` : html`<span class="gf-ph"></span>`}</figure>
          <h3>${kit.name}</h3>
          ${kit.items.length ? html`<ul>${kit.items.map((line) => html`<li>${line}</li>`)}</ul>` : html`<span></span>`}
          <div>
            ${kit.price ? html`<p class="gf-kb-price"><b>${priceText(kit.price)}</b>${kit.worth > kit.price ? html`<s>${priceText(kit.worth)}</s><span>${t({ ar: "وفّري", en: "Save" })} ${localDigits(Math.round((1 - kit.price / kit.worth) * 100))}${t({ ar: "٪", en: "%" })}</span>` : nothing}</p>` : nothing}
            ${renderCta(kit.button, kit.url, kit.best ? "solid" : "ghost")}
          </div>
        </article>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
