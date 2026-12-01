import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { mount } from "../../utils/section.js";
import { sectionStyle } from "../../utils/styles.js";
import { emptyCopy, heading, rows } from "../../utils/ui.js";

const css = `
.gf-run { display: flex; gap: 18px; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; padding: 12px max(8%, calc(50% - 120px)) 8px; }
.gf-run::-webkit-scrollbar { display: none; height: 0; }
.gf-run-pill { position: relative; flex: 0 0 220px; height: 390px; padding: 0; border: 0; scroll-snap-align: center; overflow: hidden; cursor: pointer; background: var(--soft, #f6e7ea); border-radius: 999px; box-shadow: 0 18px 34px rgb(45 27 36 / 12%); }
.gf-run-pill.is-on { box-shadow: 0 0 0 7px color-mix(in srgb, var(--color-primary, var(--accent)) 32%, transparent), 0 18px 34px rgb(45 27 36 / 12%); }
.gf-run-pill video, .gf-run-pill img { width: 100%; height: 100%; object-fit: cover; display: block; }
.gf-run-name { position: absolute; inset-inline: 18px; bottom: 22px; margin: 0; padding: 8px 10px; border-radius: 999px; background: rgb(255 255 255 / 86%); color: var(--ink, #2d1b24); font-size: .82rem; font-weight: 700; text-align: center; }
.gf-run-sound { display: block; margin: 16px auto 0; min-height: 2.6rem; padding: 0 18px; border: 0; border-radius: 999px; background: var(--color-primary, var(--accent)); color: var(--color-primary-reverse, #fff); cursor: pointer; font: inherit; }
`;

type Clip = { title: string; caption: string; poster: string; video: string };

export default class CapsuleRun extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  @state() private at = 0;
  @state() private playing = true;
  @state() private sound = false;
  private stop = () => {};
  private onScroll = () => {
    const rail = this.querySelector(".gf-run");
    if (!rail) return;
    const mid = rail.getBoundingClientRect().left + rail.clientWidth / 2;
    let best = 0;
    let dist = Infinity;
    rail.querySelectorAll(".gf-run-pill").forEach((node, index) => {
      const box = node.getBoundingClientRect();
      const gap = Math.abs(box.left + box.width / 2 - mid);
      if (gap < dist) { dist = gap; best = index; }
    });
    if (best !== this.at) { this.at = best; this.playing = true; }
  };

  protected createRenderRoot() { return this; }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "gf-capsule-run", css);
  }

  disconnectedCallback() {
    this.querySelector(".gf-run")?.removeEventListener("scroll", this.onScroll);
    this.stop();
    super.disconnectedCallback();
  }

  updated() {
    const rail = this.querySelector(".gf-run");
    if (rail && rail.dataset.bound !== "1") {
      rail.dataset.bound = "1";
      rail.addEventListener("scroll", this.onScroll, { passive: true });
    }
    this.querySelectorAll("video").forEach((node) => {
      const video = node as HTMLVideoElement;
      const on = video.dataset.on === "1";
      video.muted = !this.sound;
      if (on && this.playing) video.play().catch(() => {});
      else video.pause();
    });
  }

  private clips(): Clip[] {
    return rows<Record<string, any>>(getConfig(this.config), "clips")
      .map((row) => ({ title: localizedString(row.title), caption: localizedString(row.caption), poster: String(row.poster || "").trim(), video: String(row.video || "").trim() }))
      .filter((row) => row.video || row.poster);
  }

  private focus(index: number, event: Event) {
    const rail = this.querySelector(".gf-run");
    const pill = event.currentTarget as HTMLElement;
    if (rail) {
      const delta = pill.getBoundingClientRect().left - rail.getBoundingClientRect().left - (rail.clientWidth - pill.clientWidth) / 2;
      rail.scrollBy({ left: delta, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    }
    if (this.at === index) this.playing = !this.playing;
    else { this.at = index; this.playing = true; }
  }

  render() {
    const cfg = getConfig(this.config);
    const clips = this.clips();
    return html`<section id="reels" class=${`gf-root gf-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="gf-wrap">
        ${heading(cfg)}
        ${clips.length ? html`
          <div class="gf-run">${clips.map((row, index) => html`<button type="button" class=${`gf-run-pill${index === this.at ? " is-on" : ""}`} aria-label=${row.title || t({ ar: "كبسولة", en: "Capsule" })} @click=${(event: Event) => this.focus(index, event)}>
            ${row.video ? html`<video data-on=${index === this.at && this.playing ? "1" : "0"} src=${row.video} poster=${row.poster} playsinline preload="metadata" loop></video>` : html`<img src=${row.poster} alt=${row.title} />`}
            ${row.title ? html`<p class="gf-run-name">${row.title}</p>` : nothing}
          </button>`)}</div>
          <button type="button" class="gf-run-sound" @click=${() => { this.sound = !this.sound; }}>${this.sound ? t({ ar: "كتم الصوت", en: "Mute" }) : t({ ar: "تشغيل الصوت", en: "Sound on" })}</button>
        ` : emptyCopy()}
      </div>
    </section>`;
  }
}
