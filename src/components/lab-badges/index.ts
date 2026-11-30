import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, linkHref, localizedString } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { mount } from "../../utils/section.js";
import { sectionStyle } from "../../utils/styles.js";
import { emptyCopy, heading, rows } from "../../utils/ui.js";

const css = `
.gf-lb { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 14px; }
.gf-lb-item { display: flex; align-items: center; gap: 14px; padding: 14px 18px 14px 14px; border-radius: 999px; background: var(--card); box-shadow: 0 14px 30px -26px rgba(45,27,36,.6); transition: transform .3s; }
html[dir="rtl"] .gf-lb-item { padding: 14px 14px 14px 18px; }
.gf-lb-item:hover { transform: translateY(-3px); }
.gf-lb-item figure { flex: none; width: 58px; aspect-ratio: 1; border-radius: 50%; overflow: hidden; display: grid; place-items: center; background: var(--lilac); color: var(--accent-2); font-family: var(--display); font-weight: 800; font-size: 1.3rem; }
.gf-lb-item img { width: 100%; height: 100%; object-fit: cover; }
.gf-lb-item b { display: block; }
.gf-lb-item small { color: var(--muted); }
`;

export default class LabBadges extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "gf-lab-badges", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {
    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), note: localizedString(row.note), logo: String(row.logo || "").trim(), url: linkHref(row.url) }))
      .filter((row) => row.name || row.logo);
    const inner = (row: (typeof items)[number]) => html`<figure>${row.logo ? html`<img src=${row.logo} alt=${row.name} loading="lazy" />` : html`<span aria-hidden="true">${row.name.slice(0, 1)}</span>`}</figure><div>${row.name ? html`<b>${row.name}</b>` : nothing}${row.note ? html`<small>${row.note}</small>` : nothing}</div>`;
    return html`<section id="brands" class=${`gf-root gf-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="gf-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="gf-lb">${items.map((row, at) => row.url
          ? html`<a class="gf-lb-item gf-rev" style=${`--i:${at % 4}`} href=${row.url}>${inner(row)}</a>`
          : html`<div class="gf-lb-item gf-rev" style=${`--i:${at % 4}`}>${inner(row)}</div>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
