import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { mount } from "../../utils/section.js";
import { sectionStyle } from "../../utils/styles.js";
import { emptyCopy, heading, localDigits, numOf, rows } from "../../utils/ui.js";

const css = `
.gf-sr-top { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 10px 14px; margin-bottom: 24px; }
.gf-sr-score { display: inline-flex; align-items: baseline; gap: 6px; padding: 10px 18px; border-radius: 999px; background: var(--card); }
.gf-sr-score b { font-family: var(--display); font-size: 1.8rem; font-weight: 800; }
.gf-sr-top button { min-height: 40px; padding: 6px 16px; border: 0; border-radius: 999px; background: var(--soft); color: var(--ink-soft); font-weight: 700; cursor: pointer; }
.gf-sr-top button[aria-pressed="true"] { background: var(--accent-2); color: #fff; }
.gf-sr { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 16px; }
.gf-sr-card { display: grid; gap: 12px; align-content: start; padding: 22px; border-radius: 26px 26px 26px 6px; background: var(--card); }
html[dir="rtl"] .gf-sr-card { border-radius: 26px 26px 6px 26px; }
.gf-sr-card header { display: flex; align-items: center; gap: 10px; }
.gf-sr-card header span { display: grid; place-items: center; width: 42px; height: 42px; border-radius: 50%; background: var(--peach); color: var(--accent); font-weight: 800; }
.gf-sr-card header small { display: block; color: var(--muted); }
.gf-sr-stars { color: #f5a623; letter-spacing: .08em; }
.gf-sr-type { width: fit-content; padding: 3px 10px; border-radius: 999px; background: var(--mint); font-size: .74rem; font-weight: 800; }
`;

export default class SkinReviews extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  @state() private type = "";
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "gf-skin-reviews", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {
    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), city: localizedString(row.city), text: localizedString(row.text), type: localizedString(row.type), stars: Math.min(5, Math.max(1, numOf(row.stars, 5))) }))
      .filter((row) => row.text);
    const types = [...new Set(items.map((row) => row.type).filter(Boolean))];
    const shown = this.type ? items.filter((row) => row.type === this.type) : items;
    return html`<section id="reviews" class=${`gf-root gf-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="gf-wrap">
        ${heading(cfg)}
        <div class="gf-sr-top">
          ${localizedString(cfg.score) ? html`<span class="gf-sr-score"><b>${localDigits(localizedString(cfg.score))}</b>${localizedString(cfg.score_label)}</span>` : nothing}
          ${types.length > 1 ? html`<button type="button" aria-pressed=${this.type ? "false" : "true"} @click=${() => { this.type = ""; }}>${t({ ar: "كل أنواع البشرة", en: "All skin types" })}</button>${types.map((type) => html`<button type="button" aria-pressed=${this.type === type ? "true" : "false"} @click=${() => { this.type = type; }}>${type}</button>`)}` : nothing}
        </div>
        ${shown.length ? html`<div class="gf-sr">${shown.map((row, at) => html`<article class="gf-sr-card gf-rev" style=${`--i:${at % 3}`}>
          <header><span aria-hidden="true">${row.name.slice(0, 1)}</span><div><b>${row.name}</b>${row.city ? html`<small>${row.city}</small>` : nothing}</div></header>
          <span class="gf-sr-stars" aria-label=${`${row.stars}/5`}>${"★".repeat(row.stars)}${"☆".repeat(5 - row.stars)}</span>
          <p>${row.text}</p>
          ${row.type ? html`<span class="gf-sr-type">${row.type}</span>` : nothing}
        </article>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
