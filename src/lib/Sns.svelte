<script>
  import SectionHeading from './decor/SectionHeading.svelte';

  const socials = [
    { name: 'X (Twitter)', handle: '@ririka_cafe', href: '#', icon: 'x' },
    { name: 'Instagram', handle: '@ririkacafe.vr', href: '#', icon: 'insta' },
    { name: 'Discord', handle: 'Ririka Cafe Server', href: '#', icon: 'discord' },
    { name: 'YouTube', handle: 'りりかふぇ Ch.', href: '#', icon: 'yt' },
  ];
</script>

<section id="sns" class="section-pad sns">
  <div class="wrap">
    <SectionHeading eyebrow="Sns / News" title="最新情報" jpSub="りりかふぇの「今」をお届け" />

    <div class="grid">
      {#each socials as s}
        <a class="sns-card" href={s.href} target="_blank" rel="noreferrer">
          <span class="icon">
            {#if s.icon === 'x'}
              <svg viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M3 3h4.2l4 5.6L15.8 3H21l-6.9 8.9L21 21h-4.2l-4.3-6-5 6H3l7.3-9.3L3 3Z"/></svg>
            {:else if s.icon === 'insta'}
              <svg viewBox="0 0 24 24" width="20" height="20"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="17.3" cy="6.7" r="1.1" fill="currentColor"/></svg>
            {:else if s.icon === 'discord'}
              <svg viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M8.5 12.2c0 .8-.6 1.5-1.4 1.5s-1.4-.7-1.4-1.5.6-1.5 1.4-1.5 1.4.7 1.4 1.5Zm8.9 0c0 .8-.6 1.5-1.4 1.5s-1.4-.7-1.4-1.5.6-1.5 1.4-1.5 1.4.7 1.4 1.5ZM17 5.5C15.7 4.9 14.4 4.5 13 4.3l-.3.6c1.2.2 2.3.6 3.3 1.1-1.6-.8-3.4-1.2-4-1.2s-2.4.4-4 1.2c1-.5 2.1-.9 3.3-1.1L11 4.3C9.6 4.5 8.3 4.9 7 5.5 5 8.4 4.4 11.3 4.6 14.1c1.5 1.1 3 1.8 4.4 2.2l.5-.9c-.7-.3-1.4-.6-2-1 .2.1 3.6 1.9 6.5 1.9s6.3-1.8 6.5-1.9c-.6.4-1.3.7-2 1l.5.9c1.4-.4 2.9-1.1 4.4-2.2.3-3.3-.6-6.1-2.4-8.6Z"/></svg>
            {:else}
              <svg viewBox="0 0 24 24" width="20" height="20"><rect x="2.5" y="5.5" width="19" height="13" rx="4" fill="none" stroke="currentColor" stroke-width="1.6"/><path fill="currentColor" d="M10.5 9.3v5.4l4.7-2.7-4.7-2.7Z"/></svg>
            {/if}
          </span>
          <span class="text">
            <strong>{s.name}</strong>
            <em>{s.handle}</em>
          </span>
        </a>
      {/each}
    </div>

    <div class="banner">
      <p>ご予約・お問い合わせは、SNSのDMまたはご予約フォームよりお気軽にどうぞ。</p>
      <a class="btn-contract" href="#system">
        <span>
          悪魔契約を結ぶ
          <span class="sub">MAKE A CONTRACT</span>
        </span>
      </a>
    </div>
  </div>
</section>

<style>
  .sns {
    background: linear-gradient(180deg, var(--milk-white) 0%, var(--baby-pink) 100%);
  }

  .grid {
    margin-top: 48px;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 18px;
  }

  .sns-card {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 18px 18px;
    background: var(--pure-white);
    border: 1px solid var(--rose-pink);
    border-radius: var(--radius-md);
    box-shadow: var(--shadow-soft);
    transition: transform 0.2s ease, border-color 0.2s ease;
  }

  .sns-card:hover {
    transform: translateY(-5px);
    border-color: var(--cherry-pink);
  }

  .sns-card .icon {
    flex-shrink: 0;
    width: 42px;
    height: 42px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(160deg, var(--champagne-gold), var(--gold-deep));
    color: #fff;
  }

  .sns-card .text {
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
  }

  .sns-card strong {
    font-size: 13.5px;
    color: var(--ink);
  }

  .sns-card em {
    font-style: normal;
    font-size: 11.5px;
    color: var(--ink-soft);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .banner {
    margin-top: 60px;
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 22px;
    padding: 46px 24px;
    border-radius: var(--radius-lg);
    background: radial-gradient(circle at 30% 20%, rgba(255, 255, 255, 0.5), transparent 60%),
      linear-gradient(135deg, var(--ink) 0%, #4a2f42 60%, var(--cherry-pink-deep) 130%);
    color: #fff;
  }

  .banner p {
    font-size: 14px;
    letter-spacing: 0.03em;
    color: var(--baby-pink);
  }

  @media (max-width: 880px) {
    .grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  @media (max-width: 480px) {
    .grid {
      grid-template-columns: 1fr;
    }
  }
</style>
