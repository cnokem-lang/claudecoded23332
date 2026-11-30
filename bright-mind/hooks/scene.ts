// The Bright Mind backdrop: deep space, drifting nebulae, twinkling stars,
// a lightbulb constellation with a glowing idea at its heart, orbiting
// thoughts, a ringed planet and the odd shooting star.

// A small seeded random, so the sky is the same every session.
function rng(seed: number): () => number {
  let s = seed >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 4294967296
  }
}

const r = rng(20261130)
const f = (n: number) => n.toFixed(1)

// Starfield across a 1600 x 1000 sky.
const STAR_COLORS = ['#ffffff', '#dfe6ff', '#bcd0ff', '#ffe9b8', '#e8d6ff']
let stars = ''
for (let i = 0; i < 170; i++) {
  const x = r() * 1600
  const y = r() * 1000
  const big = r() < 0.12
  const radius = big ? 1.4 + r() * 1.1 : 0.4 + r() * 0.9
  const color = STAR_COLORS[Math.floor(r() * STAR_COLORS.length)]
  const dur = 4 + r() * 6
  const delay = -r() * dur
  const rest = 0.45 + r() * 0.4
  stars += `<circle class="tw" cx="${f(x)}" cy="${f(y)}" r="${f(radius)}" fill="${color}" opacity="${rest.toFixed(2)}" style="animation-duration:${f(dur)}s;animation-delay:${f(delay)}s"/>`
}

// The lightbulb constellation, in its own 200 x 260 box.
const BULB: readonly [number, number][] = [
  [100, 18], [140, 30], [168, 60], [178, 100], [166, 138], [142, 164], [134, 196],
  [66, 196], [58, 164], [34, 138], [22, 100], [32, 60], [60, 30],
]
const FILAMENT: readonly [number, number][] = [[80, 196], [86, 150], [94, 118], [100, 138], [106, 118], [114, 150], [120, 196]]

const bulbPath = 'M' + BULB.map(([x, y]) => `${x} ${y}`).join(' L') + ' Z'
const filamentPath = 'M' + FILAMENT.map(([x, y]) => `${x} ${y}`).join(' L')

let bulbStars = ''
BULB.forEach(([x, y], i) => {
  bulbStars += `<circle class="node" cx="${x}" cy="${y}" r="${i % 3 === 0 ? 3.4 : 2.4}" style="animation-delay:${(i * 0.45).toFixed(2)}s"/>`
})
FILAMENT.slice(1, -1).forEach(([x, y], i) => {
  bulbStars += `<circle class="node gold" cx="${x}" cy="${y}" r="2.2" style="animation-delay:${(i * 0.6 + 0.3).toFixed(2)}s"/>`
})

