// Shared reactive flag: flips true once the splash logo has docked
// into its final hero position, so other components (cast entrance)
// can wait for it instead of animating immediately on mount.
export const intro = $state({ ready: false });
