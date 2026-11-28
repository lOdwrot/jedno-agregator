/**
 * Pictures of the premium sleeves (koszulki) of "Walka o duszę": TCG-sleeve style — the whole
 * back is one bold outlined picture in a black frame. Rendered by `sleeves.ts` to
 * `public/soul/sleeves/<id>.webp`. The basic sleeves are drawn by the game itself (CardBack / canvas).
 */
const INK = "#0d1018";
const W = 250;
const H = 350;

let seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

const stars = (n: number, color = "#fff", area = [14, 14, 236, 336]) => {
  let s = "";
  for (let i = 0; i < n; i++) {
    const x = area[0]! + rnd() * (area[2]! - area[0]!);
    const y = area[1]! + rnd() * (area[3]! - area[1]!);
    const r = rnd() < 0.12 ? 1.8 : 0.5 + rnd() * 0.9;
    s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(2)}" fill="${color}" opacity="${(0.5 + rnd() * 0.5).toFixed(2)}"/>`;
    if (r > 1.7)
      s += `<path d="M${x} ${y - 5}V${y + 5}M${x - 5} ${y}H${x + 5}" stroke="${color}" stroke-width="0.8" opacity="0.8"/>`;
  }
  return s;
};

let uid = 0;
/** One sleeve: black frame, art clipped to the inner window, optional foil sheen. */
export function sleeve(art: (id: string) => string, { frame = INK, foil = false } = {}): string {
  const id = `s${uid++}`;
  return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="${id}c"><rect x="11" y="11" width="228" height="328" rx="8"/></clipPath>
    <linearGradient id="${id}f" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0.25" stop-color="#fff" stop-opacity="0"/>
      <stop offset="0.42" stop-color="#ff9ee8" stop-opacity="0.28"/>
      <stop offset="0.5" stop-color="#9ef7ff" stop-opacity="0.38"/>
      <stop offset="0.58" stop-color="#fff59e" stop-opacity="0.28"/>
      <stop offset="0.75" stop-color="#fff" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect x="0" y="0" width="${W}" height="${H}" rx="16" fill="${frame}"/>
  <g clip-path="url(#${id}c)">${art(id)}
  ${foil ? `<rect x="0" y="0" width="${W}" height="${H}" fill="url(#${id}f)" style="mix-blend-mode:screen"/>` : ""}
  </g>
  <rect x="11" y="11" width="228" height="328" rx="8" fill="none" stroke="${INK}" stroke-width="3"/>
</svg>`;
}

const title = (t: string, y = 322, size = 25, fill = "#ffd54a") =>
  `<text x="125" y="${y}" text-anchor="middle" font-family="Bricolage Grotesque" font-weight="800" font-size="${size}" letter-spacing="1.5" fill="${fill}" stroke="${INK}" stroke-width="5" paint-order="stroke" stroke-linejoin="round">${t}</text>`;

const dove = (
  x: number,
  y: number,
  s = 1,
  fill = "#fff",
) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="${INK}" stroke-width="${3 / s}" stroke-linejoin="round" stroke-linecap="round">
  <path d="M14 -6 C10 -30 18 -54 34 -70 C38 -50 34 -26 24 -6Z" fill="#dfe7f2"/>
  <path d="M-34 14 L-62 2 L-58 12 L-66 18 L-56 22 L-62 30 L-30 24Z" fill="${fill}"/>
  <path d="M50 -4 L36 -9 C34 -20 22 -22 16 -12 C6 -4 -16 0 -36 10 C-30 22 -14 28 4 26 C22 24 34 14 37 2Z" fill="${fill}"/>
  <path d="M8 -2 C0 -26 -20 -50 -50 -66 L-42 -52 L-56 -50 L-42 -40 L-54 -34 L-38 -28 L-46 -20 L-28 -16 C-16 -10 -4 -4 8 -2Z" fill="${fill}"/>
  <path d="M50 -4 L37 -1 L36 -9Z" fill="#f5b942"/>
  <circle cx="27" cy="-10" r="2.6" fill="${INK}" stroke="none"/>
</g>`;

/** Aurora night sky like the reference sleeve. */
const aurora = (id: string, top: string, mid: string, bot: string, band = "#7b5cd6") => `
  <defs><linearGradient id="${id}a" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="0.55" stop-color="${mid}"/><stop offset="1" stop-color="${bot}"/></linearGradient>
  <linearGradient id="${id}b" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${band}" stop-opacity="0"/><stop offset="0.5" stop-color="${band}" stop-opacity="0.55"/><stop offset="1" stop-color="${band}" stop-opacity="0"/></linearGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#${id}a)"/>
  <path d="M0 210 C60 150 120 260 250 170 L250 230 C140 310 70 200 0 270Z" fill="url(#${id}b)"/>
  <path d="M0 90 C80 60 150 140 250 80 L250 110 C150 170 80 90 0 130Z" fill="url(#${id}b)" opacity="0.6"/>`;

const L = `stroke="${INK}" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"`;
const PAPAL = "#fffaf0";
const SHADE = "#f3dc94";

/** JP2 portrait bust: white zucchetto, blessing hand, the bent-crucifix ferula. */
const jp2Portrait = (id: string) => `
  ${aurora(id, "#081a46", "#1b5ea8", "#17a39a")}
  ${stars(70)}
  <defs><radialGradient id="${id}h"><stop offset="0" stop-color="#ffe680" stop-opacity="0.95"/><stop offset="0.6" stop-color="#ffd23f" stop-opacity="0.35"/><stop offset="1" stop-color="#ffd23f" stop-opacity="0"/></radialGradient></defs>
  <circle cx="132" cy="138" r="112" fill="url(#${id}h)"/>
  <g stroke="#ffe680" stroke-width="2" opacity="0.5">${Array.from({ length: 18 }, (_, i) => {
    const a = (i / 18) * Math.PI * 2;
    return `<path d="M${132 + Math.cos(a) * 80} ${138 + Math.sin(a) * 80}L${132 + Math.cos(a) * 160} ${138 + Math.sin(a) * 160}"/>`;
  }).join("")}</g>
  <!-- ferula -->
  <g>
    <path d="M206 350 L203 64" stroke="${INK}" stroke-width="11" stroke-linecap="round"/>
    <path d="M206 350 L203 64" stroke="#d9b13b" stroke-width="5.5" stroke-linecap="round"/>
    <path d="M182 86 L226 80" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>
    <path d="M182 86 L226 80" stroke="#d9b13b" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M204 76 C200 92 210 104 205 122 M190 86 C196 92 200 92 204 86 M220 82 C214 90 210 90 205 86" stroke="${INK}" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <circle cx="203" cy="72" r="5" fill="#d9b13b" stroke="${INK}" stroke-width="2.5"/>
  </g>
  <!-- body: white cassock + mozzetta -->
  <path d="M8 352 C14 280 56 238 108 226 L162 226 C212 238 246 280 252 352Z" fill="${PAPAL}" ${L}/>
  <path d="M34 300 C80 330 190 330 232 298" fill="none" ${L}/>
  <path d="M60 330 C70 300 76 280 82 262 M204 330 C196 300 190 282 184 264" fill="none" stroke="${SHADE}" stroke-width="6" stroke-linecap="round"/>
  <g fill="${SHADE}" stroke="${INK}" stroke-width="1.6">${[250, 268, 286, 304, 322, 340].map((y) => `<circle cx="135" cy="${y}" r="3"/>`).join("")}</g>
  <path d="M116 228 C120 250 128 262 135 266 C142 262 150 250 154 228" fill="none" stroke="#d9b13b" stroke-width="3"/>
  <path d="M135 258 V290 M124 268 H146" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>
  <path d="M135 258 V290 M124 268 H146" stroke="#ffd23f" stroke-width="4.5" stroke-linecap="round"/>
  <!-- neck -->
  <path d="M117 196 L117 228 Q135 238 153 228 L153 196Z" fill="#f2c9a5" ${L}/>
  <!-- head, gently tilted -->
  <g transform="rotate(-9 135 140)">
    <ellipse cx="86" cy="142" rx="9" ry="16" fill="#f2c9a5" ${L}/>
    <ellipse cx="184" cy="142" rx="9" ry="16" fill="#f2c9a5" ${L}/>
    <path d="M88 128 C86 76 184 76 182 128 C184 168 170 202 135 206 C100 202 86 168 88 128Z" fill="#f7d6b6" ${L}/>
    <path d="M90 112 C88 122 90 132 92 138 M180 112 C182 122 180 132 178 138" stroke="#c9ccd4" stroke-width="7" stroke-linecap="round"/>
    <path d="M92 106 C98 70 172 70 178 106 C158 96 112 96 92 106Z" fill="#ffffff" ${L}/>
    <circle cx="135" cy="76" r="3.5" fill="#fff" stroke="${INK}" stroke-width="2.4"/>
    <path d="M110 108 Q135 104 160 108" stroke="#e0b493" stroke-width="2" fill="none"/>
    <path d="M103 124 Q115 115 128 122 M142 122 Q155 115 167 124" stroke="#9aa0ab" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M106 137 Q116 129 126 137 M144 137 Q154 129 164 137" stroke="${INK}" stroke-width="3.4" fill="none" stroke-linecap="round"/>
    <path d="M135 130 C131 150 126 160 133 164 C137 166 142 164 145 160" stroke="${INK}" stroke-width="2.8" fill="none" stroke-linecap="round"/>
    <path d="M114 176 Q135 192 156 176" stroke="${INK}" stroke-width="3.4" fill="#fff" stroke-linecap="round"/>
    <path d="M104 160 Q102 174 112 182 M166 160 Q168 174 158 182" stroke="#d29c7c" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    <circle cx="111" cy="158" r="7" fill="#f2a28c" opacity="0.5"/><circle cx="159" cy="158" r="7" fill="#f2a28c" opacity="0.5"/>
  </g>
  <!-- blessing hand -->
  <path d="M30 262 C34 240 38 224 44 210" fill="none" stroke="${INK}" stroke-width="20" stroke-linecap="round"/>
  <path d="M30 262 C34 240 38 224 44 210" fill="none" stroke="${PAPAL}" stroke-width="13" stroke-linecap="round"/>
  <path d="M28 214 L26 168 Q26 160 32 160 Q38 160 38 168 L38 158 Q38 150 44 150 Q50 150 50 158 L50 160 Q50 152 56 152 Q62 152 62 160 L62 176 Q62 168 68 170 Q73 172 71 182 L64 206 Q60 222 46 222 L36 222 Q28 220 28 214Z" fill="#f7d6b6" ${L}/>
  <!-- coat of arms: cross + M -->
  <g transform="translate(22 22)">
    <path d="M0 0 H44 V30 Q44 48 22 56 Q0 48 0 30Z" fill="#2453b3" stroke="${INK}" stroke-width="3"/>
    <path d="M18 6 V44 M8 16 H36" stroke="#ffd23f" stroke-width="5"/>
    <text x="29" y="44" font-family="Bricolage Grotesque" font-weight="800" font-size="16" fill="#ffd23f">M</text>
  </g>
  ${title("TOTUS TUUS", 328, 24)}`;

/** JP2 the mountaineer: kayak on a Tatra lake, Giewont with its cross behind. */
const jp2Mountains = (id: string) => `
  <defs><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1b6e"/><stop offset="0.45" stop-color="#e86a5a"/><stop offset="0.7" stop-color="#ffcf5c"/></linearGradient>
  <linearGradient id="${id}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2fa6b8"/><stop offset="1" stop-color="#0c3b66"/></linearGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#${id}s)"/>
  ${stars(40, "#fff", [14, 14, 236, 120])}
  <circle cx="160" cy="190" r="34" fill="#fff3b0" opacity="0.9"/>
  <path d="M0 230 L40 170 L70 200 L110 130 L140 175 L170 118 L205 170 L250 140 L250 250 L0 250Z" fill="#6a4fb3" ${L}/>
  <path d="M0 240 L30 210 L60 225 L95 168 L125 150 L150 165 L160 150 L185 190 L215 200 L250 185 L250 260 L0 260Z" fill="#3a2f7a" ${L}/>
  <path d="M155 152 V128 M147 136 H163" stroke="${INK}" stroke-width="6.5" stroke-linecap="round"/>
  <path d="M155 152 V128 M147 136 H163" stroke="#ffd23f" stroke-width="3" stroke-linecap="round"/>
  <path d="M95 168 L104 180 L112 172 M170 118 L178 132 L186 126" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
  <rect x="0" y="250" width="${W}" height="100" fill="url(#${id}w)"/>
  <path d="M0 250 H250" ${L}/>
  <g stroke="#bff3ff" stroke-width="2.5" stroke-linecap="round" opacity="0.7"><path d="M20 268 H60 M150 262 H210 M40 300 H90 M170 296 H230"/></g>
  <!-- kayak + paddler -->
  <g transform="translate(118 270)">
    <path d="M-80 4 Q0 26 80 4 Q0 -8 -80 4Z" fill="#ffd23f" ${L}/>
    <path d="M-60 -60 L64 34" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
    <path d="M-60 -60 L64 34" stroke="#d9b13b" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M-70 -70 l14 -6 l10 14 l-12 8Z M54 28 l14 4 l-4 16 l-14 -6Z" fill="#ffd23f" ${L}/>
    <path d="M-16 4 C-18 -18 -16 -36 0 -40 C16 -36 18 -18 16 4Z" fill="${PAPAL}" ${L}/>
    <circle cx="0" cy="-54" r="15" fill="#f7d6b6" ${L}/>
    <path d="M-14 -58 Q0 -76 14 -58 Q0 -64 -14 -58Z" fill="#7fd0ff" ${L}/>
    <path d="M-6 -52 Q-3 -55 0 -52 M4 -52 Q7 -55 10 -52 M-5 -45 Q2 -40 8 -45" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M-12 -30 L-26 -26 L-40 -40 M12 -30 L30 -12 L44 4" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>
    <path d="M-12 -30 L-26 -26 L-40 -40 M12 -30 L30 -12 L44 4" fill="none" stroke="${PAPAL}" stroke-width="4.5" stroke-linecap="round"/>
  </g>
  ${title("WUJEK KAROL", 326, 23)}`;

/** JP2 with the raised ferula: "Be not afraid!" — a burst of golden light. */
const jp2Afraid = (id: string) => `
  <defs><radialGradient id="${id}r" cx="0.5" cy="0.38"><stop offset="0" stop-color="#fff7c2"/><stop offset="0.35" stop-color="#ffcf3f"/><stop offset="1" stop-color="#c2410c"/></radialGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#${id}r)"/>
  <g fill="#fff3a8" opacity="0.55">${Array.from({ length: 16 }, (_, i) => {
    const a = (i / 16) * Math.PI * 2;
    const b = a + 0.12;
    return `<path d="M125 132 L${125 + Math.cos(a) * 300} ${132 + Math.sin(a) * 300} L${125 + Math.cos(b) * 300} ${132 + Math.sin(b) * 300}Z"/>`;
  }).join("")}</g>
  ${stars(26, "#fff")}
  <!-- crowd -->
  <g fill="#7c2d12" stroke="${INK}" stroke-width="2">${Array.from({ length: 14 }, (_, i) => `<circle cx="${8 + i * 18}" cy="${300 + (i % 2) * 6}" r="11"/>`).join("")}</g>
  <rect x="0" y="306" width="${W}" height="50" fill="#7c2d12"/>
  <g stroke="${INK}" stroke-width="2.5" stroke-linecap="round">${[20, 70, 160, 222].map((x) => `<path d="M${x} 300 L${x - 6} 276 M${x - 6} 276 l-3 -4"/>`).join("")}</g>
  <!-- figure -->
  <path d="M84 300 C86 240 98 196 112 176 L138 176 C152 196 164 240 166 300Z" fill="${PAPAL}" ${L}/>
  <path d="M96 216 C110 232 140 232 154 216" fill="none" ${L}/>
  <path d="M112 182 L92 136 L84 96" fill="none" stroke="${INK}" stroke-width="15" stroke-linecap="round"/>
  <path d="M112 182 L92 136 L84 96" fill="none" stroke="${PAPAL}" stroke-width="9" stroke-linecap="round"/>
  <path d="M138 182 L160 140 L170 104" fill="none" stroke="${INK}" stroke-width="15" stroke-linecap="round"/>
  <path d="M138 182 L160 140 L170 104" fill="none" stroke="${PAPAL}" stroke-width="9" stroke-linecap="round"/>
  <circle cx="84" cy="92" r="8" fill="#f7d6b6" ${L}/>
  <circle cx="170" cy="100" r="8" fill="#f7d6b6" ${L}/>
  <path d="M77 40 L82 260" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>
  <path d="M77 40 L82 260" stroke="#d9b13b" stroke-width="5" stroke-linecap="round"/>
  <path d="M62 58 L94 55" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>
  <path d="M62 58 L94 55" stroke="#d9b13b" stroke-width="4" stroke-linecap="round"/>
  <path d="M78 50 C74 64 82 74 78 88" stroke="${INK}" stroke-width="3" fill="none"/>
  <circle cx="125" cy="150" r="24" fill="#f7d6b6" ${L}/>
  <path d="M104 142 C108 120 142 120 146 142 C136 136 114 136 104 142Z" fill="#fff" ${L}/>
  <path d="M114 154 Q125 166 136 154" stroke="${INK}" stroke-width="3" fill="#fff"/>
  <path d="M114 146 q4 -3 8 0 M128 146 q4 -3 8 0" stroke="${INK}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  ${title("NIE LĘKAJCIE SIĘ!", 330, 19, "#fff7c2")}`;

/** St Michael: wings filling the sleeve, flaming sword, shield. */
const michael = (id: string) => `
  ${aurora(id, "#3b0a0a", "#b4231b", "#f59e0b", "#ffd23f")}
  ${stars(40, "#ffe9b0")}
  <g fill="#fff3c4" ${L}>
    <path d="M118 150 C60 120 20 60 18 20 C40 50 60 60 78 62 C50 40 40 20 42 10 C70 40 96 70 120 120Z"/>
    <path d="M132 150 C190 120 230 60 232 20 C210 50 190 60 172 62 C200 40 210 20 208 10 C180 40 154 70 130 120Z"/>
    <path d="M30 70 C60 100 90 120 116 140 M220 70 C190 100 160 120 134 140" fill="none"/>
  </g>
  <!-- sword -->
  <path d="M170 210 L214 40" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>
  <path d="M170 210 L214 40" stroke="#e5f4ff" stroke-width="6" stroke-linecap="round"/>
  <path d="M214 40 C230 60 222 90 206 70 C220 100 200 110 196 90" fill="#ffb02e" stroke="${INK}" stroke-width="2.5" opacity="0.95"/>
  <path d="M158 196 L190 206" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>
  <path d="M158 196 L190 206" stroke="#ffd23f" stroke-width="5" stroke-linecap="round"/>
  <!-- body / armor -->
  <path d="M86 352 C88 260 100 200 116 168 L136 168 C152 200 164 260 166 352Z" fill="#ffd23f" ${L}/>
  <path d="M104 220 H148 M100 250 H152" stroke="${INK}" stroke-width="2.8"/>
  <path d="M132 176 L176 204" stroke="${INK}" stroke-width="15" stroke-linecap="round"/>
  <path d="M132 176 L176 204" stroke="#ffd23f" stroke-width="9" stroke-linecap="round"/>
  <circle cx="126" cy="140" r="22" fill="#f7d6b6" ${L}/>
  <path d="M104 136 C104 110 150 110 148 138 C142 124 112 124 104 136Z" fill="#ffd23f" ${L}/>
  <circle cx="126" cy="140" r="34" fill="none" stroke="#fff7c2" stroke-width="3" opacity="0.8"/>
  <path d="M118 144 l6 0 M130 144 l6 0 M120 152 Q126 156 132 152" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
  <!-- shield -->
  <path d="M46 214 H104 V250 Q104 280 75 292 Q46 280 46 250Z" fill="#1d4ed8" ${L}/>
  <text x="75" y="248" text-anchor="middle" font-family="Bricolage Grotesque" font-weight="800" font-size="10" fill="#ffd23f">QUIS UT</text>
  <text x="75" y="262" text-anchor="middle" font-family="Bricolage Grotesque" font-weight="800" font-size="10" fill="#ffd23f">DEUS?</text>
  ${title("ŚW. MICHAŁ", 328, 24)}`;

/** The Holy Spirit: a huge dove diving in tongues of fire. */
const spirit = (id: string) => `
  <defs><radialGradient id="${id}r" cx="0.5" cy="0.4"><stop offset="0" stop-color="#fff4b8"/><stop offset="0.45" stop-color="#ff8a1f"/><stop offset="1" stop-color="#7f1010"/></radialGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#${id}r)"/>
  ${stars(50, "#fff3c4")}
  <g fill="#ffd23f" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round">${(
    [
      [40, 300],
      [80, 320],
      [125, 300],
      [170, 320],
      [210, 300],
      [30, 230],
      [220, 230],
    ] as [number, number][]
  )
    .map(
      ([x, y]) =>
        `<path d="M${x} ${y} C${x - 14} ${y - 16} ${x - 6} ${y - 32} ${x} ${y - 44} C${x + 4} ${y - 30} ${x + 16} ${y - 22} ${x + 10} ${y - 4} C${x + 8} ${y} ${x + 4} ${y + 2} ${x} ${y}Z"/>`,
    )
    .join("")}</g>
  ${dove(140, 180, 1.7, "#fffaf0")}
  ${title("PIĘĆDZIESIĄTNICA", 330, 18, "#fff7c2")}`;

/** Stella Maris: Our Lady over the Baltic, crown of 12 stars. */
const stella = (id: string) => `
  ${aurora(id, "#050f2e", "#14366e", "#0f766e", "#38bdf8")}
  ${stars(80)}
  <g fill="#ffd23f" stroke="${INK}" stroke-width="1.8">${Array.from({ length: 12 }, (_, i) => {
    const a = Math.PI * (1.05 + (i / 11) * 0.9);
    const x = 125 + Math.cos(a) * 62;
    const y = 112 + Math.sin(a) * 62;
    const p = Array.from({ length: 10 }, (_, k) => {
      const r = k % 2 ? 3.2 : 8;
      const t = (k / 10) * Math.PI * 2 - Math.PI / 2;
      return `${(x + Math.cos(t) * r).toFixed(1)},${(y + Math.sin(t) * r).toFixed(1)}`;
    }).join(" ");
    return `<polygon points="${p}"/>`;
  }).join("")}</g>
  <path d="M70 300 C74 220 92 150 125 112 C158 150 176 220 180 300Z" fill="#7dd3fc" ${L}/>
  <path d="M96 300 C98 230 108 180 125 150 C142 180 152 230 154 300Z" fill="#fffaf0" ${L}/>
  <circle cx="125" cy="128" r="19" fill="#f7d6b6" ${L}/>
  <path d="M106 132 C104 104 146 104 144 132 C140 118 110 118 106 132Z" fill="#7dd3fc" ${L}/>
  <path d="M117 130 q4 3 7 0 M127 130 q4 3 7 0 M119 139 Q125 143 131 139" stroke="${INK}" stroke-width="2.2" fill="none" stroke-linecap="round"/>
  <path d="M110 200 Q125 186 140 200 L125 222Z" fill="#f7d6b6" ${L}/>
  <g ${L} fill="#38bdf8">
    <path d="M0 290 C30 270 50 300 80 282 C110 266 130 300 160 282 C190 266 214 298 250 278 L250 352 L0 352Z"/>
    <path d="M0 316 C40 300 60 330 100 314 C140 298 170 334 210 314 C230 304 240 310 250 306 L250 352 L0 352Z" fill="#0e7490"/>
  </g>
  ${title("STELLA MARIS", 336, 22)}`;

/** Oliwa: the two slender towers of the cathedral under the stars, organ pipes below. */
const oliwa = (id: string) => `
  ${aurora(id, "#0b0b2e", "#3b2a8a", "#0f766e", "#a78bfa")}
  ${stars(90)}
  <circle cx="196" cy="62" r="20" fill="#fff6cf" ${L}/>
  <circle cx="204" cy="56" r="17" fill="#3b2a8a" stroke="none"/>
  <g fill="#e9e3d0" ${L}>
    <path d="M80 250 V120 L92 46 L104 120 V250Z"/>
    <path d="M146 250 V120 L158 46 L170 120 V250Z"/>
    <path d="M60 260 V170 L125 130 L190 170 V260Z"/>
  </g>
  <g fill="#ffd23f" stroke="${INK}" stroke-width="2"><rect x="88" y="132" width="8" height="18" rx="4"/><rect x="154" y="132" width="8" height="18" rx="4"/><circle cx="125" cy="190" r="16"/></g>
  <path d="M125 176 V204 M111 190 H139" stroke="${INK}" stroke-width="2.4"/>
  <g ${L}>${Array.from({ length: 13 }, (_, i) => {
    const x = 14 + i * 17.5;
    const h = 40 + Math.abs(6 - i) * 7;
    return `<rect x="${x}" y="${300 - h}" width="13" height="${h + 60}" rx="6" fill="${i % 2 ? "#d9b13b" : "#ffd23f"}"/>`;
  }).join("")}</g>
  ${title("OLIWA", 330, 26)}`;

/** Stained glass: a rose window with lead lines. */
const rose = (_id: string) => {
  const cols = ["#e11d48", "#2563eb", "#f59e0b", "#10b981", "#7c3aed", "#0ea5e9"];
  let s = `<rect width="${W}" height="${H}" fill="#1e1b4b"/>${stars(30, "#c7d2fe")}`;
  const cx = 125,
    cy = 165;
  for (let ring = 4; ring >= 1; ring--) {
    const n = ring * 6;
    const r1 = ring * 26,
      r0 = (ring - 1) * 26;
    for (let i = 0; i < n; i++) {
      const a0 = (i / n) * Math.PI * 2,
        a1 = ((i + 1) / n) * Math.PI * 2;
      const P = (r: number, a: number) =>
        `${(cx + Math.cos(a) * r).toFixed(1)} ${(cy + Math.sin(a) * r).toFixed(1)}`;
      s += `<path d="M${P(r0, a0)} L${P(r1, a0)} A${r1} ${r1} 0 0 1 ${P(r1, a1)} L${P(r0, a1)} A${r0} ${r0} 0 0 0 ${P(r0, a0)}Z" fill="${cols[(i + ring) % cols.length]!}" stroke="${INK}" stroke-width="3"/>`;
    }
  }
  s += `<circle cx="${cx}" cy="${cy}" r="104" fill="none" stroke="#d9b13b" stroke-width="7"/><circle cx="${cx}" cy="${cy}" r="104" fill="none" stroke="${INK}" stroke-width="2"/>`;
  s += `<g fill="#fff" opacity="0.35">${Array.from({ length: 8 }, (_, i) => `<circle cx="${30 + i * 28}" cy="${40 + (i % 3) * 12}" r="2"/>`).join("")}</g>`;
  s += dove(122, 176, 0.42);
  return s + title("WITRAŻ", 322, 26);
};

/** Every premium sleeve, by id (see `src/features/games/soul/sleeves/catalog.ts`). */
export const SLEEVE_ART: Record<string, () => string> = {
  "totus-tuus": () => sleeve(jp2Portrait, { foil: true }),
  "wujek-karol": () => sleeve(jp2Mountains, { foil: true }),
  "nie-lekajcie-sie": () => sleeve(jp2Afraid, { foil: true }),
  michal: () => sleeve(michael, { foil: true }),
  piecdziesiatnica: () => sleeve(spirit, { foil: true }),
  "stella-maris": () => sleeve(stella, { foil: true }),
  oliwa: () => sleeve(oliwa, { foil: true }),
  witraz: () => sleeve(rose, { foil: true }),
};
