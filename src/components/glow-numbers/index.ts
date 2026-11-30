import { html, LitElement } from "lit";
import { property } from "lit/decorators.js";
import { flag, getConfig, localizedString } from "../../utils/config.js";
import { countUp } from "../../utils/count.js";
import { schemeOf } from "../../utils/landing.js";
import { mount } from "../../utils/section.js";
import { sectionStyle } from "../../utils/styles.js";
import { emptyCopy, heading, rows } from "../../utils/ui.js";

const css = `
.gf-gn { display: flex; flex-wrap: wrap; justify-content: center; gap: 18px; }
.gf-gn-item { display: grid; place-items: center; align-content: center; gap: 4px; width: 190px; aspect-ratio: 1; padding: 16px; text-align: center; border-radius: 46% 54% 52% 48% / 52% 44% 56% 48%; background: var(--tint); }
.gf-gn-item:nth-child(4n+1) { --tint: var(--peach); }
.gf-gn-item:nth-child(4n+2) { --tint: var(--mint); border-radius: 58% 42% 46% 54% / 44% 56% 44% 56%; }
.gf-gn-item:nth-child(4n+3) { --tint: var(--lilac); border-radius: 50% 50% 40% 60% / 60% 40% 60% 40%; }
.gf-gn-item:nth-child(4n) { --tint: var(--soft-2); }
.gf-gn-item b { font-family: var(--display); font-size: clamp(2rem, 4vw, 2.6rem); font-weight: 800; line-height: 1; }
.gf-gn-item span { color: var(--ink-soft); font-size: .86rem; font-weight: 700; max-width: 14ch; }
`;

export default class GlowNumbers extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  private stopCount = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "gf-glow-numbers", css);
  }

  disconnectedCallback() {
    this.stop();
    this.stopCount();
    super.disconnectedCallback();
  }

  protected updated() {
    const cfg = getConfig(this.config);
    if (cfg.count_up !== undefined && cfg.count_up !== "" && !flag(cfg.count_up)) return;
    this.stopCount();
    this.stopCount = countUp(this, ".gf-gn-item b");
  }

  render() {
    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ value: localizedString(row.value), label: localizedString(row.label) }))
      .filter((row) => row.value);
    return html`<section id="stats" class=${`gf-root gf-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="gf-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="gf-gn">${items.map((row, at) => html`<article class="gf-gn-item gf-rev" style=${`--i:${at}`}><b .textContent=${row.value}></b><span>${row.label}</span></article>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