export const SCENE = `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
<style>
  .tw { animation: twinkle 6s ease-in-out infinite; }
  @keyframes twinkle { 0%, 100% { opacity: 0.35; } 50% { opacity: 1; } }

  .neb { transform-box: fill-box; transform-origin: center; animation: drift 60s ease-in-out infinite alternate; }
  .neb.b { animation-duration: 80s; animation-direction: alternate-reverse; }
  .neb.c { animation-duration: 95s; }
  @keyframes drift { from { transform: translate(-30px, -10px) scale(1); } to { transform: translate(40px, 20px) scale(1.12); } }

  .sky { animation: turn 240s linear infinite; transform-origin: 800px 500px; }
  @keyframes turn { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

  .line { fill: none; stroke: #9fb8ff; stroke-width: 1.2; stroke-opacity: 0.55; stroke-linejoin: round;
          stroke-dasharray: 900; stroke-dashoffset: 0; animation: draw 18s ease-in-out infinite; }
  .line.fil { stroke: #ffd27a; stroke-opacity: 0.8; animation-delay: 1.5s; }
  @keyframes draw { 0% { stroke-dashoffset: 900; } 35%, 85% { stroke-dashoffset: 0; } 100% { stroke-dashoffset: -900; } }

  .node { fill: #e6edff; animation: node 5s ease-in-out infinite; }
  .node.gold { fill: #ffe3a3; }
  @keyframes node { 0%, 100% { opacity: 0.6; } 50% { opacity: 1; } }

  .idea { transform-box: fill-box; transform-origin: center; animation: glow 7s ease-in-out infinite; }
  @keyframes glow { 0%, 100% { opacity: 0.55; transform: scale(0.92); } 50% { opacity: 0.95; transform: scale(1.08); } }

  .orbit { transform-origin: 100px 110px; animation: turn 40s linear infinite; }
  .orbit.slow { animation-duration: 70s; animation-direction: reverse; }

  .planet-ring { transform-origin: 160px 160px; animation: wobble 30s ease-in-out infinite alternate; }
  @keyframes wobble { from { transform: rotate(-4deg); } to { transform: rotate(4deg); } }

  .comet { opacity: 0; animation: shoot 17s linear infinite; }
  .comet.two { animation-duration: 23s; animation-delay: 9s; }
  @keyframes shoot {
    0%, 90% { opacity: 0; transform: translate(0, 0); }
    92% { opacity: 0.9; }
    97% { opacity: 0.7; }
    100% { opacity: 0; transform: translate(-520px, 300px); }
  }
</style>
<defs>
  <linearGradient id="space" x1="0" y1="0" x2="0.3" y2="1">
    <stop offset="0" stop-color="#05061a"/>
    <stop offset="0.55" stop-color="#0a0d2b"/>
    <stop offset="1" stop-color="#120c2e"/>
  </linearGradient>
  <radialGradient id="nebViolet"><stop offset="0" stop-color="#7b4dff" stop-opacity="0.45"/><stop offset="1" stop-color="#7b4dff" stop-opacity="0"/></radialGradient>
  <radialGradient id="nebTeal"><stop offset="0" stop-color="#22c3c9" stop-opacity="0.28"/><stop offset="1" stop-color="#22c3c9" stop-opacity="0"/></radialGradient>
  <radialGradient id="nebRose"><stop offset="0" stop-color="#ff5c9d" stop-opacity="0.22"/><stop offset="1" stop-color="#ff5c9d" stop-opacity="0"/></radialGradient>
  <radialGradient id="ideaGlow"><stop offset="0" stop-color="#fff6d8" stop-opacity="1"/><stop offset="0.25" stop-color="#ffd166" stop-opacity="0.7"/><stop offset="1" stop-color="#ffb020" stop-opacity="0"/></radialGradient>
  <radialGradient id="planetBody" cx="0.35" cy="0.3"><stop offset="0" stop-color="#8e7bff"/><stop offset="0.6" stop-color="#3b2d8f"/><stop offset="1" stop-color="#140f3a"/></radialGradient>
  <linearGradient id="tail" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffffff" stop-opacity="1"/><stop offset="1" stop-color="#9fb8ff" stop-opacity="0"/></linearGradient>
</defs>

<!-- the sky fills and crops to any screen -->
<svg width="100%" height="100%" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
<rect width="1600" height="1000" fill="url(#space)"/>

<!-- nebulae -->
<ellipse class="neb" cx="1150" cy="260" rx="520" ry="330" fill="url(#nebViolet)"/>
<ellipse class="neb b" cx="300" cy="720" rx="480" ry="300" fill="url(#nebTeal)"/>
<ellipse class="neb c" cx="820" cy="520" rx="420" ry="260" fill="url(#nebRose)"/>

<!-- stars, turning very slowly -->
<g class="sky">${stars}</g>

<!-- shooting stars -->
<g class="comet"><line x1="1450" y1="80" x2="1560" y2="16" stroke="url(#tail)" stroke-width="2" stroke-linecap="round"/></g>
<g class="comet two"><line x1="1100" y1="40" x2="1190" y2="-12" stroke="url(#tail)" stroke-width="1.6" stroke-linecap="round"/></g>

</svg>

<!-- the bright mind: a lightbulb constellation, top right -->
<svg width="100%" height="100%" viewBox="0 0 640 400" preserveAspectRatio="xMaxYMin meet">
  <g transform="translate(420 20)">
    <circle class="idea" cx="100" cy="110" r="70" fill="url(#ideaGlow)" opacity="0.75"/>
    <g class="orbit"><ellipse cx="100" cy="110" rx="118" ry="44" fill="none" stroke="#9fb8ff" stroke-opacity="0.18"/><circle cx="218" cy="110" r="4" fill="#8fe3ff"/></g>
    <g class="orbit slow"><ellipse cx="100" cy="110" rx="96" ry="126" fill="none" stroke="#c8a6ff" stroke-opacity="0.14"/><circle cx="100" cy="-16" r="3" fill="#ffb3e1"/></g>
    <path class="line" d="${bulbPath}"/>
    <path class="line fil" d="${filamentPath}"/>
    <path class="line" d="M70 212 L130 212 M76 226 L124 226 M88 240 L112 240"/>
    ${bulbStars}
    <circle cx="100" cy="110" r="5" fill="#fffaf0"/>
  </g>
</svg>

<!-- ringed planet, bottom left -->
<svg width="100%" height="100%" viewBox="0 0 900 560" preserveAspectRatio="xMinYMax meet">
  <g transform="translate(-40 360)">
    <g class="planet-ring">
      <path d="M30 175 A130 34 -14 0 1 290 145" fill="none" stroke="#c8b6ff" stroke-opacity="0.35" stroke-width="10"/>
      <circle cx="160" cy="160" r="82" fill="url(#planetBody)"/>
      <path d="M30 175 A130 34 -14 0 0 290 145" fill="none" stroke="#e5dbff" stroke-opacity="0.55" stroke-width="10"/>
    </g>
  </g>
</svg>
</svg>`
