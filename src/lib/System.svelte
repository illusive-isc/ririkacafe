<script>
  import SectionHeading from './decor/SectionHeading.svelte';
  import Heart from './decor/Heart.svelte';

  const pricing = [
    { label: 'セット料金（60分）', value: '¥3,300' },
    { label: 'カウンターチャージ', value: '¥1,100' },
    { label: '延長（30分）', value: '¥1,650' },
    { label: 'VIPルーム利用料', value: '¥5,500〜' },
    { label: 'ボトル契約（本契約）', value: '¥16,500〜' },
  ];

  const promises = [
    '写真・映像の無断撮影、無断転載はご遠慮ください。',
    '過度な連絡先交換・お持ち帰りのお誘いはお断りしております。',
    'キャストへの暴言・お触りなど、契約に反する行為は禁止です。',
    'ご予約優先制です。事前のご契約（ご予約）をおすすめします。',
    '飲酒は二十歳になってから。ご本人確認をお願いする場合がございます。',
    '当日の体調・気分により、契約内容が変更となる場合がございます。',
  ];

  const articles = [
    { num: '第一条', title: '料金について', desc: '甘い時間には、相応の対価を——お会計は明朗会計にてご案内いたします。' },
    { num: '第二条', title: 'ご利用時間', desc: '営業 20:00〜24:00（Sat / Sun / Mon）。深夜の契約は延長にてご案内いたします。' },
    { num: '第三条', title: '接客スタイル', desc: '当店は指名制ではなく、カウンター越しに小悪魔たちと自由に語らうスタイルです。' },
  ];
</script>

