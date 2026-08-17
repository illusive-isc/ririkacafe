<script>
  import { onMount } from 'svelte';
  import { intro } from './introState.svelte.js';

  let visible = $state(true);
  let bgEl = $state();

  onMount(() => {
    requestAnimationFrame(() => {
      const logoEl = document.querySelector('.logo-mark');

      if (!logoEl) {
        finish();
        return;
      }

      const naturalRect = logoEl.getBoundingClientRect();
      const bigWidth = Math.min(window.innerWidth * 0.58, 420);
      const scale = bigWidth / naturalRect.width;

      const naturalCenterX = naturalRect.left + naturalRect.width / 2;
      const naturalCenterY = naturalRect.top + naturalRect.height / 2;
      const dx = window.innerWidth / 2 - naturalCenterX;
      const dy = window.innerHeight / 2 - naturalCenterY;

      logoEl.style.transition = 'none';
      logoEl.style.zIndex = '600';
      logoEl.style.transform = `translate(${dx}px, ${dy}px) scale(${scale})`;
      logoEl.style.opacity = '1';

      // force reflow so the big centered state paints before animating back
      void logoEl.offsetHeight;

      setTimeout(() => {
        logoEl.style.transition = 'transform 0.9s cubic-bezier(0.65, 0, 0.35, 1)';
        logoEl.style.transform = '';

        if (bgEl) {
          bgEl.style.transition = 'opacity 0.7s ease 0.25s';
          bgEl.style.opacity = '0';
        }

        setTimeout(() => {
          logoEl.style.transition = '';
          logoEl.style.zIndex = '';
          finish();
        }, 980);
      }, 550);
    });
  });

  function finish() {
    visible = false;
    intro.ready = true;
  }
</script>

{#if visible}
  <div class="splash-bg" bind:this={bgEl}></div>
{/if}

<style>
  .splash-bg {
    position: fixed;
    inset: 0;
    z-index: 500;
    background: var(--pure-white, #fff);
    pointer-events: none;
  }
</style>
