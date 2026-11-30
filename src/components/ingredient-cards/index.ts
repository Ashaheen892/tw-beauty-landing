import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { mount } from "../../utils/section.js";
import { sectionStyle } from "../../utils/styles.js";
import { emptyCopy, heading, linesOf, localDigits, rows } from "../../utils/ui.js";

const css = `
.gf-ic { display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 16px; }
.gf-ic-card { position: relative; overflow: hidden; display: grid; gap: 10px; align-content: start; padding: 24px; border-radius: 28px; background: var(--tint); }
.gf-ic-card:nth-child(3n+1) { --tint: var(--peach); }
.gf-ic-card:nth-child(3n+2) { --tint: var(--mint); }
.gf-ic-card:nth-child(3n) { --tint: var(--lilac); }
.gf-ic-card b { font-family: var(--display); font-size: 2.6rem; font-weight: 800; line-height: 1; color: var(--ink); }
.gf-ic-card h3 { font-family: var(--display); font-size: 1.25rem; font-weight: 800; }
.gf-ic-card p { color: var(--ink-soft); font-size: .92rem; }
.gf-ic-card img { position: absolute; width: 84px; height: 84px; border-radius: 50%; object-fit: cover; top: 18px; inset-inline-end: 18px; box-shadow: 0 0 0 5px var(--card); }
.gf-ic-free { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin-top: 26px; }
.gf-ic-free li { padding: 8px 16px; border-radius: 999px; background: var(--card); font-weight: 700; font-size: .86rem; }
.gf-ic-free li::before { content: "⊘ "; color: var(--accent); }
`;

export default class IngredientCards extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "gf-ingredient-cards", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {
    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), value: localizedString(row.value), text: localizedString(row.text), image: String(row.image || "").trim() }))
      .filter((row) => row.name);
    const free = linesOf(cfg.free_from);
    return html`<section id="ingredients" class=${`gf-root gf-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="gf-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="gf-ic">${items.map((row, at) => html`<article class="gf-ic-card gf-rev" style=${`--i:${at}`}>
          ${row.image ? html`<img src=${row.image} alt="" loading="lazy" />` : nothing}
          ${row.value ? html`<b>${localDigits(row.value)}</b>` : nothing}
          <h3>${row.name}</h3>
          ${row.text ? html`<p>${row.text}</p>` : nothing}
        </article>`)}</div>` : emptyCopy()}
        ${free.length ? html`<ul class="gf-ic-free">${free.map((line) => html`<li>${line}</li>`)}</ul>` : nothing}
      </div>
    </section>`;
  }
}
