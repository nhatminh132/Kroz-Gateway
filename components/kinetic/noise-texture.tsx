export function NoiseTexture() {
  return (
    <svg 
      className="noise-overlay" 
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <title>Background noise texture</title>
      <filter id="noise">
        <feTurbulence 
          type="fractalNoise" 
          baseFrequency="0.8" 
          numOctaves="4" 
          stitchTiles="stitch"
        />
      </filter>
      <rect width="100%" height="100%" filter="url(#noise)" />
    </svg>
  )
}
