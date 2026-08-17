<script>
  let { size = 14, color = '#CDA15A' } = $props();
</script>

<svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path
    d="M12 0 C12 6.5 13.5 9.5 12 12 C13.5 14.5 12 17.5 12 24 C12 17.5 10.5 14.5 12 12 C10.5 9.5 12 6.5 12 0 Z"
    fill={color}
  />
  <path
    d="M0 12 C6.5 12 9.5 10.5 12 12 C14.5 10.5 17.5 12 24 12 C17.5 12 14.5 13.5 12 12 C9.5 13.5 6.5 12 0 12 Z"
    fill={color}
  />
</svg>
