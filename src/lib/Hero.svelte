<script>
  import { onMount } from 'svelte';
  import Sparkle from './decor/Sparkle.svelte';
  import logo from '../assets/logo.png';
  import { intro } from './introState.svelte.js';
  import { castLayout } from './data/castLayout.js';

  // filenames (cast-01.webp ... cast-15.webp) encode display order left to
  // right, with cast-08 sitting in the middle slot of the 15-wide row.
  const castModules = import.meta.glob('../assets/cast/*.webp', { eager: true, import: 'default' });
  const castPhotos = Object.keys(castModules)
    .sort()
    .map((key) => castModules[key]);
  const castMid = (castPhotos.length - 1) / 2;

  let stripEl;
  let revealCast = null;
  let revealed = false;

  function shiftOf(i) {
    return castLayout[i + 1]?.shiftX ?? 0;
  }

  // Push amounts are derived from the *actual* rendered area width (strip
  // width / 15) instead of fixed clamp() values, so the fan-out always lines
  // up with the current 15-slot layout regardless of viewport size.
  function handleSlotEnter(i) {
    const slots = Array.from(stripEl.querySelectorAll('.cast-slot'));
    const areaWidth = stripEl.getBoundingClientRect().width / slots.length;

    slots.forEach((slot, j) => {
      const photo = slot.querySelector('.cast-photo');
      if (j === i) {
        slot.style.transform = '';
        slot.style.zIndex = '50';
        if (photo) photo.style.transform = 'scale(1.08) translateY(-1%)';
        return;
      }

      const dist = Math.abs(j - i);
      const dir = Math.sign(j - i);
      const factor = dist === 1 ? 0.85 : dist === 2 ? 0.45 : 0.18;

      // only the hovered slot's z-index changes; everyone else keeps
      // whatever stacking they already have (--depth) even while pushed aside
      slot.style.transform = `translateX(${dir * factor * areaWidth}px)`;
      if (photo) photo.style.transform = '';
    });
  }

  function handleSlotLeave() {
    const slots = Array.from(stripEl.querySelectorAll('.cast-slot'));
    slots.forEach((slot) => {
      slot.style.transform = '';
      slot.style.zIndex = '';
      const photo = slot.querySelector('.cast-photo');
      if (photo) photo.style.transform = '';
    });
  }

  // apply per-photo corrections from castLayout.js (see that file for the
  // units). Purely a visual offset on the <img> — the 15-slot grid used for
  // layout and the hover fan-out math is never touched.
  function applyPhotoShift() {
    const slots = Array.from(stripEl.querySelectorAll('.cast-slot'));
    if (!slots.length) return;
    const areaWidth = stripEl.getBoundingClientRect().width / slots.length;

    slots.forEach((slot, i) => {
      const photo = slot.querySelector('.cast-photo');
      if (photo) photo.style.setProperty('--shift-x', `${areaWidth * shiftOf(i)}px`);
    });
  }

  onMount(() => {
    const slots = Array.from(stripEl.querySelectorAll('.cast-slot'));
    const imgs = Array.from(stripEl.querySelectorAll('.cast-photo'));
    if (!slots.length) return;

    applyPhotoShift();
    window.addEventListener('resize', applyPhotoShift);

    const whenReady = (img) =>
      img.complete
        ? Promise.resolve()
        : new Promise((resolve) => {
            img.addEventListener('load', resolve, { once: true });
            img.addEventListener('error', resolve, { once: true });
          });

    Promise.all(imgs.map(whenReady)).then(() => {
      const stripRect = stripEl.getBoundingClientRect();
      const centerX = stripRect.left + stripRect.width / 2;
      const mid = (slots.length - 1) / 2;

      const offsets = slots.map((slot) => {
        const rect = slot.getBoundingClientRect();
        return centerX - (rect.left + rect.width / 2);
      });

      slots.forEach((slot, i) => {
        slot.style.transition = 'none';
        slot.style.transform = `translateX(${offsets[i]}px) scale(0.35)`;
        slot.style.opacity = '0';
      });

      // force reflow so the collapsed state paints before animating out
      void stripEl.offsetHeight;

      revealCast = () => {
        requestAnimationFrame(() => {
          slots.forEach((slot, i) => {
            const dist = Math.abs(i - mid);
            slot.style.transition = `transform 0.9s cubic-bezier(0.16, 1, 0.3, 1) ${dist * 55}ms, opacity 0.7s ease ${dist * 55}ms`;
            slot.style.transform = '';
            slot.style.opacity = '1';
          });

          setTimeout(
            () => {
              slots.forEach((slot) => {
                slot.style.transition = '';
              });
            },
            900 + mid * 55 + 100
          );
        });
      };

      if (intro.ready) {
        revealCast();
        revealed = true;
      }
    });

    return () => window.removeEventListener('resize', applyPhotoShift);
  });

  $effect(() => {
    if (intro.ready && revealCast && !revealed) {
      revealed = true;
      revealCast();
    }
  });
