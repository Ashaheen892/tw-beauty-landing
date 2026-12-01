import { html, LitElement, nothing, render } from "lit";
import { property, state } from "lit/decorators.js";
import { flag, getConfig, localizedString, t } from "../../utils/config.js";
import { renderCta, schemeOf } from "../../utils/landing.js";
import { mount } from "../../utils/section.js";
import { numOf } from "../../utils/ui.js";

const css = `
.gf-burst-host.gf-host { height: 0; min-height: 0; overflow: visible; background: transparent; container-type: normal; }
.gf-burst-layer { height: 0; overflow: visible; }
.gf-burst-hint { margin: 12px; text-align: center; }
.gf-burst-bubble { position: fixed; z-index: 70; bottom: 22px; left: 50%; transform: translateX(-50%); min-width: 4.6rem; min-height: 4.6rem; padding: 0 16px; border: 0; border-radius: 999px; background: var(--color-primary, var(--accent)); color: var(--color-primary-reverse, #fff); font-family: var(--font-main, inherit); font-weight: 700; cursor: pointer; box-shadow: 0 0 0 8px color-mix(in srgb, var(--color-primary, var(--accent)) 28%, transparent), 0 16px 30px rgb(240 122 92 / 35%); }
.gf-burst-back { position: fixed; z-index: 120; inset: 0; display: flex; align-items: flex-end; justify-content: center; padding: 0; background: rgb(45 27 36 / 28%); backdrop-filter: blur(8px); }
.gf-burst-sheet { width: min(520px, 100%); max-height: min(78vh, 680px); overflow: auto; display: grid; justify-items: center; gap: 12px; padding: 16px 22px 28px; border-radius: 36px 36px 0 0; background: var(--card, #fff); color: var(--ink, #2d1b24); font-family: var(--font-main, inherit); text-align: center; box-shadow: 0 -20px 50px rgb(45 27 36 / 18%); }
.gf-burst-sheet button, .gf-burst-sheet a { font: inherit; }
.gf-burst-bar { width: 100%; display: flex; justify-content: space-between; align-items: center; min-height: 42px; }
.gf-burst-x { width: 42px; height: 42px; border: 0; border-radius: 50%; background: var(--soft, #f6e7ea); color: inherit; cursor: pointer; font-size: 1.2rem; }
.gf-burst-kicker { margin: 0; font-size: .78rem; color: var(--accent, #f07a5c); }
.gf-burst-shot { width: min(100%, 420px); height: 168px; margin: 0; border-radius: 999px; overflow: hidden; }
.gf-burst-shot img { width: 100%; height: 100%; object-fit: cover; display: block; }
.gf-burst-sheet h2 { margin: 0; max-width: 16em; font-size: clamp(1.45rem, 4vw, 1.9rem); line-height: 1.3; text-wrap: balance; }
.gf-burst-shade { margin: 0; justify-self: center; display: inline-flex; align-items: center; gap: 8px; padding: 6px 14px; border-radius: 999px; background: var(--soft, #f6e7ea); font-size: .88rem; }
.gf-burst-shade i { width: 18px; height: 18px; flex: none; border-radius: 50%; background: var(--color-primary, #f07a5c); box-shadow: inset 0 0 0 3px #fff; }
.gf-burst-text { margin: 0; max-width: 34ch; }
.gf-burst-price { margin: 0; display: flex; gap: 10px; align-items: baseline; justify-content: center; }
.gf-burst-price b { font-size: 1.4rem; }
.gf-burst-price s { color: var(--muted, #8a7380); }
.gf-burst-sheet .gf-btn { width: min(100%, 420px); border-radius: 999px; }
html.gf-burst-lock { overflow: hidden; }
html.gf-burst-lock .gf-burst-bubble, html.gf-burst-lock .gf-dock { visibility: hidden; }
@media (prefers-reduced-motion: reduce) {
  .gf-burst-back, .gf-burst-sheet { animation: none; }
}
`;

const shutKey = "gf-shade-burst-shut";

