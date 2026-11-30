import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, isRtl, localizedString, t } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { mount } from "../../utils/section.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, linesOf } from "../../utils/ui.js";

const css = `
.gf-gc { display: grid; gap: clamp(22px, 4vw, 48px); align-items: center; }
@container (min-width: 880px) { .gf-gc { grid-template-columns: 1.1fr .9fr; } }
.gf-gc-box { position: relative; aspect-ratio: 4/3; border-radius: 30px; overflow: hidden; background: var(--soft); user-select: none; }
.gf-gc-box img, .gf-gc-box .gf-ph { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; border-radius: 0; }
.gf-gc-after { position: absolute; inset: 0; clip-path: inset(0 0 0 var(--split)); }
.gf-gc-box.is-rtl .gf-gc-after { clip-path: inset(0 var(--split) 0 0); }
.gf-gc-line { position: absolute; top: 0; bottom: 0; inset-inline-start: var(--split); width: 3px; translate: -50% 0; background: #fff; pointer-events: none; }
.gf-gc-box.is-rtl .gf-gc-line { translate: 50% 0; }
.gf-gc-line::after { content: "⟷"; position: absolute; top: 50%; left: 50%; translate: -50% -50%; display: grid; place-items: center; width: 46px; height: 46px; border-radius: 50%; background: #fff; color: var(--accent); font-weight: 800; box-shadow: 0 10px 20px -10px rgba(0,0,0,.5); }
.gf-gc-label { position: absolute; top: 14px; padding: 6px 14px; border-radius: 999px; background: rgba(255,255,255,.88); color: #2d1b24; font-size: .8rem; font-weight: 800; }
.gf-gc-label.a { inset-inline-start: 14px; }
.gf-gc-label.b { inset-inline-end: 14px; }
.gf-gc-range { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: ew-resize; }
.gf-gc-points { display: grid; gap: 12px; }
.gf-gc-points li { display: flex; align-items: center; gap: 12px; padding: 14px 18px; border-radius: 20px; background: var(--card); font-weight: 700; }
.gf-gc-points li::before { content: "✓"; display: grid; place-items: center; flex: none; width: 30px; height: 30px; border-radius: 50%; background: var(--mint); color: var(--ink); }
.gf-gc-note { margin-top: 12px; color: var(--muted); font-size: .8rem; }
`;

export default class GlowCompare extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  @state() private split = 50;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "gf-glow-compare", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {
    const cfg = getConfig(this.config);
    const before = String(cfg.before || "").trim();
    const after = String(cfg.after || "").trim();
    const points = linesOf(cfg.points);
    const rtl = isRtl();
    return html`<section id="compare" class=${`gf-root gf-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="gf-wrap">
        ${heading(cfg)}
        <div class="gf-gc">
          <div class=${`gf-gc-box gf-rev ${rtl ? "is-rtl" : ""}`} style=${`--split:${this.split}%`}>
            ${before ? html`<img src=${before} alt=${localizedString(cfg.before_label)} />` : html`<span class="gf-ph"></span>`}
            <div class="gf-gc-after">${after ? html`<img src=${after} alt=${localizedString(cfg.after_label)} />` : html`<span class="gf-ph"></span>`}</div>
            <span class="gf-gc-line" aria-hidden="true"></span>
            ${localizedString(cfg.before_label) ? html`<span class="gf-gc-label a">${localizedString(cfg.before_label)}</span>` : nothing}
            ${localizedString(cfg.after_label) ? html`<span class="gf-gc-label b">${localizedString(cfg.after_label)}</span>` : nothing}
            <input class="gf-gc-range" type="range" min="0" max="100" .value=${String(this.split)} aria-label=${t({ ar: "اسحبي للمقارنة", en: "Drag to compare" })} @input=${(e: Event) => { this.split = Number((e.target as HTMLInputElement).value); }} />
          </div>
          <div class="gf-rev" style="--i:1">
            ${points.length ? html`<ul class="gf-gc-points">${points.map((line) => html`<li>${line}</li>`)}</ul>` : nothing}
            ${localizedString(cfg.note) ? html`<p class="gf-gc-note">${localizedString(cfg.note)}</p>` : nothing}
          </div>
        </div>
      </div>
    </section>`;
  }
}
