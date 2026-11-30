import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { mount } from "../../utils/section.js";
import { sectionStyle } from "../../utils/styles.js";
import { emptyCopy, heading, localDigits, rows } from "../../utils/ui.js";

const css = `
.gf-rs-tabs { display: flex; justify-content: center; gap: 6px; width: fit-content; margin: 0 auto 28px; padding: 6px; border-radius: 999px; background: var(--card); }
.gf-rs-tabs button { min-height: 44px; padding: 8px 22px; border: 0; border-radius: 999px; background: none; color: var(--ink-soft); font-weight: 800; cursor: pointer; }
.gf-rs-tabs button[aria-selected="true"] { background: var(--accent); color: #fff; }
.gf-rs { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 16px; }
.gf-rs-card { position: relative; display: grid; gap: 10px; align-content: start; padding: 18px; border-radius: 26px; background: var(--card); }
.gf-rs-card figure { aspect-ratio: 1; border-radius: 20px; overflow: hidden; background: var(--peach); }
.gf-rs-card img, .gf-rs-card .gf-ph { width: 100%; height: 100%; object-fit: cover; }
.gf-rs-num { position: absolute; top: 10px; inset-inline-start: 10px; display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; background: var(--card); color: var(--accent); font-family: var(--display); font-weight: 800; box-shadow: 0 8px 16px -10px rgba(0,0,0,.4); }
.gf-rs-card h3 { font-family: var(--display); font-weight: 800; font-size: 1.15rem; }
.gf-rs-card small { width: fit-content; padding: 3px 10px; border-radius: 999px; background: var(--lilac); color: var(--accent-2); font-weight: 700; }
.gf-rs-card p { color: var(--muted); font-size: .9rem; }
`;

export default class RoutineSteps extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  @state() private tab = 0;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "gf-routine-steps", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {
    const cfg = getConfig(this.config);
    const tabs = [1, 2].map((n) => ({
      label: localizedString(cfg[`tab${n}`]),
      steps: rows<Record<string, any>>(cfg, `steps${n}`)
        .map((row) => ({ title: localizedString(row.title), time: localizedString(row.time), text: localizedString(row.text), image: String(row.image || "").trim() }))
        .filter((row) => row.title),
    })).filter((tab) => tab.steps.length);
    const current = tabs[Math.min(this.tab, Math.max(0, tabs.length - 1))];
    return html`<section id="routine" class=${`gf-root gf-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="gf-wrap">
        ${heading(cfg)}
        ${current ? html`
          ${tabs.length > 1 ? html`<div class="gf-rs-tabs" role="tablist">${tabs.map((tab, at) => html`<button type="button" role="tab" aria-selected=${tab === current ? "true" : "false"} @click=${() => { this.tab = at; }}>${tab.label}</button>`)}</div>` : nothing}
          <ol class="gf-rs" role="tabpanel">${current.steps.map((step, at) => html`<li class="gf-rs-card gf-rev" style=${`--i:${at}`}>
            <span class="gf-rs-num" aria-hidden="true">${localDigits(at + 1)}</span>
            <figure>${step.image ? html`<img src=${step.image} alt=${step.title} loading="lazy" />` : html`<span class="gf-ph"></span>`}</figure>
            ${step.time ? html`<small>${step.time}</small>` : nothing}
            <h3>${step.title}</h3>
            ${step.text ? html`<p>${step.text}</p>` : nothing}
          </li>`)}</ol>` : emptyCopy()}
      </div>
    </section>`;
  }
}
