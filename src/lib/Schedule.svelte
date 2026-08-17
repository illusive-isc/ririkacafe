<script>
  import SectionHeading from './decor/SectionHeading.svelte';
  import { schedule } from './data/schedule.js';
</script>

<section id="schedule" class="section-pad schedule">
  <div class="wrap">
    <SectionHeading eyebrow="Next Schedule" title="出勤スケジュール" jpSub="ご希望の小悪魔と契約できる夜をチェック" />

    <div class="list">
      {#each schedule as s, i}
        <div class="row" style:animation-delay={`${i * 0.05}s`}>
          <div class="date">
            <span class="d">{s.date}</span>
            <span class="w">{s.day}</span>
          </div>
          <div class="info">
            <p class="casts">{s.casts}</p>
            <p class="time">{s.time}</p>
          </div>
          <span class="tag">{s.tag}</span>
          <a class="row-cta" href="#access">ご予約 &rarr;</a>
        </div>
      {/each}
    </div>

    <div class="cta-wrap">
      <a class="btn-outline" href="#sns">最新スケジュールをSNSで見る</a>
    </div>
  </div>
</section>

<style>
  .schedule {
    background: var(--milk-white);
  }

  .list {
    margin-top: 48px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .row {
    display: grid;
    grid-template-columns: 84px 1fr auto auto;
    align-items: center;
    gap: 18px;
    padding: 16px 22px;
    background: var(--pure-white);
    border: 1px solid var(--baby-pink);
    border-radius: var(--radius-md);
    transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
  }

  .row:hover {
    transform: translateX(6px);
    border-color: var(--cherry-pink);
    box-shadow: var(--shadow-soft);
  }

  .date {
    display: flex;
    flex-direction: column;
    align-items: center;
    line-height: 1.1;
    color: var(--cherry-pink-deep);
    border-right: 1px dashed var(--rose-pink);
    padding-right: 16px;
  }

  .date .d {
    font-family: var(--font-jp-heading);
    font-size: 18px;
  }

  .date .w {
    font-family: var(--font-en-elegant);
    font-size: 11px;
    letter-spacing: 0.15em;
    color: var(--gold-deep);
    margin-top: 2px;
  }

  .info .casts {
    font-size: 14.5px;
    font-weight: 700;
    color: var(--ink);
  }

  .info .time {
    font-size: 12px;
    color: var(--ink-soft);
    margin-top: 3px;
  }

  .tag {
    font-size: 11.5px;
    font-weight: 700;
    color: var(--gold-deep);
    background: rgba(242, 212, 154, 0.28);
    border: 1px solid var(--gold-line);
    padding: 6px 12px;
    border-radius: 999px;
    white-space: nowrap;
  }

  .row-cta {
    font-size: 12.5px;
    font-weight: 700;
    color: var(--cherry-pink-deep);
    white-space: nowrap;
  }

  .cta-wrap {
    margin-top: 36px;
    display: flex;
    justify-content: center;
  }

  @media (max-width: 700px) {
    .row {
      grid-template-columns: 60px 1fr;
      grid-template-areas: 'date info' 'tag cta';
      row-gap: 10px;
    }
    .date { grid-area: date; padding-right: 12px; }
    .info { grid-area: info; }
    .tag { grid-area: tag; justify-self: start; }
    .row-cta { grid-area: cta; justify-self: end; }
  }
</style>
