import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { renderCta, schemeOf } from "../../utils/landing.js";
import { mount } from "../../utils/section.js";
import { sectionStyle } from "../../utils/styles.js";
import { emptyCopy, heading, rows } from "../../utils/ui.js";

const css = `
.gf-sm { display: grid; gap: clamp(22px, 4vw, 48px); align-items: center; padding: clamp(20px, 4vw, 44px); }
@container (min-width: 880px) { .gf-sm { grid-template-columns: .85fr 1.15fr; } }
.gf-sm-preview { display: grid; justify-items: center; gap: 14px; text-align: center; }
.gf-sm-dot { width: min(240px, 70vw); aspect-ratio: 1; border-radius: 50%; background: radial-gradient(circle at 34% 30%, color-mix(in srgb, var(--c) 60%, #fff), var(--c) 60%); box-shadow: 0 30px 60px -30px var(--c), inset 0 -16px 30px rgba(0,0,0,.08); transition: background .4s; }
.gf-sm-preview h3 { font-family: var(--display); font-size: 1.8rem; font-weight: 800; }
.gf-sm-preview p { color: var(--muted); max-width: 34ch; }
.gf-sm-tone { padding: 4px 12px; border-radius: 999px; background: var(--mint); color: var(--ink-soft); font-size: .78rem; font-weight: 700; }
.gf-sm-filter { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 18px; }
.gf-sm-filter button { min-height: 40px; padding: 6px 16px; border: 0; border-radius: 999px; background: var(--soft); color: var(--ink-soft); font-weight: 700; cursor: pointer; }
.gf-sm-filter button[aria-pressed="true"] { background: var(--ink); color: var(--page); }
.gf-sm-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(78px, 1fr)); gap: 14px 10px; }
.gf-sm-grid button { display: grid; justify-items: center; gap: 6px; padding: 0; border: 0; background: none; color: var(--ink); cursor: pointer; font-size: .76rem; font-weight: 700; }
.gf-sm-grid i { width: 58px; aspect-ratio: 1; border-radius: 50%; background: var(--c); box-shadow: 0 0 0 3px var(--card), 0 8px 18px -10px rgba(0,0,0,.5); transition: transform .3s, box-shadow .3s; }
.gf-sm-grid button:hover i { transform: scale(1.08); }
.gf-sm-grid button[aria-pressed="true"] i { box-shadow: 0 0 0 3px var(--card), 0 0 0 6px var(--accent); }
`;

export default class ShadeMatch extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  @state() private tone = "";
  @state() private pick = 0;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "gf-shade-match", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {
    const cfg = getConfig(this.config);
    const shades = rows<Record<string, any>>(cfg, "shades")
      .map((row) => ({ name: localizedString(row.name), color: String(row.color || "#e0b89a"), tone: localizedString(row.tone), text: localizedString(row.text) }))
      .filter((row) => row.name);
    const tones = [...new Set(shades.map((row) => row.tone).filter(Boolean))];
    const shown = this.tone ? shades.filter((row) => row.tone === this.tone) : shades;
    const shade = shades[Math.min(this.pick, Math.max(0, shades.length - 1))];
    return html`<section id="shades" class=${`gf-root gf-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="gf-wrap">
        ${heading(cfg)}
        ${shade ? html`<div class="gf-sm gf-card gf-rev">
          <div class="gf-sm-preview" aria-live="polite">
            <span class="gf-sm-dot" style=${`--c:${shade.color}`} aria-hidden="true"></span>
            ${shade.tone ? html`<span class="gf-sm-tone">${shade.tone}</span>` : nothing}
            <h3>${shade.name}</h3>
            ${shade.text ? html`<p>${shade.text}</p>` : nothing}
            ${renderCta(cfg.button, String(cfg.url || ""))}
          </div>
          <div>
            ${tones.length > 1 ? html`<div class="gf-sm-filter" role="group" aria-label=${localizedString(cfg.filter_label) || t({ ar: "درجة البشرة", en: "Undertone" })}>
              <button type="button" aria-pressed=${this.tone ? "false" : "true"} @click=${() => { this.tone = ""; }}>${t({ ar: "الكل", en: "All" })}</button>
              ${tones.map((tone) => html`<button type="button" aria-pressed=${this.tone === tone ? "true" : "false"} @click=${() => { this.tone = tone; }}>${tone}</button>`)}
            </div>` : nothing}
            <div class="gf-sm-grid">${shown.map((row) => html`<button type="button" aria-pressed=${row === shade ? "true" : "false"} @click=${() => { this.pick = shades.indexOf(row); }}><i style=${`--c:${row.color}`}></i>${row.name}</button>`)}</div>
          </div>
        </div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
