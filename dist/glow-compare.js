var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: !0 });
import { nothing, html, LitElement } from "lit";
import { property, state } from "lit/decorators.js";
function getConfig(raw) {
  return raw ? raw.component && typeof raw.component == "object" ? raw.component : raw : {};
}
__name(getConfig, "getConfig");
function getLocale() {
  var _a, _b, _c;
  const lang = ((_c = (_b = (_a = window.Salla) == null ? void 0 : _a.lang) == null ? void 0 : _b.getLocale) == null ? void 0 : _c.call(_b)) || document.documentElement.lang || "ar";
  return String(lang).toLowerCase().startsWith("en") ? "en" : "ar";
}
__name(getLocale, "getLocale");
function isRtl() {
  return (document.documentElement.dir || (getLocale() === "ar" ? "rtl" : "ltr")) === "rtl";
}
__name(isRtl, "isRtl");
function localizedString(value) {
  if (value == null || value === "") return "";
  if (typeof value == "string") return value;
  if (typeof value == "object") {
    const obj = value, text = obj[getLocale()] || obj.ar || obj.en;
    return typeof text == "string" ? text : "";
  }
  return String(value);
}
__name(localizedString, "localizedString");
function t(strings) {
  return getLocale() === "ar" ? strings.ar : strings.en;
}
__name(t, "t");
function unwrapValue(value) {
  var _a;
  return Array.isArray(value) ? unwrapValue(((_a = value[0]) == null ? void 0 : _a.value) ?? value[0] ?? "") : value && typeof value == "object" && "value" in value ? value.value : value ?? "";
}
__name(unwrapValue, "unwrapValue");
function watchLocale(host) {
  const update = /* @__PURE__ */ __name(() => host.requestUpdate(), "update");
  return window.addEventListener("language-changed", update), () => window.removeEventListener("language-changed", update);
}
__name(watchLocale, "watchLocale");
function schemeOf(cfg) {
  const scheme = String(unwrapValue(cfg.color_scheme) || "auto");
  return scheme === "dark" ? "gf-dark" : scheme === "light" ? "gf-light" : "gf-auto";
}
__name(schemeOf, "schemeOf");
function markEditing() {
  var _a, _b;
  const root = document.documentElement, read = /* @__PURE__ */ __name(() => {
    var _a2, _b2;
    let on = !0;
    try {
      const salla = window.Salla;
      on = window.self !== window.top || ((_b2 = (_a2 = salla == null ? void 0 : salla.config) == null ? void 0 : _a2.get) == null ? void 0 : _b2.call(_a2, "page.is_landing_page")) !== !0;
    } catch {
      on = !0;
    }
    root.dataset.lpEditing = on ? "1" : "0";
  }, "read");
  if (!root.dataset.lpEditing) {
    read();
    try {
      (_b = (_a = window.Salla) == null ? void 0 : _a.onReady) == null || _b.call(_a, read);
    } catch {
    }
  }
}
__name(markEditing, "markEditing");
function injectStyles(id, css2) {
  markEditing();
  let style = document.getElementById(id);
  style || (style = document.createElement("style"), style.id = id, document.head.appendChild(style)), style.textContent !== css2 && (style.textContent = css2);
}
__name(injectStyles, "injectStyles");
const KIT_FONT = "https://fonts.googleapis.com/css2?family=Baloo+Bhaijaan+2:wght@500;700;800&family=Almarai:wght@300;400;700&display=swap";
function setKitFont(on) {
  if (document.documentElement.classList.toggle("gf-kit-font", on), document.getElementById("gf-fonts")) return;
  const link = document.createElement("link");
  link.id = "gf-fonts", link.rel = "stylesheet", link.href = KIT_FONT, document.head.appendChild(link);
}
__name(setKitFont, "setKitFont");
function injectFonts() {
  document.documentElement.classList.contains("gf-kit-font") && setKitFont(!0);
}
__name(injectFonts, "injectFonts");
function sectionStyle(cfg) {
  return cfg.bg_color ? `--gf-section-bg:${cfg.bg_color}` : "";
}
__name(sectionStyle, "sectionStyle");
function watchReveal(host) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window))
    return host.querySelectorAll(".gf-rev").forEach((el) => el.classList.add("in")), () => {
    };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      entry.isIntersecting && (entry.target.classList.add("in"), io.unobserve(entry.target));
    });
  }, { threshold: 0.12 }), scan = /* @__PURE__ */ __name(() => host.querySelectorAll(".gf-rev:not(.in)").forEach((el) => io.observe(el)), "scan"), mo = new MutationObserver(scan);
  return mo.observe(host, { childList: !0, subtree: !0 }), scan(), () => {
    io.disconnect(), mo.disconnect();
  };
}
__name(watchReveal, "watchReveal");
const LIGHT = "--ink:#2d1b24; --ink-soft:#4a3340; --muted:#8a6f7b; --line:#f3d9cf; --page:#fff6f2; --card:#ffffff; --soft:#ffe9e1; --soft-2:#ffd8cb; --accent:#f07a5c; --accent-2:#8f7ae0; --mint:#d9f1e6; --lilac:#ece4ff; --peach:#ffece4;", DARK = "--ink:#fbecef; --ink-soft:#ead3da; --muted:#c3a3b0; --line:rgba(251,236,239,.14); --page:#1c1218; --card:#261922; --soft:#33212c; --soft-2:#402937; --accent:#ff9a7f; --accent-2:#b3a3ff; --mint:#20352d; --lilac:#2c2440; --peach:#3a2420;", baseCss = `
html[data-lp-editing="0"] .gf-empty, html[data-lp-editing="0"] .gf-hint { display: none !important; }
.gf-host { display: block; width: 100%; min-width: 0; container-type: inline-size; }
body:has(.gf-host) { background: #fff6f2; }
html.gf-mode-light { ${LIGHT} }
html.gf-mode-dark { ${DARK} }
html.gf-mode-dark body:has(.gf-host) { background: #1c1218; }
.component-card:has(> .gf-host:not(:empty)) { min-height: 0; }
.gf-root {
  ${LIGHT}
  --max:1200px; --pad:clamp(18px,4vw,44px);
  --display:inherit; --sans:inherit;
  display: block; box-sizing: border-box; color: var(--ink); background: var(--gf-section-bg, var(--page)); font-family: var(--font-main, inherit); line-height: 1.75;
  -webkit-font-smoothing: antialiased;
}
html.gf-kit-font .gf-root { --display:'Baloo Bhaijaan 2', sans-serif; --sans:'Almarai', system-ui, sans-serif; font-family: var(--sans); }
.gf-root.gf-light { ${LIGHT} }
.gf-root.gf-dark, html.gf-mode-dark .gf-root.gf-auto { ${DARK} }
@media (prefers-color-scheme: dark) {
  html:not(.gf-mode-light) body:has(.gf-host) { background: #1c1218; }
  html:not(.gf-mode-light) .gf-root.gf-auto { ${DARK} }
}
.gf-root *, .gf-root *::before, .gf-root *::after { box-sizing: border-box; }
.gf-root img { max-width: 100%; display: block; }
.gf-root a { color: inherit; text-decoration: none; }
.gf-root h1, .gf-root h2, .gf-root h3, .gf-root h4, .gf-root p, .gf-root ul, .gf-root ol, .gf-root figure { margin: 0; }
.gf-root ul, .gf-root ol { padding: 0; list-style: none; }
.gf-root button, .gf-root a, .gf-root input, .gf-root select { font: inherit; }
.gf-wrap { max-width: var(--max); margin-inline: auto; padding-inline: var(--pad); }
.gf-sec { padding-block: clamp(56px, 8vw, 112px); }
.gf-head { max-width: 680px; margin: 0 auto clamp(28px, 4vw, 52px); text-align: center; }
.gf-head.is-start { margin-inline: 0; text-align: start; }
.gf-lead { color: var(--muted); margin-top: 10px; }
.gf-btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 3rem; padding: 12px 28px; font-weight: 600; cursor: pointer; text-decoration: none; transition: background .3s, color .3s, border-color .3s, transform .3s; border: 1px solid var(--color-primary, var(--accent)); background: var(--color-primary, var(--accent)); color: var(--color-primary-reverse, #fff); }
.gf-root a.gf-btn, .gf-root button.gf-btn { color: var(--color-primary-reverse, #fff); }
.gf-root a.gf-btn.ghost, .gf-root button.gf-btn.ghost { background: transparent; color: var(--ink); border-color: var(--line); }
.gf-root a.gf-btn.ghost:hover, .gf-root button.gf-btn.ghost:hover { border-color: var(--ink); }
.gf-root a.gf-btn.light, .gf-root button.gf-btn.light { background: #fff; border-color: #fff; color: #1a1a1a; }
.gf-btn:focus-visible, .gf-root a:focus-visible, .gf-root button:focus-visible, .gf-root input:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
.gf-rev { opacity: 0; transform: translateY(22px); transition: opacity .8s cubic-bezier(.2,.7,.2,1), transform .8s cubic-bezier(.2,.7,.2,1); transition-delay: calc(var(--i, 0) * 90ms); }
.gf-rev.in { opacity: 1; transform: none; }
.gf-empty { padding: 1.2rem; border: 1px dashed var(--line); color: var(--muted); text-align: center; }
.gf-ph { display: block; width: 100%; height: 100%; min-height: 120px; background: linear-gradient(135deg, var(--soft), var(--soft-2)); }
.gf-hint { font-size: .72rem; color: var(--muted); }
.gf-kicker { display: inline-flex; align-items: center; gap: 8px; margin: 0 0 12px; padding: 6px 14px; border-radius: 999px; background: var(--lilac); color: var(--accent-2); font-size: .8rem; font-weight: 700; }
.gf-kicker::before { content: ""; width: 8px; height: 8px; border-radius: 50%; background: var(--accent); }
.gf-h2 { font-family: var(--display); font-weight: 800; font-size: clamp(1.9rem, 4.2vw, 3.1rem); line-height: 1.2; }
.gf-btn { border-radius: 999px; box-shadow: 0 12px 24px -12px color-mix(in srgb, var(--color-primary, var(--accent)) 70%, transparent); }
.gf-btn:hover { transform: translateY(-2px) scale(1.02); }
.gf-blob { position: absolute; border-radius: 50%; filter: blur(40px); opacity: .55; pointer-events: none; }
.gf-card { background: var(--card); border-radius: 26px; box-shadow: 0 18px 40px -30px rgba(45,27,36,.4); }
.gf-ph { border-radius: 22px; background: linear-gradient(135deg, var(--peach), var(--lilac)); }
@media (prefers-reduced-motion: reduce) {
  .gf-rev { opacity: 1; transform: none; transition: none; }
  .gf-root *, .gf-root *::before, .gf-root *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; }
}
`;
function mount(host, id, css2) {
  host.classList.add("gf-host"), injectFonts(), injectStyles("gf-base", baseCss), injectStyles(id, css2);
  const stopLocale = watchLocale(host), stopReveal = watchReveal(host);
  return () => {
    stopLocale(), stopReveal();
  };
}
__name(mount, "mount");
function linesOf(value) {
  return localizedString(value).split(`
`).map((line) => line.trim()).filter(Boolean);
}
__name(linesOf, "linesOf");
function heading(cfg, extra = "") {
  const kicker = localizedString(cfg.kicker), title = localizedString(cfg.title), text = localizedString(cfg.text);
  return !kicker && !title && !text ? nothing : html`<header class="gf-head ${extra}">
    ${kicker ? html`<p class="gf-kicker">${kicker}</p>` : nothing}
    ${title ? html`<h2 class="gf-h2">${title}</h2>` : nothing}
    ${text ? html`<p class="gf-lead">${text}</p>` : nothing}
  </header>`;
}
__name(heading, "heading");
var __defProp2 = Object.defineProperty, __decorateClass = /* @__PURE__ */ __name((decorators, target, key, kind) => {
  for (var result = void 0, i = decorators.length - 1, decorator; i >= 0; i--)
    (decorator = decorators[i]) && (result = decorator(target, key, result) || result);
  return result && __defProp2(target, key, result), result;
}, "__decorateClass");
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
`, _GlowCompare = class _GlowCompare extends LitElement {
  constructor() {
    super(...arguments), this.split = 50, this.stop = () => {
    };
  }
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), this.stop = mount(this, "gf-glow-compare", css);
  }
  disconnectedCallback() {
    this.stop(), super.disconnectedCallback();
  }
  render() {
    const cfg = getConfig(this.config), before = String(cfg.before || "").trim(), after = String(cfg.after || "").trim(), points = linesOf(cfg.points), rtl = isRtl();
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
            <input class="gf-gc-range" type="range" min="0" max="100" .value=${String(this.split)} aria-label=${t({ ar: "اسحبي للمقارنة", en: "Drag to compare" })} @input=${(e) => {
      this.split = Number(e.target.value);
    }} />
          </div>
          <div class="gf-rev" style="--i:1">
            ${points.length ? html`<ul class="gf-gc-points">${points.map((line) => html`<li>${line}</li>`)}</ul>` : nothing}
            ${localizedString(cfg.note) ? html`<p class="gf-gc-note">${localizedString(cfg.note)}</p>` : nothing}
          </div>
        </div>
      </div>
    </section>`;
  }
};
__name(_GlowCompare, "GlowCompare");
let GlowCompare = _GlowCompare;
__decorateClass([
  property({ type: Object })
], GlowCompare.prototype, "config");
__decorateClass([
  state()
], GlowCompare.prototype, "split");
typeof GlowCompare < "u" && GlowCompare.registerSallaComponent("salla-glow-compare");
export {
  GlowCompare as default
};
