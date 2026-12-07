/**
 * Generates a smooth, repeatable "stage route" line for a stage name.
 * The same name always gives the same shape, so every stage gets its own
 * picture without needing an image file for each one.
 */

/**
 * Hashes a string to a 32-bit seed (FNV-1a).
 * @param {string} text
 * @returns {number}
 */
function hashString(text) {
  let hash = 2166136261
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i)
    hash = Math.imul(hash, 16777619)
  }
  return hash >>> 0
}

/**
 * Small seeded random number generator (mulberry32).
 * @param {number} seed
 * @returns {function(): number} Returns numbers from 0 up to (not including) 1.
 */
function seededRandom(seed) {
  let a = seed
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/**
 * @param {string} name Stage name used as the seed.
 * @param {number} [width=200] Drawing width.
 * @param {number} [height=120] Drawing height.
 * @returns {{ d: string, start: {x:number,y:number}, end: {x:number,y:number} }}
 *   SVG path data plus the start and finish points.
 */
export function routeSketch(name, width = 200, height = 120) {
  const random = seededRandom(hashString(name || 'stage'))
  const count = 8
  const marginX = 16
  const marginY = 20
  const points = []
  let lastY = marginY + random() * (height - marginY * 2)
  for (let i = 0; i < count; i++) {
    const x = marginX + (i * (width - marginX * 2)) / (count - 1)
    // keep each bend noticeable but inside the picture
    let y = marginY + random() * (height - marginY * 2)
    if (Math.abs(y - lastY) < 18) y = y > height / 2 ? y - 28 : y + 28
    y = Math.min(height - marginY, Math.max(marginY, y))
    points.push({ x, y })
    lastY = y
  }

  // Catmull-Rom -> cubic Bezier so the line is smooth
  let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] || points[i]
    const p1 = points[i]
    const p2 = points[i + 1]
    const p3 = points[i + 2] || p2
    const c1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 }
    const c2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 }
    d += ` C ${c1.x.toFixed(1)} ${c1.y.toFixed(1)}, ${c2.x.toFixed(1)} ${c2.y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`
  }
  return { d, start: points[0], end: points[points.length - 1] }
}