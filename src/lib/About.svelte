<script>
  import SectionHeading from './decor/SectionHeading.svelte';
  import Heart from './decor/Heart.svelte';

  const keywords = ['小悪魔', 'VRChat', 'コンカフェ', '可愛い', 'ピンク×白×金', '魔法', '契約', 'きらめき'];

  const features = [
    { title: '夢かわな内装', text: 'ピンク×ホワイト×ゴールドを基調にした、可愛らしくも上品な世界観をVRChat上に再現。' },
    { title: 'シャンデリアの輝き', text: 'ゴールドの装飾とシャンデリアが灯る、現実には作れない高級感を纏った特別な空間。' },
    { title: '魔法の契約', text: '魔法書・契約書・羽など「小悪魔との契約」をコンセプトに、細部まで演出。' },
    { title: 'VIPな夜', text: '上品で洗練されたVIPルームで、二人だけのとっておきのひとときを。' },
  ];
</script>

<section id="about" class="section-pad about">
  <div class="wrap">
    <SectionHeading eyebrow="About Ririka Cafe" title="ようこそ、ご主人様。" />

    <div class="layout">
      <div class="lead-block">
        <p class="lead">
          ここは小悪魔たちがあなたを待つ、特別な場所。<br />
          ドキドキの夜、甘い魔法、秘密の契約——<br />
          あなたの心を奪うのは、私たちかも……？
        </p>

        <p class="body">
          りりかふぇは、VRChat内に佇む<strong>「小悪魔が迎える、甘く危険な夜のコンカフェ」</strong>をテーマにしたコンセプトカフェです。
          ピンク・ホワイト・ゴールドを基調にした可愛くて上品な内装に、小悪魔らしい黒のアクセントを効かせて。
          アバターの姿でしか出会えないキャストたちが、カウンター越しにあなたをお出迎え。
          可愛いとドキドキ、そのどちらも味わえる、りりかふぇだけの魔法の時間をお過ごしください。
        </p>

        <ul class="keywords">
          {#each keywords as kw}
            <li class="tag-pill"><Heart size={11} /> {kw}</li>
          {/each}
        </ul>
      </div>

      <div class="feature-grid">
        {#each features as f, i}
          <div class="feature-card">
            <span class="num">{String(i + 1).padStart(2, '0')}</span>
            <h3>{f.title}</h3>
            <p>{f.text}</p>
          </div>
        {/each}
      </div>
    </div>
  </div>
</section>

<style>
  .about {
    background: linear-gradient(180deg, var(--baby-pink) 0%, var(--milk-white) 100%);
  }

  .layout {
    margin-top: 52px;
    display: grid;
    grid-template-columns: 1fr 1.15fr;
    gap: clamp(24px, 5vw, 64px);
    align-items: start;
  }

  .lead-block .lead {
    font-family: var(--font-jp-heading);
    font-size: clamp(17px, 2vw, 20px);
    line-height: 2;
    color: var(--cherry-pink-deep);
    margin-bottom: 22px;
  }

  .lead-block .body {
    font-size: 14.5px;
    line-height: 2;
    color: var(--ink-soft);
    margin-bottom: 26px;
  }

  .lead-block strong {
    color: var(--ink);
  }

  .keywords {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }

  .feature-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 18px;
  }

  .feature-card {
    position: relative;
    background: var(--pure-white);
    border: 1px solid var(--rose-pink);
    border-radius: var(--radius-md);
    padding: 24px 20px;
    box-shadow: var(--shadow-soft);
    transition: transform 0.25s ease, box-shadow 0.25s ease;
  }

  .feature-card:hover {
    transform: translateY(-4px);
    box-shadow: var(--shadow-pink);
  }

  .feature-card .num {
    font-family: var(--font-en-elegant);
    font-style: italic;
    font-size: 26px;
    color: var(--champagne-gold);
    font-weight: 700;
  }

  .feature-card h3 {
    margin-top: 8px;
    font-family: var(--font-jp-heading);
    font-size: 16.5px;
    color: var(--ink);
  }

  .feature-card p {
    margin-top: 8px;
    font-size: 13px;
    line-height: 1.8;
    color: var(--ink-soft);
  }

  @media (max-width: 880px) {
    .layout {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 460px) {
    .feature-grid {
      grid-template-columns: 1fr;
    }
  }
</style>
