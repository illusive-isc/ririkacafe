<script>
  import SectionHeading from './decor/SectionHeading.svelte';
  import Heart from './decor/Heart.svelte';
  import Sparkle from './decor/Sparkle.svelte';
  import BatWings from './decor/BatWings.svelte';

  const items = [
    { label: 'コンカフェ内観イメージ', en: 'Interior', from: '#3d2f38', to: '#8a5a72', icon: 'wings' },
    { label: 'ネオン・装飾モチーフ', en: 'Neon', from: '#c05a82', to: '#f4c3d6', icon: 'sparkle' },
    { label: 'キャストカードUI参考', en: 'Cast Card', from: '#ffd9e8', to: '#ff9fbe', icon: 'heart' },
    { label: 'ドリンク・デザート', en: 'Menu', from: '#f2d49a', to: '#ffe9c2', icon: 'sparkle' },
    { label: 'VIPルーム・特別席', en: 'VIP Room', from: '#2a1f28', to: '#5c3a4c', icon: 'wings' },
    { label: '契約書・魔法書モチーフ', en: 'Contract', from: '#fff7fa', to: '#ffd9e8', icon: 'heart' },
    { label: 'SNS・フッターUI参考', en: 'Social', from: '#ffb6c8', to: '#f0568f', icon: 'sparkle' },
    { label: 'ロゴ・シンボル参考', en: 'Logo', from: '#1a1a1a', to: '#5c3a4c', icon: 'wings' },
  ];
</script>

<section id="gallery" class="section-pad gallery">
  <div class="wrap">
    <SectionHeading eyebrow="Gallery" title="ギャラリー" jpSub="りりかふぇの世界観をご覧ください" />

    <div class="grid">
      {#each items as it}
        <figure class="tile">
          <div class="visual" style:--from={it.from} style:--to={it.to}>
            {#if it.icon === 'heart'}
              <Heart size={26} color="#fff" />
            {:else if it.icon === 'sparkle'}
              <Sparkle size={22} color="#fff" />
            {:else}
              <BatWings size={56} color="#fff" opacity={0.9} />
            {/if}
          </div>
          <figcaption>
            <span class="en">{it.en}</span>
            <span class="ja">{it.label}</span>
          </figcaption>
        </figure>
      {/each}
    </div>
  </div>
</section>

<style>
  .gallery {
    background: var(--milk-white);
  }

  .grid {
    margin-top: 48px;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;
  }

  .tile {
    margin: 0;
    background: var(--pure-white);
    border: 1px solid var(--rose-pink);
    border-radius: var(--radius-md);
    padding: 10px;
    box-shadow: var(--shadow-soft);
    transition: transform 0.25s ease, box-shadow 0.25s ease;
  }

  .tile:hover {
    transform: translateY(-5px);
    box-shadow: var(--shadow-pink);
  }

  .visual {
    aspect-ratio: 4 / 3;
    border-radius: 12px;
    background: linear-gradient(155deg, var(--from), var(--to));
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0.92;
  }

  figcaption {
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding: 12px 6px 6px;
  }

  figcaption .en {
    font-family: var(--font-en-elegant);
    font-size: 10.5px;
    letter-spacing: 0.22em;
    color: var(--gold-deep);
    text-transform: uppercase;
  }

  figcaption .ja {
    font-size: 12.5px;
    font-weight: 700;
    color: var(--ink);
  }

  @media (max-width: 880px) {
    .grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  @media (max-width: 480px) {
    .grid {
      grid-template-columns: 1fr;
      max-width: 320px;
      margin-inline: auto;
    }
  }
</style>
