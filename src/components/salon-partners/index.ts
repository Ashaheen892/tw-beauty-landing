import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, linkHref, localizedString } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { mount } from "../../utils/section.js";
import { sectionStyle } from "../../utils/styles.js";
import { emptyCopy, heading, rows } from "../../utils/ui.js";

const css = `
.gf-pt { position: relative; padding: clamp(24px, 4vw, 44px); border-radius: 36px; background: var(--lilac); overflow: hidden; }
.gf-pt-row { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; }
.gf-pt-item { display: inline-flex; align-items: center; gap: 10px; min-height: 64px; padding: 10px 22px; border-radius: 999px; background: var(--card); font-weight: 800; transform: rotate(var(--r)); transition: transform .3s; }
.gf-pt-item:hover { transform: rotate(0) scale(1.04); }
.gf-pt-item img { height: 34px; width: auto; max-width: 110px; object-fit: contain; }
.gf-pt-item small { padding: 3px 10px; border-radius: 999px; background: var(--peach); color: var(--accent); font-size: .72rem; }
.gf-pt-text { margin-top: 18px; text-align: center; color: var(--ink-soft); }
`;

export default class SalonPartners extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "gf-salon-partners", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {
    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), role: localizedString(row.role), logo: String(row.logo || "").trim(), url: linkHref(row.url) }))
      .filter((row) => row.name || row.logo);
    const tilt = ["-2deg", "1.5deg", "-1deg", "2deg", "0deg"];
    const inner = (row: (typeof items)[number]) => html`${row.logo ? html`<img src=${row.logo} alt=${row.name} loading="lazy" />` : html`<span>${row.name}</span>`}${row.role ? html`<small>${row.role}</small>` : nothing}`;
    return html`<section id="partners" class=${`gf-root gf-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="gf-wrap">
        ${heading({ kicker: cfg.kicker, title: cfg.title })}
        ${items.length ? html`<div class="gf-pt gf-rev">
          <div class="gf-pt-row">${items.map((row, at) => row.url
            ? html`<a class="gf-pt-item" style=${`--r:${tilt[at % tilt.length]}`} href=${row.url}>${inner(row)}</a>`
            : html`<span class="gf-pt-item" style=${`--r:${tilt[at % tilt.length]}`}>${inner(row)}</span>`)}</div>
          ${localizedString(cfg.text) ? html`<p class="gf-pt-text">${localizedString(cfg.text)}</p>` : nothing}
        </div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
