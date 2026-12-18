/** FNV-32 hash */
export function hash32(str: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h;
}

/** Mulberry32 PRNG */
export function mulberry32(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Collect client-side entropy */
export function collectEntropy(): string {
  const parts: (string | number)[] = [
    Date.now(),
    typeof navigator !== 'undefined' ? navigator.userAgent : '',
    typeof screen !== 'undefined' ? screen.width : 0,
    typeof screen !== 'undefined' ? screen.height : 0,
    typeof devicePixelRatio !== 'undefined' ? devicePixelRatio : 1,
    typeof Intl !== 'undefined'
      ? Intl.DateTimeFormat().resolvedOptions().timeZone
      : '',
    typeof navigator !== 'undefined' ? navigator.language : '',
    typeof navigator !== 'undefined' ? navigator.hardwareConcurrency || 0 : 0,
    typeof navigator !== 'undefined'
      ? (navigator as any).deviceMemory || 0
      : 0,
    typeof navigator !== 'undefined' ? navigator.maxTouchPoints || 0 : 0,
    Math.random(),
    Math.random(),
  ];
  return parts.join('|');
}

/** Derive N independent seeds from one entropy string */
export function deriveSeeds(entropy: string, count: number): number[] {
  return Array.from({ length: count }, (_, i) => hash32(entropy + '|' + i));
}

/** A small series of prints. Each article keeps its motif at every size. */
export function renderArt(canvas: HTMLCanvasElement, seed: number) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const dpr = Math.min(window.devicePixelRatio, 2);
  const w = canvas.width = Math.round(canvas.clientWidth * dpr);
  const h = canvas.height = Math.round(canvas.clientHeight * dpr);
  if (!w || !h) return;

  const rng = mulberry32(seed);
  const plum = '#351130';
  const pink = '#cf1659';
  const cream = '#ffeba5';
  const sunset = (top: number, bottom: number) => {
    const grad = ctx.createLinearGradient(0, top, 0, bottom);
    grad.addColorStop(0, '#ffce38');
    grad.addColorStop(.39, '#ff603c');
    grad.addColorStop(.69, '#ed1f63');
    grad.addColorStop(1, plum);
    return grad;
  };
  const disc = (x: number, y: number, radius: number, color: string | CanvasGradient) => {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  };
  ctx.fillStyle = sunset(0, h);
  ctx.fillRect(0, 0, w, h);
  const x = w * (.33 + rng() * .34);
  const radius = Math.min(h * .36, w * .29);
  switch (seed % 6) {
    case 0:
      disc(x, h * .49, radius, cream);
      for (let i = 0; i < 12; i++) {
        ctx.fillStyle = plum;
        ctx.fillRect(0, (.42 + i * .05) * h, w, h * (.005 + .004 * i));
      }
      break;
    case 1:
      ctx.fillStyle = plum;
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 6; i++) {
        disc(x + (i - 2.5) * w * .113, h / 2, radius, sunset(-i * h * .06, (1.36 - i * .08) * h));
      }
      break;
    case 2:
      disc(x, h * .42, radius, cream);
      for (let i = 0; i < 6; i++) {
        ctx.fillStyle = i % 2 ? plum : pink;
        ctx.beginPath();
        ctx.moveTo(0, h * (.38 + .1 * i));
        ctx.lineTo(w, h * (.12 + .17 * i));
        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.fill();
      }
      break;
    case 3:
      for (let i = 0; i < 7; i++) {
        const y = h * (.1 + i * .09);
        disc(x, y + w * .58, w * .58, sunset(y, y + .46 * h));
      }
      break;
    case 4:
      disc(x, h * .46, radius, cream);
      for (let i = 0; i < 8; i++) {
        const left = i * w / 8;
        const top = h * (.37 + .24 * Math.sin(i * .8));
        ctx.fillStyle = sunset(h, top);
        ctx.fillRect(left, top, w / 8 + 1, h - top);
      }
      break;
    case 5:
      disc(x, h / 2, radius, plum);
      disc(x + radius * .42, h / 2, radius * .82, sunset(h, 0));
      break;
  }
  const print = ctx.getImageData(0, 0, w, h);
  for (let i = 0; i < print.data.length; i += 4) {
    const grain = (rng() - .5) * 25;
    for (let channel = 0; channel < 3; channel++) print.data[i + channel] += grain;
  }
  ctx.putImageData(print, 0, 0);
}
