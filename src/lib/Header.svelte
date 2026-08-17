<script>
  import Heart from './decor/Heart.svelte';
  import logo from '../assets/logo.png';

  let open = $state(false);

  const links = [
    { href: '#home', label: 'HOME', jp: 'ホーム' },
    { href: '#about', label: 'ABOUT', jp: 'コンセプト' },
    { href: '#cast', label: 'CAST', jp: 'キャスト' },
    { href: '#system', label: 'SYSTEM', jp: 'システム' },
    { href: '#schedule', label: 'SCHEDULE', jp: '出勤情報' },
    { href: '#gallery', label: 'GALLERY', jp: 'ギャラリー' },
    { href: '#access', label: 'ACCESS', jp: 'アクセス' },
    { href: '#sns', label: 'SNS', jp: '最新情報' },
  ];

  function close() {
    open = false;
  }
</script>

<header class="site-header">
  <div class="wrap bar">
    <a href="#home" class="brand" onclick={close}>
      <img class="brand-logo" src={logo} alt="りりかふぇ RIRIKA CAFE" />
    </a>

    <nav class="desktop-nav" aria-label="サイト内ナビゲーション">
      <ul>
        {#each links as link}
          <li><a href={link.href}>{link.label}</a></li>
        {/each}
      </ul>
    </nav>

    <div class="actions">
      <a class="reserve" href="#schedule">
        <Heart size={13} color="#FF78A8" />
        <span>ご予約</span>
      </a>
      <button class="burger" class:open aria-label="メニューを開く" onclick={() => (open = !open)}>
        <span></span><span></span><span></span>
      </button>
    </div>
  </div>

  {#if open}
    <nav class="mobile-nav" aria-label="モバイルナビゲーション">
      <ul>
        {#each links as link}
          <li>
            <a href={link.href} onclick={close}>
              <span class="en">{link.label}</span>
              <span class="jp">{link.jp}</span>
            </a>
          </li>
        {/each}
      </ul>
    </nav>
  {/if}
</header>

<style>
  .site-header {
    position: fixed;
    inset-inline: 0;
    top: 0;
    z-index: 100;
    background: rgba(255, 247, 250, 0.86);
    backdrop-filter: blur(10px);
    border-bottom: 1px solid rgba(216, 184, 120, 0.35);
  }

  .bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 74px;
  }

  .brand {
    display: flex;
    align-items: center;
  }

  .brand-logo {
    height: 48px;
    width: auto;
  }

  .desktop-nav ul {
    display: flex;
    gap: clamp(14px, 2.4vw, 32px);
  }

  .desktop-nav a {
    font-family: var(--font-en-elegant);
    font-size: 14px;
    font-weight: 600;
    letter-spacing: 0.14em;
    color: var(--ink);
    position: relative;
    padding-bottom: 4px;
  }

  .desktop-nav a::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: -2px;
    height: 1.5px;
    background: var(--cherry-pink);
    transform: scaleX(0);
    transition: transform 0.25s ease;
  }

  .desktop-nav a:hover::after {
    transform: scaleX(1);
  }

  .actions {
    display: flex;
    align-items: center;
    gap: 14px;
  }

  .reserve {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 9px 20px;
    border-radius: 999px;
    background: var(--pure-white);
    border: 1px solid var(--gold-line);
    color: var(--cherry-pink-deep);
    font-size: 13.5px;
    font-weight: 700;
    letter-spacing: 0.04em;
    box-shadow: var(--shadow-soft);
    transition: transform 0.2s ease, background 0.2s ease;
  }

  .reserve:hover {
    transform: translateY(-2px);
    background: var(--baby-pink);
  }

  .burger {
    display: none;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    border: 1px solid var(--rose-pink);
    background: var(--pure-white);
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
  }

  .burger span {
    width: 16px;
    height: 1.5px;
    background: var(--ink);
    transition: transform 0.2s ease, opacity 0.2s ease;
  }

  .burger.open span:nth-child(1) {
    transform: translateY(5.5px) rotate(45deg);
  }
  .burger.open span:nth-child(2) {
    opacity: 0;
  }
  .burger.open span:nth-child(3) {
    transform: translateY(-5.5px) rotate(-45deg);
  }

  .mobile-nav {
    background: var(--pure-white);
    border-top: 1px solid var(--baby-pink);
  }

  .mobile-nav ul {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1px;
    background: var(--baby-pink);
  }

  .mobile-nav a {
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding: 16px 20px;
    background: var(--pure-white);
  }

  .mobile-nav .en {
    font-family: var(--font-en-elegant);
    font-weight: 700;
    letter-spacing: 0.12em;
    font-size: 15px;
    color: var(--cherry-pink-deep);
  }

  .mobile-nav .jp {
    font-size: 11.5px;
    color: var(--ink-soft);
  }

  @media (max-width: 900px) {
    .desktop-nav,
    .reserve span {
      display: none;
    }
    .burger {
      display: flex;
    }
  }
</style>
