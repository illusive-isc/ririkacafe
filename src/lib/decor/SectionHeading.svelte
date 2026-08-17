<script>
  import Sparkle from './Sparkle.svelte';

  let { eyebrow = '', title = '', jpSub = '', align = 'center' } = $props();
</script>

<div class="heading" class:left={align === 'left'}>
  <p class="eyebrow">{eyebrow}</p>
  <h2>{title}</h2>
  {#if jpSub}
    <p class="jp-sub">{jpSub}</p>
  {/if}
  <div class="orn">
    <span class="line"></span>
    <Sparkle size={16} />
    <span class="line"></span>
  </div>
</div>

<style>
  .heading {
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
  }

  .heading.left {
    text-align: left;
    align-items: flex-start;
  }

  .eyebrow {
    font-family: var(--font-en-elegant);
    letter-spacing: 0.4em;
    font-size: 13px;
    color: var(--cherry-pink-deep);
    font-weight: 600;
    text-transform: uppercase;
    margin: 0;
  }

  h2 {
    font-family: var(--font-jp-heading);
    font-size: clamp(28px, 4vw, 42px);
    color: var(--ink);
    letter-spacing: 0.04em;
  }

  .jp-sub {
    font-size: 14.5px;
    color: var(--ink-soft);
    letter-spacing: 0.05em;
  }

  .orn {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-top: 2px;
  }

  .line {
    height: 1px;
    width: 44px;
    background: linear-gradient(90deg, transparent, var(--gold-line));
  }

  .orn .line:last-child {
    background: linear-gradient(90deg, var(--gold-line), transparent);
  }
</style>
