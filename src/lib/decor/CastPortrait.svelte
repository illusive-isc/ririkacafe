<script>
  // Illustration-less placeholder "portrait" panel used until real cast
  // artwork is dropped in. Keeps the trading-card layout looking finished.
  let { from = '#FFD9E8', to = '#FF9FBE', accent = '#FF78A8' } = $props();
</script>

<div class="portrait" style:--from={from} style:--to={to}>
  <div class="glow"></div>
  <svg class="bust" viewBox="0 0 200 244" fill="none" xmlns="http://www.w3.org/2000/svg">
    <!-- twintail hair, behind everything -->
    <path d="M50 92 C32 104 22 136 27 176 C34 162 47 152 56 154 C47 132 47 108 60 94 Z" fill={accent} />
    <path d="M150 92 C168 104 178 136 173 176 C166 162 153 152 144 154 C153 132 153 108 140 94 Z" fill={accent} />

    <!-- hair mass behind head -->
    <ellipse cx="100" cy="84" rx="56" ry="52" fill={accent} />

    <!-- face -->
    <circle cx="100" cy="96" r="42" fill="#FFF6F1" />

    <!-- bangs with center part -->
    <path
      d="M59 80 C59 55 77 41 100 41 C123 41 141 55 141 80
         C141 68 129 75 121 67 C115 75 107 69 100 75
         C93 69 85 75 79 67 C71 75 59 68 59 80 Z"
      fill={accent}
    />

    <!-- devil horns -->
    <path d="M79 48 C75 32 79 20 89 14 C85 28 87 40 91 48 Z" fill="#1A1A1A" opacity="0.88" />
    <path d="M121 48 C125 32 121 20 111 14 C115 28 113 40 109 48 Z" fill="#1A1A1A" opacity="0.88" />

    <!-- ribbon -->
    <g transform="translate(128 52)">
      <path d="M0 0 L-11 -6 L-11 6 Z" fill="#1A1A1A" />
      <path d="M0 0 L11 -6 L11 6 Z" fill="#1A1A1A" />
      <circle cx="0" cy="0" r="3" fill="#1A1A1A" />
    </g>

    <!-- closed happy eyes -->
    <path d="M79 98 Q86 90 93 98" stroke="#3d2f38" stroke-width="3.2" fill="none" stroke-linecap="round" />
    <path d="M107 98 Q114 90 121 98" stroke="#3d2f38" stroke-width="3.2" fill="none" stroke-linecap="round" />

    <!-- blush -->
    <ellipse cx="76" cy="110" rx="8" ry="5" fill={accent} opacity="0.4" />
    <ellipse cx="124" cy="110" rx="8" ry="5" fill={accent} opacity="0.4" />

    <!-- mouth -->
    <path d="M96 117 Q100 121 104 117" stroke="#3d2f38" stroke-width="2.2" fill="none" stroke-linecap="round" />

    <!-- shoulders / dress -->
    <path d="M28 244 C28 186 58 164 100 164 C142 164 172 186 172 244 Z" fill={accent} />
    <path d="M28 244 C28 198 54 176 100 176 C146 176 172 198 172 244 Z" fill="#FFF7FA" opacity="0.32" />
    <!-- frill trim -->
    <path
      d="M40 208 q6 8 12 0 q6 8 12 0 q6 8 12 0 q6 8 12 0 q6 8 12 0 q6 8 12 0 q6 8 12 0"
      stroke="#FFF7FA"
      stroke-width="2.4"
      fill="none"
      opacity="0.55"
      stroke-linecap="round"
    />

    <!-- tiny bat wings at shoulders -->
    <path d="M28 196 C14 192 4 196 -2 206 C8 204 16 206 22 212 Z" fill="#1A1A1A" />
    <path d="M172 196 C186 192 196 196 202 206 C192 204 184 206 178 212 Z" fill="#1A1A1A" />
  </svg>
  <div class="sparkle s1"></div>
  <div class="sparkle s2"></div>
  <div class="sparkle s3"></div>
</div>

<style>
  .portrait {
    position: relative;
    width: 100%;
    aspect-ratio: 3 / 4;
    border-radius: 16px;
    overflow: hidden;
    background: linear-gradient(160deg, var(--from) 0%, var(--to) 65%, #fff 130%);
    display: flex;
    align-items: flex-end;
    justify-content: center;
  }

  .glow {
    position: absolute;
    inset: -20% -20% auto -20%;
    height: 60%;
    background: radial-gradient(closest-side, rgba(255, 255, 255, 0.65), transparent 70%);
  }

  .bust {
    width: 84%;
    position: relative;
    z-index: 1;
    filter: drop-shadow(0 10px 16px rgba(120, 50, 80, 0.18));
  }

  .sparkle {
    position: absolute;
    width: 8px;
    height: 8px;
    background: #fff;
    clip-path: polygon(50% 0%, 60% 40%, 100% 50%, 60% 60%, 50% 100%, 40% 60%, 0% 50%, 40% 40%);
    opacity: 0.9;
  }

  .s1 {
    top: 14%;
    left: 16%;
    width: 10px;
    height: 10px;
  }

  .s2 {
    top: 24%;
    right: 14%;
    width: 7px;
    height: 7px;
  }

  .s3 {
    bottom: 30%;
    right: 20%;
    width: 6px;
    height: 6px;
  }
</style>
