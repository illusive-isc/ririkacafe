<script>
  let { size = 120, color = '#1A1A1A', opacity = 1 } = $props();
</script>

<svg
  class="bat-wings"
  width={size}
  height={size * 0.55}
  viewBox="0 0 220 120"
  fill="none"
  xmlns="http://www.w3.org/2000/svg"
  style:opacity
>
  <path
    d="M110 34
       C 96 14, 70 2, 50 4
       C 58 12, 60 18, 56 22
       C 40 14, 18 12, 2 20
       C 14 24, 22 30, 24 36
       C 10 36, 0 44, 0 52
       C 14 48, 26 50, 34 56
       C 22 58, 14 66, 12 76
       C 26 68, 40 66, 50 70
       C 60 74, 66 82, 68 92
       C 78 74, 90 52, 110 44
       Z"
    fill={color}
  />
  <path
    d="M110 34
       C 124 14, 150 2, 170 4
       C 162 12, 160 18, 164 22
       C 180 14, 202 12, 218 20
       C 206 24, 198 30, 196 36
       C 210 36, 220 44, 220 52
       C 206 48, 194 50, 186 56
       C 198 58, 206 66, 208 76
       C 194 68, 180 66, 170 70
       C 160 74, 154 82, 152 92
       C 142 74, 130 52, 110 44
       Z"
    fill={color}
  />
</svg>

<style>
  .bat-wings {
    display: block;
  }
</style>
