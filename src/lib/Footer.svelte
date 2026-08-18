<script>
  import logo from '../assets/logo.png';

  const links = [
    { href: '#home', label: 'HOME' },
    { href: '#about', label: 'ABOUT' },
    { href: '#cast', label: 'CAST' },
    { href: '#system', label: 'SYSTEM' },
    { href: '#schedule', label: 'SCHEDULE' },
    { href: '#gallery', label: 'GALLERY' },
    { href: '#access', label: 'ACCESS' },
    { href: '#sns', label: 'SNS' },
  ];

  const year = new Date().getFullYear();
</script>

<footer class="site-footer">
  <div class="wrap">
    <div class="brand">
      <img class="brand-logo" src={logo} alt="りりかふぇ" />
      <p class="en">RIRIKA CAFE in VRChat</p>
    </div>

    <nav aria-label="フッターナビゲーション">
      <ul>
        {#each links as l}
          <li><a href={l.href}>{l.label}</a></li>
        {/each}
      </ul>
    </nav>

    <p class="copy">&copy; {year} Ririka Cafe. All rights reserved. — 18+ / Fictional VRChat Con-Cafe —</p>
  </div>
</footer>

<style>
  .site-footer {
    background: var(--accent-black);
    color: var(--baby-pink);
    padding: 42px 0 30px;
    text-align: center;
  }

  .brand {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
  }

  .brand-logo {
    height: 76px;
    width: auto;
    filter:
      drop-shadow(1.5px 0 0 rgba(255, 255, 255, 0.92))
      drop-shadow(-1.5px 0 0 rgba(255, 255, 255, 0.92))
      drop-shadow(0 1.5px 0 rgba(255, 255, 255, 0.92))
      drop-shadow(0 -1.5px 0 rgba(255, 255, 255, 0.92))
      drop-shadow(0 5px 10px rgba(0, 0, 0, 0.3));
  }

  .brand .en {
    font-family: var(--font-en-elegant);
    font-size: 11px;
    letter-spacing: 0.35em;
    color: var(--champagne-gold);
    text-transform: uppercase;
  }

  nav {
    margin-top: 34px;
  }

  nav ul {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 22px;
  }

  nav a {
    font-family: var(--font-en-elegant);
    font-size: 12.5px;
    letter-spacing: 0.14em;
    color: var(--baby-pink);
    opacity: 0.85;
  }

  nav a:hover {
    opacity: 1;
    color: var(--champagne-gold);
  }

  .copy {
    margin-top: 34px;
    font-size: 10.5px;
    letter-spacing: 0.04em;
    color: rgba(250, 217, 230, 0.5);
  }
</style>