export default class ShadeBurst extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  @state() private open = false;
  private stop = () => {};
  private layerEl: HTMLElement | null = null;
  private wait = 0;
  private started = false;
  private onKey = (e: KeyboardEvent) => { if (e.key === "Escape") this.shut(); };

  protected createRenderRoot() { return this; }

  connectedCallback() {
    super.connectedCallback();
    this.classList.add("gf-burst-host");
    this.stop = mount(this, "gf-shade-burst", css);
    this.kick();
  }

  disconnectedCallback() {
    this.stop();
    if (this.layerEl) { render(nothing, this.layerEl); this.layerEl.remove(); this.layerEl = null; }
    window.clearTimeout(this.wait);
    window.removeEventListener("keydown", this.onKey);
    document.documentElement.classList.remove("gf-burst-lock");
    super.disconnectedCallback();
  }

  private kick() {
    if (this.started || !Object.keys(getConfig(this.config)).length) return;
    this.started = true;
    this.arm();
  }

  private editing() { return document.documentElement.dataset.lpEditing !== "0"; }

  private remembered() {
    try { return sessionStorage.getItem(shutKey) === "1"; } catch { return false; }
  }

  private arm() {
    const cfg = getConfig(this.config);
    if (!flag(cfg.show)) return;
    if (this.editing()) { this.open = true; return; }
    if (flag(cfg.once) && this.remembered()) return;
    this.wait = window.setTimeout(() => { this.open = true; }, Math.max(0, numOf(cfg.delay, 3)) * 1000);
  }

  private shut() {
    this.open = false;
    if (!this.editing()) {
      try { sessionStorage.setItem(shutKey, "1"); } catch { /* private mode */ }
    }
  }

  updated(changed: Map<string, unknown>) {
    if (changed.has("config")) this.kick();
    const live = this.open && flag(getConfig(this.config).show);
    document.documentElement.classList.toggle("gf-burst-lock", live);
    if (live) window.addEventListener("keydown", this.onKey);
    else window.removeEventListener("keydown", this.onKey);
    this.paint();
  }

  private ensureLayer() {
    if (this.layerEl?.isConnected) return this.layerEl;
    const el = document.createElement("div");
    el.className = "gf-burst-layer";
    document.body.appendChild(el);
    this.layerEl = el;
    return el;
  }

  private paint() { render(this.overlay(), this.ensureLayer()); }

  render() {
    const cfg = getConfig(this.config);
    const title = localizedString(cfg.title);
    const text = localizedString(cfg.text);
    const image = String(cfg.image || "").trim();
    const filled = Boolean(title || text || image || localizedString(cfg.price));
    const show = flag(cfg.show);
    return html`${!filled ? html`<p class="gf-hint gf-burst-hint">${t({ ar: "أضف نص فقاعة العرض من الإعدادات", en: "Add the offer bubble text in the settings" })}</p>` : nothing}`;
  }

  private overlay() {
    const cfg = getConfig(this.config);
    const title = localizedString(cfg.title);
    const text = localizedString(cfg.text);
    const image = String(cfg.image || "").trim();
    const filled = Boolean(title || text || image || localizedString(cfg.price));
    const show = flag(cfg.show);
    const bubble = localizedString(cfg.bubble) || t({ ar: "عرض", en: "Offer" });
    if (!show || !filled) return nothing;
    return html`
      <button type="button" class="gf-burst-bubble" @click=${() => { this.open = true; }}>${bubble}</button>
      ${this.open ? html`
        <div class="gf-burst-back" @click=${() => this.shut()}>
          <div class=${`gf-root gf-burst-sheet ${schemeOf(cfg)}`} role="dialog" aria-modal="true" aria-label=${title || t({ ar: "عرض", en: "Offer" })} @click=${(e: Event) => e.stopPropagation()}>
            <div class="gf-burst-bar">
              ${localizedString(cfg.kicker) ? html`<p class="gf-burst-kicker">${localizedString(cfg.kicker)}</p>` : html`<span></span>`}
              <button type="button" class="gf-burst-x" aria-label=${t({ ar: "إغلاق", en: "Close" })} @click=${() => this.shut()}>×</button>
            </div>
            ${image ? html`<figure class="gf-burst-shot"><img src=${image} alt=${title} /></figure>` : nothing}
            ${title ? html`<h2>${title}</h2>` : nothing}
            ${localizedString(cfg.shade) ? html`<p class="gf-burst-shade"><i></i>${localizedString(cfg.shade)}</p>` : nothing}
            ${text ? html`<p class="gf-burst-text">${text}</p>` : nothing}
            ${localizedString(cfg.price) || localizedString(cfg.old_price) ? html`<p class="gf-burst-price">${localizedString(cfg.price) ? html`<b>${localizedString(cfg.price)}</b>` : nothing}${localizedString(cfg.old_price) ? html`<s>${localizedString(cfg.old_price)}</s>` : nothing}</p>` : nothing}
            <div @click=${(e: Event) => { if ((e.target as HTMLElement).closest(".gf-btn")) this.shut(); }}>${renderCta(cfg.button, String(cfg.url || ""))}</div>
          </div>
        </div>
      ` : nothing}
    `;
  }
}
