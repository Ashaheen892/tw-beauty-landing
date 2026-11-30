import { html, LitElement } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { mount } from "../../utils/section.js";
import { sectionStyle } from "../../utils/styles.js";
import { emptyCopy, heading, rows } from "../../utils/ui.js";

const css = `
.gf-bf { max-width: 820px; margin-inline: auto; display: grid; gap: 10px; }
.gf-bf details { border-radius: 26px; background: var(--card); transition: background .3s; }
.gf-bf details[open] { background: var(--peach); }
.gf-bf summary { list-style: none; display: flex; justify-content: space-between; align-items: center; gap: 14px; padding: 18px 22px; font-weight: 800; cursor: pointer; }
.gf-bf summary::-webkit-details-marker { display: none; }
.gf-bf summary::after { content: "+"; flex: none; display: grid; place-items: center; width: 34px; height: 34px; border-radius: 50%; background: var(--lilac); color: var(--accent-2); font-size: 1.2rem; transition: transform .3s; }
.gf-bf details[open] summary::after { transform: rotate(45deg); background: var(--accent); color: #fff; }
.gf-bf p { padding: 0 22px 20px; color: var(--ink-soft); }
`;

export default class BeautyFaq extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "gf-beauty-faq", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {
    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ q: localizedString(row.q), a: localizedString(row.a) }))
      .filter((row) => row.q);
    return html`<section id="faq" class=${`gf-root gf-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="gf-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="gf-bf">${items.map((row, at) => html`<details class="gf-rev" style=${`--i:${at % 4}`} ?open=${at === 0}><summary>${row.q}</summary><p>${row.a}</p></details>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
