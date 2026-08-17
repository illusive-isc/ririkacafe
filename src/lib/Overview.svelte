<script>
  import CastPortrait from './decor/CastPortrait.svelte';
  import Heart from './decor/Heart.svelte';
  import { casts } from './data/casts.js';
  import { schedule } from './data/schedule.js';

  const navIcons = [
    { id: 'system', en: 'System', ja: 'システム', href: '#system', icon: 'heart' },
    { id: 'menu', en: 'Menu', ja: 'メニュー', href: '#system', icon: 'menu' },
    { id: 'vip', en: 'VIP Room', ja: 'VIPルーム', href: '#system', icon: 'crown' },
    { id: 'gallery', en: 'Gallery', ja: 'ギャラリー', href: '#gallery', icon: 'camera' },
    { id: 'access', en: 'Access', ja: 'アクセス', href: '#access', icon: 'pin' },
    { id: 'sns', en: 'SNS', ja: '最新情報', href: '#sns', icon: 'wing' },
  ];
</script>

<section class="overview">
  <div class="wrap panel">
    <div class="col welcome-col">
      <div class="card welcome">
        <p class="eyebrow">Welcome</p>
        <h3>小悪魔からのご挨拶</h3>
        <p class="text">
          ようこそ、ご主人様。今宵もりりかふぇへ——<br />
          カウンター越しに、小悪魔たちとの甘いひとときを。
        </p>
      </div>

      <div class="card next-schedule">
        <p class="eyebrow">Next Schedule</p>
        <h3>出勤予定</h3>
        <ul>
          {#each schedule.slice(0, 3) as s}
            <li>
              <span class="date">{s.date} <em>{s.day}</em></span>
              <span class="time">{s.time}</span>
              <span class="casts">{s.casts}</span>
            </li>
          {/each}
        </ul>
        <a class="btn-outline small" href="#schedule">スケジュール一覧を見る</a>
      </div>
    </div>

    <div class="col cast-col">
      <p class="eyebrow center">Today&rsquo;s Cast</p>
      <div class="mini-cast-grid">
        {#each casts as c}
          <a class="mini-cast" href="#cast">
            <CastPortrait from={c.from} to={c.to} accent={c.accent} />
            <span class="status" class:active={c.active}><span class="dot"></span>{c.status}</span>
            <span class="name">{c.name}</span>
          </a>
        {/each}
      </div>
    </div>

    <div class="col reserve-col">
      <div class="card reserve">
        <span class="ring"><Heart size={20} color="#fff" /></span>
        <h3>RESERVATION</h3>
        <p class="text">事前に契約(ご予約)して、<br />特別な夜を確約しよう&hearts;</p>
        <a class="btn-contract small" href="#schedule">ご予約はこちら&hearts;</a>
      </div>
    </div>
  </div>

  <div class="wrap iconnav">
    {#each navIcons as n}
      <a class="icon-item" href={n.href}>
        <span class="diamond">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            {#if n.icon === 'heart'}
              <path fill="currentColor" d="M12 21s-7.5-4.6-10-9.1C0.3 8.2 1.9 4.4 5.6 3.5c2.3-0.6 4.6 0.5 6.4 2.7 1.8-2.2 4.1-3.3 6.4-2.7 3.7 0.9 5.3 4.7 3.6 8.4C19.5 16.4 12 21 12 21z" />
            {:else if n.icon === 'menu'}
              <path stroke="currentColor" stroke-width="1.6" stroke-linecap="round" d="M6 3v8m0 0v10m0-10c-1.7 0-3-1.5-3-4V3m6 0v18m6-18c-2.2 0-4 2.2-4 6.5S15.8 13 18 13V3Zm0 0v18" />
            {:else if n.icon === 'crown'}
              <path fill="currentColor" d="M3 8l4 3 5-6 5 6 4-3-2 11H5L3 8Zm2 13h14v2H5v-2Z" />
            {:else if n.icon === 'camera'}
              <path stroke="currentColor" stroke-width="1.6" d="M3 8.5A1.5 1.5 0 0 1 4.5 7H8l1.5-2h5L16 7h3.5A1.5 1.5 0 0 1 21 8.5v10A1.5 1.5 0 0 1 19.5 20h-15A1.5 1.5 0 0 1 3 18.5v-10Z" />
              <circle cx="12" cy="13" r="3.4" stroke="currentColor" stroke-width="1.6" />
            {:else if n.icon === 'pin'}
              <path stroke="currentColor" stroke-width="1.6" d="M12 21s7-7.2 7-12a7 7 0 1 0-14 0c0 4.8 7 12 7 12Z" />
              <circle cx="12" cy="9" r="2.4" stroke="currentColor" stroke-width="1.6" />
            {:else}
              <path fill="currentColor" d="M12 12c-1-3-5-6-10-5 1.5 1 2 2 2 3.5-2.5 0-3.5 1.5-3.5 3.5 1.5-.7 3-.7 4 .7-1.5.7-2.3 2.3-2 4 1.2-1.7 2.7-2.5 4-2C7 19 12 18 12 12Zm0 0c1-3 5-6 10-5-1.5 1-2 2-2 3.5 2.5 0 3.5 1.5 3.5 3.5-1.5-.7-3-.7-4 .7 1.5.7 2.3 2.3 2 4-1.2-1.7-2.7-2.5-4-2C17 19 12 18 12 12Z" />
            {/if}
          </svg>
        </span>
        <span class="labels">
          <span class="en">{n.en}</span>
          <span class="ja">{n.ja}</span>
        </span>
      </a>
    {/each}
  </div>
</section>

<style>
  .overview {
    position: relative;
    background: var(--pure-white);
    padding: 44px 0 52px;
    border-bottom: 1px solid var(--baby-pink);
  }

  .panel {
    display: grid;
    grid-template-columns: 260px 1fr 230px;
    gap: 22px;
    align-items: stretch;
  }

  .col {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .card {
    background: var(--milk-white);
    border: 1px solid var(--rose-pink);
    border-radius: var(--radius-md);
    padding: 20px 22px;
    box-shadow: var(--shadow-soft);
  }

  .eyebrow {
    font-family: var(--font-en-elegant);
    letter-spacing: 0.28em;
    font-size: 11px;
    font-weight: 700;
    color: var(--gold-deep);
    text-transform: uppercase;
    margin: 0 0 6px;
  }

  .eyebrow.center {
    text-align: center;
  }

  .welcome h3,
  .next-schedule h3,
  .reserve h3 {
    font-family: var(--font-jp-heading);
    font-size: 17px;
    color: var(--ink);
    margin-bottom: 8px;
  }

  .welcome .text {
    font-size: 12.5px;
    line-height: 1.9;
    color: var(--ink-soft);
  }

  .next-schedule ul {
    display: flex;
    flex-direction: column;
    gap: 9px;
    margin-bottom: 14px;
  }

  .next-schedule li {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 8px;
    font-size: 11.5px;
    padding-bottom: 8px;
    border-bottom: 1px dashed var(--rose-pink);
    color: var(--ink-soft);
  }

  .next-schedule .date {
    font-weight: 700;
    color: var(--cherry-pink-deep);
  }

  .next-schedule .date em {
    font-style: normal;
    font-family: var(--font-en-elegant);
    color: var(--gold-deep);
    margin-left: 2px;
  }

  .next-schedule .casts {
    width: 100%;
    color: var(--ink);
    font-weight: 600;
  }

  .btn-outline.small,
  .btn-contract.small {
    width: 100%;
    justify-content: center;
    padding: 10px 14px;
    font-size: 12.5px;
  }

  .cast-col {
    justify-content: flex-start;
  }

  .mini-cast-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 10px;
    flex: 1;
  }

  .mini-cast {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    padding: 8px;
    border-radius: var(--radius-md);
    border: 1px solid var(--baby-pink);
    background: var(--milk-white);
    transition: transform 0.2s ease, border-color 0.2s ease;
  }

  .mini-cast:hover {
    transform: translateY(-4px);
    border-color: var(--cherry-pink);
  }

  .mini-cast .status {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-size: 9.5px;
    font-weight: 700;
    color: var(--ink-soft);
  }

  .mini-cast .status .dot {
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: #b7b7b7;
  }

  .mini-cast .status.active {
    color: var(--cherry-pink-deep);
  }

  .mini-cast .status.active .dot {
    background: var(--cherry-pink-deep);
  }

  .mini-cast .name {
    font-family: var(--font-jp-heading);
    font-size: 13.5px;
    color: var(--ink);
  }

  .reserve-col {
    justify-content: stretch;
  }

  .reserve {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    justify-content: center;
    gap: 10px;
    background: radial-gradient(circle at 30% 10%, rgba(255, 255, 255, 0.5), transparent 60%),
      linear-gradient(150deg, var(--cherry-pink) 0%, var(--cherry-pink-deep) 100%);
    border: none;
  }

  .reserve .ring {
    width: 46px;
    height: 46px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(255, 255, 255, 0.22);
    border: 1px solid rgba(255, 255, 255, 0.6);
  }

  .reserve h3 {
    font-family: var(--font-en-elegant);
    letter-spacing: 0.14em;
    color: #fff;
    font-size: 15px;
  }

  .reserve .text {
    font-size: 12px;
    line-height: 1.8;
    color: #fff;
    opacity: 0.92;
  }

  .reserve .btn-contract {
    margin-top: 6px;
    background: var(--pure-white);
    color: var(--cherry-pink-deep);
    border-color: var(--pure-white);
  }

  /* icon nav strip */
  .iconnav {
    margin-top: 40px;
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    gap: 10px;
    padding-top: 34px;
    border-top: 1px dashed var(--rose-pink);
  }

  .icon-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    padding: 10px 4px;
    border-radius: var(--radius-sm);
    transition: transform 0.2s ease;
  }

  .icon-item:hover {
    transform: translateY(-3px);
  }

  .diamond {
    width: 52px;
    height: 52px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--gold-deep);
    border: 1.5px solid var(--gold-line);
    transform: rotate(45deg);
    border-radius: 8px;
    background: linear-gradient(160deg, #fff, var(--milk-white));
    box-shadow: var(--shadow-soft);
  }

  .diamond svg {
    transform: rotate(-45deg);
  }

  .labels {
    display: flex;
    flex-direction: column;
    align-items: center;
    line-height: 1.3;
  }

  .labels .en {
    font-family: var(--font-en-elegant);
    font-size: 11.5px;
    font-weight: 700;
    letter-spacing: 0.1em;
    color: var(--ink);
  }

  .labels .ja {
    font-size: 10px;
    color: var(--ink-soft);
  }

  @media (max-width: 980px) {
    .panel {
      grid-template-columns: 1fr;
    }
    .mini-cast-grid {
      grid-template-columns: repeat(4, 1fr);
    }
  }

  @media (max-width: 620px) {
    .iconnav {
      grid-template-columns: repeat(3, 1fr);
      row-gap: 22px;
    }
    .mini-cast-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }
</style>
