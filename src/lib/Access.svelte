<script>
  import SectionHeading from './decor/SectionHeading.svelte';
  import Sparkle from './decor/Sparkle.svelte';
  import Heart from './decor/Heart.svelte';

  const info = [
    { label: 'ワールド名', value: 'Ririka Cafe ‐ りりかふぇ‐' },
    { label: 'プラットフォーム', value: 'VRChat' },
    { label: '対応デバイス', value: 'PCVR ／ Desktop ／ Quest' },
    { label: '営業時間', value: '20:00 〜 24:00（Fri / Sat / Sun 中心）' },
    { label: '入店方法', value: 'ワールドリンクより入店、またはグループ経由でご案内' },
    { label: '推奨事項', value: 'アバターの表示制限にご配慮のうえご来店ください' },
  ];
</script>

<section id="access" class="section-pad access">
  <div class="wrap">
    <SectionHeading eyebrow="Access" title="アクセス" jpSub="魔法の扉は、いつでもあなたを待っている" />

    <div class="layout">
      <ul class="info-list">
        {#each info as row}
          <li>
            <span class="label">{row.label}</span>
            <span class="value">{row.value}</span>
          </li>
        {/each}
      </ul>

      <div class="portal">
        <div class="ring r1"></div>
        <div class="ring r2"></div>
        <div class="core">
          <Heart size={30} color="#fff" />
          <p class="core-text">CLICK TO<br />ENTER WORLD</p>
        </div>
        <span class="deco s1"><Sparkle size={14} color="#F2D49A" /></span>
        <span class="deco s2"><Sparkle size={10} color="#FF9FBE" /></span>
        <span class="deco s3"><Sparkle size={12} color="#F2D49A" /></span>
      </div>
    </div>
  </div>
</section>

<style>
  .access {
    background: var(--milk-white);
  }

  .layout {
    margin-top: 48px;
    display: grid;
    grid-template-columns: 1.1fr 0.9fr;
    gap: clamp(24px, 5vw, 60px);
    align-items: center;
  }

  .info-list {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .info-list li {
    display: grid;
    grid-template-columns: 130px 1fr;
    gap: 16px;
    padding: 16px 0;
    border-bottom: 1px dashed var(--rose-pink);
  }

  .info-list .label {
    font-size: 12.5px;
    font-weight: 700;
    color: var(--gold-deep);
    letter-spacing: 0.04em;
  }

  .info-list .value {
    font-size: 14px;
    color: var(--ink);
    line-height: 1.7;
  }

  .portal {
    position: relative;
    width: 100%;
    max-width: 320px;
    aspect-ratio: 1;
    margin-inline: auto;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .ring {
    position: absolute;
    inset: 0;
    border-radius: 50%;
    border: 1px solid var(--gold-line);
  }

  .r1 {
    animation: spin 26s linear infinite;
    border-style: dashed;
  }

  .r2 {
    inset: 26px;
    border-color: var(--rose-pink);
    animation: spin 20s linear infinite reverse;
  }

  @keyframes spin {
    to { transform: rotate(360deg); }
  }

  .core {
    position: relative;
    z-index: 1;
    width: 62%;
    aspect-ratio: 1;
    border-radius: 50%;
    background: radial-gradient(circle at 35% 30%, var(--cherry-pink), var(--cherry-pink-deep) 70%);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 10px;
    box-shadow: var(--shadow-pink);
  }

  .core-text {
    font-family: var(--font-en-elegant);
    font-size: 10.5px;
    letter-spacing: 0.16em;
    color: #fff;
    text-align: center;
    line-height: 1.6;
  }

  .deco {
    position: absolute;
  }

  .s1 { top: 6%; right: 12%; }
  .s2 { bottom: 14%; left: 4%; }
  .s3 { top: 40%; right: -2%; }

  @media (max-width: 820px) {
    .layout {
      grid-template-columns: 1fr;
    }
    .portal {
      margin-top: 12px;
    }
  }
</style>