</script>

<section id="home" class="hero">
  <div class="bg">
    <div class="quilt" aria-hidden="true"></div>

    <svg class="curtain left" viewBox="0 0 220 640" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="curtainL" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#7a3350" />
          <stop offset="55%" stop-color="#c05a82" />
          <stop offset="100%" stop-color="#f4c3d6" />
        </linearGradient>
      </defs>
      <path d="M0 0 H150 C120 120 200 160 130 300 C90 380 190 420 110 560 C80 610 150 630 120 640 H0 Z" fill="url(#curtainL)" />
      <path d="M0 0 H150 C120 120 200 160 130 300 C90 380 190 420 110 560 C80 610 150 630 120 640 H0 Z" fill="none" stroke="#F2D49A" stroke-width="2" opacity="0.5" />
    </svg>
    <svg class="curtain right" viewBox="0 0 220 640" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="curtainR" x1="1" y1="0" x2="0" y2="0">
          <stop offset="0%" stop-color="#7a3350" />
          <stop offset="55%" stop-color="#c05a82" />
          <stop offset="100%" stop-color="#f4c3d6" />
        </linearGradient>
      </defs>
      <path d="M220 0 H70 C100 120 20 160 90 300 C130 380 30 420 110 560 C140 610 70 630 100 640 H220 Z" fill="url(#curtainR)" />
      <path d="M220 0 H70 C100 120 20 160 90 300 C130 380 30 420 110 560 C140 610 70 630 100 640 H220 Z" fill="none" stroke="#F2D49A" stroke-width="2" opacity="0.5" />
    </svg>

    <svg class="chandelier" viewBox="0 0 320 160" aria-hidden="true">
      <path d="M40 6 H280" stroke="#CDA15A" stroke-width="2" />
      <path d="M160 6 V26" stroke="#CDA15A" stroke-width="2" />
      <path d="M60 6 C40 30 40 46 60 60" stroke="#CDA15A" stroke-width="1.6" fill="none" />
      <path d="M260 6 C280 30 280 46 260 60" stroke="#CDA15A" stroke-width="1.6" fill="none" />
      <path d="M100 6 C90 24 90 34 100 44" stroke="#CDA15A" stroke-width="1.4" fill="none" />
      <path d="M220 6 C230 24 230 34 220 44" stroke="#CDA15A" stroke-width="1.4" fill="none" />
      {#each [[60, 62], [100, 46], [160, 30], [220, 46], [260, 62]] as [cx, cy]}
        <path d="M{cx - 6} {cy} Q{cx} {cy + 22} {cx + 6} {cy} Q{cx} {cy + 10} {cx - 6} {cy} Z" fill="#F2D49A" opacity="0.9" />
      {/each}
    </svg>

    <div class="glow g1"></div>
    <div class="glow g2"></div>
    <div class="glow g3"></div>
    <div class="vignette"></div>
    <div class="sparkle-field">
      {#each Array(14) as _, i}
        <span class="float-sparkle s{i}"><Sparkle size={10 + (i % 3) * 4} color={i % 3 === 0 ? '#CDA15A' : '#FF9FBE'} /></span>
      {/each}
    </div>
  </div>

  <div class="wrap content">
    <p class="eyebrow"><Sparkle size={11} /> RIRIKA CAFE in VRChat <Sparkle size={11} /></p>

    <img class="logo-mark" src={logo} alt="りりかふぇ RIRIKA CAFE" />

    <p class="tagline">りりかちゃんに囲まれる、<br class="mobile-only" />贅沢な夜。</p>
  </div>

  <div class="cast-strip" role="list" bind:this={stripEl}>
    {#each castPhotos as src, i}
      <div
        class="cast-slot"
        role="listitem"
        style:--depth={castPhotos.length - Math.abs(i - castMid)}
        style:--dist={Math.abs(i - castMid)}
        onmouseenter={() => handleSlotEnter(i)}
        onmouseleave={handleSlotLeave}
      >
        <img class="cast-photo" {src} alt="りりかふぇ キャスト" loading="eager" decoding="async" />
      </div>
    {/each}
  </div>

  <div class="scroll-cue" aria-hidden="true">
    <span></span>
    <em>SCROLL</em>
  </div>
</section>

<style>
  .hero {
    position: relative;
    min-height: 100svh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding-top: 74px;
    overflow: hidden;
    background:
      radial-gradient(ellipse 900px 500px at 50% -6%, rgba(255, 233, 240, 0.9), transparent 60%),
      linear-gradient(180deg, #fff3f6 0%, var(--baby-pink) 46%, #ffc4d7 82%, #f6a9c4 100%);
  }

  .bg {
    position: absolute;
    inset: 0;
    z-index: 0;
  }

  .quilt {
    position: absolute;
    inset: 0;
    opacity: 0.4;
    background-image:
      repeating-linear-gradient(45deg, rgba(205, 161, 90, 0.07) 0, rgba(205, 161, 90, 0.07) 1px, transparent 1px, transparent 64px),
      repeating-linear-gradient(-45deg, rgba(205, 161, 90, 0.07) 0, rgba(205, 161, 90, 0.07) 1px, transparent 1px, transparent 64px);
  }

  .curtain {
    position: absolute;
    top: 0;
    height: 100%;
    width: clamp(70px, 12vw, 190px);
    opacity: 0.9;
    filter: drop-shadow(4px 0 14px rgba(122, 51, 80, 0.25));
  }

  .curtain.left {
    left: 0;
  }

  .curtain.right {
    right: 0;
  }

  .chandelier {
    position: absolute;
    top: 6px;
    left: 50%;
    transform: translateX(-50%);
    width: min(60vw, 320px);
    height: auto;
    filter: drop-shadow(0 6px 10px rgba(205, 161, 90, 0.35));
  }

  .vignette {
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse 70% 60% at 50% 40%, transparent 55%, rgba(122, 51, 80, 0.16) 100%);
  }

  .glow {
    position: absolute;
    border-radius: 50%;
    filter: blur(50px);
  }

  .g1 {
    width: 420px;
    height: 420px;
    left: -120px;
    top: 10%;
    background: radial-gradient(circle, rgba(255, 182, 200, 0.6), transparent 70%);
  }

  .g2 {
    width: 380px;
    height: 380px;
    right: -100px;
    top: 30%;
    background: radial-gradient(circle, rgba(255, 120, 168, 0.4), transparent 70%);
  }

  .g3 {
    width: 340px;
    height: 340px;
    left: 40%;
    bottom: -14%;
    background: radial-gradient(circle, rgba(242, 212, 154, 0.55), transparent 70%);
  }

  .float-sparkle {
    position: absolute;
    opacity: 0.75;
    animation: drift 7s ease-in-out infinite;
  }

  .s0 { top: 14%; left: 8%; animation-delay: 0s; }
  .s1 { top: 22%; left: 88%; animation-delay: 0.4s; }
  .s2 { top: 62%; left: 6%; animation-delay: 0.8s; }
  .s3 { top: 74%; left: 92%; animation-delay: 1.2s; }
  .s4 { top: 40%; left: 15%; animation-delay: 1.6s; }
  .s5 { top: 12%; left: 50%; animation-delay: 2s; }
  .s6 { top: 84%; left: 40%; animation-delay: 2.4s; }
  .s7 { top: 30%; left: 78%; animation-delay: 2.8s; }
  .s8 { top: 55%; left: 94%; animation-delay: 3.2s; }
  .s9 { top: 68%; left: 20%; animation-delay: 3.6s; }
  .s10 { top: 8%; left: 30%; animation-delay: 4s; }
  .s11 { top: 90%; left: 65%; animation-delay: 4.4s; }
  .s12 { top: 46%; left: 4%; animation-delay: 4.8s; }
  .s13 { top: 18%; left: 68%; animation-delay: 5.2s; }

  @keyframes drift {
    0%, 100% { transform: translateY(0) scale(1); opacity: 0.5; }
    50% { transform: translateY(-16px) scale(1.15); opacity: 1; }
  }

  .content {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 16px;
    padding-block: 24px;
  }

  .eyebrow {
    display: flex;
    align-items: center;
    gap: 10px;
    font-family: var(--font-en-elegant);
    letter-spacing: 0.4em;
    font-size: 13px;
    color: var(--gold-deep);
    font-weight: 600;
    text-transform: uppercase;
  }

  .logo-mark {
    width: min(78vw, 480px);
    height: auto;
    margin-top: 6px;
    filter: drop-shadow(0 10px 20px rgba(122, 51, 80, 0.28));
    opacity: 0;
  }

  .tagline {
    font-family: var(--font-jp-heading);
    font-size: clamp(20px, 3vw, 27px);
    color: var(--cherry-pink-deep);
    margin-top: 10px;
    letter-spacing: 0.03em;
  }

  .cast-strip {
    position: relative;
    z-index: 1;
    width: 100%;
    max-width: 1600px;
    margin-inline: auto;
    display: flex;
    align-items: flex-end;
    padding: 40px clamp(14px, 8vw, 32px) 10px;
    overflow: visible;
  }

  .cast-slot {
    position: relative;
    flex: 1 1 0;
    min-width: 0;
    display: flex;
    justify-content: center;
    z-index: var(--depth, 1);
    transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), z-index 0s;
  }

  .cast-slot:nth-child(even) {
    margin-bottom: clamp(6px, 1.6vw, 22px);
  }

  /* the actual push-neighbours-aside amounts are computed in JS from the
     real rendered area width (see handleSlotEnter) so they always match
     the current 15-slot layout; this only handles the resting look */
  .cast-photo {
    height: clamp(110px, 36vw, 630px);
    width: auto;
    max-width: none;
    flex-shrink: 0;
    display: block;
    transform: translateX(var(--shift-x, 0px)) scale(clamp(0.82, calc(1 - var(--dist, 0) * 0.035), 1));
    filter: drop-shadow(0 10px 14px rgba(122, 51, 80, 0.3));
    transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), filter 0.4s ease;
  }

  .cast-slot:hover .cast-photo {
    filter: drop-shadow(0 20px 26px rgba(122, 51, 80, 0.45));
  }

  .scroll-cue {
    position: absolute;
    bottom: 22px;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    z-index: 1;
  }

  .scroll-cue span {
    width: 1px;
    height: 34px;
    background: linear-gradient(180deg, var(--gold-deep), transparent);
    animation: scrolldown 1.8s ease-in-out infinite;
  }

  .scroll-cue em {
    font-family: var(--font-en-elegant);
    font-style: normal;
    font-size: 10px;
    letter-spacing: 0.3em;
    color: var(--gold-deep);
  }

  @keyframes scrolldown {
    0% { transform: scaleY(0.3); transform-origin: top; opacity: 0.4; }
    50% { transform: scaleY(1); transform-origin: top; opacity: 1; }
    100% { transform: scaleY(0.3); transform-origin: bottom; opacity: 0.4; }
  }

  .mobile-only {
    display: none;
  }

  @media (max-width: 640px) {
    .mobile-only {
      display: inline;
    }
    .logo-mark {
      width: min(84vw, 340px);
    }
    .curtain {
      width: 46px;
      opacity: 0.6;
    }
  }
</style>
