<script>
  import SectionHeading from './decor/SectionHeading.svelte';
  import CastPortrait from './decor/CastPortrait.svelte';
  import Heart from './decor/Heart.svelte';
  import { casts } from './data/casts.js';
</script>

<section id="cast" class="section-pad cast">
  <div class="wrap">
    <SectionHeading eyebrow="Today's Cast" title="キャスト紹介" jpSub="あなたを迎える小悪魔たち" />

    <div class="grid">
      {#each casts as c}
        <article class="cast-card">
          <span class="corner-orn tl"></span>
          <span class="corner-orn tr"></span>
          <span class="corner-orn bl"></span>
          <span class="corner-orn br"></span>

          <div class="status" class:active={c.active}>
            <span class="dot"></span>{c.status}
          </div>

          <CastPortrait from={c.from} to={c.to} accent={c.accent} />

          <div class="plate">
            <p class="type">{c.type}</p>
            <h3>{c.name}<span class="en">{c.en}</span></h3>
            <p class="note">{c.note}</p>
            <a class="pick" style:--accent={c.accent} href="#schedule">
              <Heart size={12} color="#fff" /> 出勤日をチェック
            </a>
          </div>
        </article>
      {/each}
    </div>

    <p class="cast-hint">※ キャストイラストはサンプルです。実際のキャストビジュアルに差し替えてご利用ください。</p>
  </div>
</section>

<style>
  .cast {
    background: var(--milk-white);
  }

  .grid {
    margin-top: 52px;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 22px;
  }

  .cast-card {
    position: relative;
    background: var(--pure-white);
    border: 1px solid var(--gold-line);
    border-radius: var(--radius-lg);
    padding: 14px;
    box-shadow: var(--shadow-soft);
    transition: transform 0.3s ease, box-shadow 0.3s ease;
  }

  .cast-card:hover {
    transform: translateY(-8px);
    box-shadow: var(--shadow-pink);
  }

  .status {
    position: absolute;
    top: 26px;
    left: 26px;
    z-index: 2;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 5px 12px;
    border-radius: 999px;
    background: rgba(26, 26, 26, 0.55);
    color: #fff;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.05em;
    backdrop-filter: blur(2px);
  }

  .status .dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #b7b7b7;
  }

  .status.active {
    background: rgba(240, 86, 143, 0.85);
  }

  .status.active .dot {
    background: #fff;
    box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.35);
  }

  .plate {
    padding: 16px 6px 6px;
    text-align: center;
  }

  .plate .type {
    font-size: 11.5px;
    color: var(--cherry-pink-deep);
    font-weight: 700;
    letter-spacing: 0.03em;
  }

  .plate h3 {
    margin-top: 6px;
    font-family: var(--font-jp-heading);
    font-size: 22px;
    color: var(--ink);
    display: flex;
    align-items: baseline;
    justify-content: center;
    gap: 8px;
  }

  .plate h3 .en {
    font-family: var(--font-en-elegant);
    font-style: italic;
    font-size: 12px;
    color: var(--gold-deep);
    letter-spacing: 0.08em;
  }

  .plate .note {
    margin-top: 10px;
    font-size: 12px;
    line-height: 1.7;
    color: var(--ink-soft);
    min-height: 52px;
  }

  .pick {
    margin-top: 14px;
    width: 100%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    padding: 11px 0;
    border-radius: 999px;
    border: 1px solid var(--accent, var(--cherry-pink));
    background: var(--accent, var(--cherry-pink));
    color: #fff;
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.04em;
    transition: filter 0.2s ease, transform 0.2s ease;
  }

  .pick:hover {
    filter: brightness(1.08);
    transform: translateY(-2px);
  }

  .cast-hint {
    margin-top: 28px;
    text-align: center;
    font-size: 12px;
    color: var(--ink-soft);
    opacity: 0.75;
  }

  @media (max-width: 980px) {
    .grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  @media (max-width: 520px) {
    .grid {
      grid-template-columns: 1fr;
      max-width: 320px;
      margin-inline: auto;
    }
  }
</style>