<section id="system" class="section-pad system">
  <div class="wrap">
    <SectionHeading eyebrow="Contract &amp; System" title="悪魔とのお約束" jpSub="—魔法の契約書— ご利用前に必ずお読みください" />

    <div class="book">
      <div class="ribbon" aria-hidden="true"></div>
      <div class="seal" aria-hidden="true">
        <Heart size={20} color="#fff" />
      </div>

      <div class="book-inner">
        <header class="book-head">
          <p class="latin">RIRIKA CAFE CONTRACT</p>
          <h3>契約書</h3>
          <p class="sub">この書に触れた時、あなたと小悪魔の契約は始まる。</p>
        </header>

        <div class="articles">
          {#each articles as a}
            <div class="article">
              <span class="art-num">{a.num}</span>
              <div>
                <h4>{a.title}</h4>
                <p>{a.desc}</p>
              </div>
            </div>
          {/each}
        </div>

        <div class="split">
          <div class="pricing">
            <h4 class="col-title"><Heart size={13} color="#F0568F" /> 料金システム</h4>
            <ul>
              {#each pricing as p}
                <li><span>{p.label}</span><span class="dots"></span><strong>{p.value}</strong></li>
              {/each}
            </ul>
            <p class="note">※ 表示価格は税込です。詳細は店舗までお問い合わせください。</p>
          </div>

          <div class="promises">
            <h4 class="col-title"><Heart size={13} color="#F0568F" /> 小悪魔とのお約束</h4>
            <ul>
              {#each promises as p}
                <li><span class="check">✦</span>{p}</li>
              {/each}
            </ul>
          </div>
        </div>

        <footer class="sign">
          <span class="line"></span>
          <p>この契約書を胸に、りりかふぇへお越しください。</p>
          <span class="line"></span>
        </footer>
      </div>
    </div>
  </div>
</section>

<style>
  .system {
    background: linear-gradient(180deg, var(--milk-white) 0%, var(--baby-pink) 100%);
  }

  .book {
    position: relative;
    margin-top: 56px;
    max-width: 900px;
    margin-inline: auto;
    border-radius: 22px;
    background: var(--pure-white);
    border: 1px solid var(--gold-line);
    box-shadow: var(--shadow-gold);
  }

  .ribbon {
    position: absolute;
    left: 46px;
    top: -14px;
    width: 26px;
    height: 74px;
    background: linear-gradient(180deg, var(--cherry-pink), var(--cherry-pink-deep));
    clip-path: polygon(0 0, 100% 0, 100% 78%, 50% 100%, 0 78%);
    box-shadow: 0 6px 10px rgba(0, 0, 0, 0.12);
  }

  .seal {
    position: absolute;
    top: -22px;
    right: 48px;
    width: 46px;
    height: 46px;
    border-radius: 50%;
    background: radial-gradient(circle at 35% 30%, var(--champagne-gold), var(--gold-deep));
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 8px 14px rgba(205, 161, 90, 0.5);
    border: 2px solid var(--pure-white);
  }

  .book-inner {
    padding: clamp(28px, 5vw, 56px);
  }

  .book-head {
    text-align: center;
    padding-bottom: 26px;
    border-bottom: 1px dashed var(--rose-pink);
  }

  .book-head .latin {
    font-family: var(--font-en-elegant);
    font-size: 11px;
    letter-spacing: 0.4em;
    color: var(--gold-deep);
    text-transform: uppercase;
  }

  .book-head h3 {
    margin-top: 8px;
    font-family: var(--font-jp-heading);
    font-size: 30px;
    color: var(--ink);
  }

  .book-head .sub {
    margin-top: 8px;
    font-size: 13px;
    color: var(--ink-soft);
  }

  .articles {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 18px;
    padding-block: 28px;
    border-bottom: 1px dashed var(--rose-pink);
  }

  .article {
    display: flex;
    gap: 12px;
  }

  .art-num {
    flex-shrink: 0;
    font-family: var(--font-jp-heading);
    font-size: 13px;
    color: var(--pure-white);
    background: var(--cherry-pink-deep);
    border-radius: 8px;
    padding: 4px 8px;
    height: fit-content;
  }

  .article h4 {
    font-size: 14.5px;
    color: var(--ink);
    margin-bottom: 4px;
  }

  .article p {
    font-size: 12.5px;
    line-height: 1.7;
    color: var(--ink-soft);
  }

  .split {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 40px;
    padding-top: 28px;
  }

  .col-title {
    display: flex;
    align-items: center;
    gap: 7px;
    font-family: var(--font-jp-heading);
    font-size: 16px;
    color: var(--ink);
    margin-bottom: 16px;
  }

  .pricing ul li {
    display: flex;
    align-items: baseline;
    gap: 8px;
    padding: 9px 0;
    border-bottom: 1px dotted var(--rose-pink);
    font-size: 13px;
  }

  .pricing ul li span:first-child {
    color: var(--ink-soft);
    white-space: nowrap;
  }

  .pricing .dots {
    flex: 1;
  }

  .pricing ul li strong {
    color: var(--cherry-pink-deep);
    font-family: var(--font-jp-heading);
    font-size: 15px;
    white-space: nowrap;
  }

  .pricing .note {
    margin-top: 12px;
    font-size: 11px;
    color: var(--ink-soft);
    opacity: 0.8;
  }

  .promises ul li {
    display: flex;
    gap: 8px;
    padding: 7px 0;
    font-size: 12.8px;
    line-height: 1.7;
    color: var(--ink-soft);
  }

  .promises .check {
    color: var(--gold-deep);
    flex-shrink: 0;
  }

  .sign {
    margin-top: 30px;
    display: flex;
    align-items: center;
    gap: 14px;
    justify-content: center;
  }

  .sign p {
    font-family: var(--font-jp-heading);
    font-size: 13px;
    color: var(--gold-deep);
    white-space: nowrap;
  }

  .sign .line {
    height: 1px;
    flex: 1;
    max-width: 120px;
    background: linear-gradient(90deg, transparent, var(--gold-line));
  }

  .sign .line:last-child {
    background: linear-gradient(90deg, var(--gold-line), transparent);
  }

  @media (max-width: 760px) {
    .articles,
    .split {
      grid-template-columns: 1fr;
    }
  }
</style>
