/** The Way of St. James (Camino de Santiago) set. */
import {
  at,
  circle,
  cross,
  ell,
  fx,
  glow,
  halo,
  line,
  path,
  person,
  rays,
  rect,
  shade,
  SKIN,
  sparkle,
  sparkles,
  stroke,
} from "./kit";
import { backpack, staff } from "./props";
import { light, type Scene } from "./scene";

/** The scallop shell of the pilgrims (centre of the hinge at 0,0, opening upwards). */
export const shell = (x: number, y: number, s = 1, c = "#f6e2b4", rot = 0) => {
  let ribs = "";
  for (let i = -3; i <= 3; i++) {
    const a = (i / 3.4) * 1.1 - Math.PI / 2;
    ribs += line(0, 4, Math.cos(a) * 40, 4 + Math.sin(a) * 40, shade(c, -0.35), 2.5);
  }
  return at(
    x,
    y,
    s,
    path(`M-8 6 L-16 14 L16 14 L8 6 Z`, shade(c, -0.15), stroke(shade(c, -0.55), 2.5)) +
      path(
        `M0 6 L-36 -14 Q-46 -36 -28 -44 Q-14 -54 0 -48 Q14 -54 28 -44 Q46 -36 36 -14 Z`,
        c,
        stroke(shade(c, -0.55), 3),
      ) +
      ribs,
    rot,
  );
};

/** A yellow Camino arrow painted on a stone marker. */
const marker = (x: number, y: number, s = 1) =>
  at(
    x,
    y,
    s,
    path(`M-30 0 L-26 -96 Q0 -110 26 -96 L30 0 Z`, "#cfc7b6", stroke("#6a6252", 3)) +
      rect(-20, -84, 40, 36, "#2f5fa8", 4, stroke("#1a3a6a", 2)) +
      shell(0, -60, 0.4, "#f6d36a") +
      path(`M-16 -26 h22 v-8 l14 14 l-14 14 v-8 h-22 Z`, "#f6d02a", stroke("#a0841a", 2)),
  );

/** A broad-brimmed pilgrim hat with a shell on the turned-up brim. */
const pilgrimHat = (c = "#6a4a2a") =>
  ell(0, -176, 62, 14, c, stroke(shade(c, -0.5), 3)) +
  path(`M-32 -178 Q-30 -214 0 -216 Q30 -214 32 -178 Z`, c, stroke(shade(c, -0.5), 3)) +
  shell(0, -184, 0.32, "#f6e2b4");

/** A gourd hanging from the pilgrim staff. */
const gourd = (x: number, y: number) =>
  circle(x, y, 9, "#d9a050", stroke("#7a5020", 2)) +
  circle(x, y + 16, 13, "#d9a050", stroke("#7a5020", 2));

/** Twin baroque towers of the Obradoiro façade. */
const cathedral = (x: number, y: number, s = 1, wall = "#d9c9a4") => {
  const dk = shade(wall, -0.55);
  const tower = (tx: number) =>
    rect(tx - 34, -300, 68, 300, wall, 0, stroke(dk, 3)) +
    rect(tx - 26, -360, 52, 60, wall, 0, stroke(dk, 3)) +
    rect(tx - 18, -400, 36, 40, wall, 0, stroke(dk, 3)) +
    path(`M${tx - 20} -400 Q${tx} -450 ${tx + 20} -400 Z`, wall, stroke(dk, 3)) +
    cross(tx, -462, 0.32, "#e8c15a") +
    path(`M${tx - 12} -330 v-16 q12 -14 24 0 v16 Z`, "#3a3a4a") +
    path(`M${tx - 14} -220 v-30 q14 -18 28 0 v30 Z`, "#7fb4e6", stroke(dk, 2)) +
    path(`M${tx - 14} -120 v-30 q14 -18 28 0 v30 Z`, "#7fb4e6", stroke(dk, 2));
  let b = rect(-80, -260, 160, 260, wall, 0, stroke(dk, 3));
  b += path(`M-80 -260 L0 -320 L80 -260 Z`, wall, stroke(dk, 3));
  b += path(`M-30 0 V-110 Q0 -150 30 -110 V0 Z`, "#5a3a22", stroke(dk, 3));
  b += path(`M-46 -170 v-50 q46 -46 92 0 v50 Z`, "#7fb4e6", stroke(dk, 2.5));
  b += line(0, -170, 0, -238, dk, 2) + line(-46, -196, 46, -196, dk, 2);
  b += tower(-118) + tower(118);
  b += path(`M-160 0 L-150 -20 H150 L160 0 Z`, shade(wall, -0.15), stroke(dk, 3));
  return at(x, y, s, b);
};

const bunk = (x: number, y: number, s = 1) =>
  at(
    x,
    y,
    s,
    line(-80, 0, -80, -200, "#7a5a3a", 8) +
      line(80, 0, 80, -200, "#7a5a3a", 8) +
      rect(-80, -60, 160, 20, "#8a6a4a", 3, stroke("#4a3a2a", 3)) +
      rect(-80, -160, 160, 20, "#8a6a4a", 3, stroke("#4a3a2a", 3)) +
      rect(-76, -80, 152, 22, "#2f7fc4", 10, stroke("#1a4a7a", 2.5)) +
      rect(-76, -180, 152, 22, "#e2533b", 10, stroke("#7a1a10", 2.5)) +
      ell(-54, -86, 20, 10, "#f4f1ea", stroke("#999", 2)) +
      ell(-54, -186, 20, 10, "#f4f1ea", stroke("#999", 2)),
  );

const sleeper = (x: number, y: number, skin: string, hair: string) =>
  circle(x, y, 13, skin, stroke(shade(skin, -0.5), 2)) +
  path(`M${x - 13} ${y - 2} Q${x} ${y - 20} ${x + 13} ${y - 2} Z`, hair) +
  path(`M${x - 6} ${y + 3} q3 2 6 0 M${x + 2} ${y + 3} q3 2 6 0`, "none", stroke("#3a2a22", 2));

const zzz = (x: number, y: number, s = 1) =>
  fx(
    at(
      x,
      y,
      s,
      `<text font-family="Georgia" font-weight="bold" fill="#2a2140" opacity="0.75"><tspan font-size="22">z</tspan><tspan font-size="30" dx="2" dy="-14">z</tspan><tspan font-size="38" dx="2" dy="-18">Z</tspan></text>`,
    ),
  );

export const CAMINO_SCENES: Record<string, Scene> = {
  peregrino: light("sluzba", function peregrino() {
    return (
      marker(470, 382, 1) +
      path(`M0 420 Q300 360 600 410`, "none", stroke("#d9b98a", 30) + ' opacity="0.7"') +
      at(
        250,
        386,
        1.05,
        person({
          dress: "casual",
          robe: "#e2533b",
          pants: "#5a5a4a",
          hairStyle: "curly",
          hair: "#3a2a1a",
          skin: SKIN[2],
          face: "joy",
          hat: pilgrimHat("#8a6a3a"),
          back: backpack("#2f7fc4") + shell(0, -86, 0.42, "#fbf3dc"),
          pose: "wave",
          hands: { l: [-56, -40] },
          held: staff(-56, -10, 160) + gourd(-46, -150),
        }),
      ) +
      sparkle(130, 120, 10) +
      sparkle(520, 160, 8)
    );
  }),
  jakub: light("slowo", function jakub() {
    return (
      rays(300, 120, "#fff6c8", 18, 480, 0.22, "jakub") +
      glow(300, 140, 150, "#fff3c0", 0.8) +
      shell(110, 330, 0.9, "#f6e2b4", -14) +
      shell(490, 330, 0.9, "#f6e2b4", 14) +
      at(
        300,
        392,
        1.12,
        halo(0, -152, 46) +
          person({
            dress: "monk",
            robe: "#2f5fa8",
            hairStyle: "long",
            hair: "#4a2a14",
            beard: "#4a2a14",
            skin: SKIN[1],
            face: "calm",
            hat: pilgrimHat("#6a4a2a"),
            pose: "hold",
            hands: { l: [-60, -40], r: [44, -62] },
            held: staff(-60, -10, 230) + gourd(-48, -190) + shell(40, -50, 0.5, "#fbf3dc"),
            belt: "#c9a24a",
          }),
      ) +
      sparkles("jakub", 10, undefined, [60, 40, 480, 200])
    );
  }),
  camino: light(
    "sluzba",
    function camino() {
      let arrows = "";
      for (const [x, y, s] of [
        [300, 330, 1],
        [380, 268, 0.62],
        [420, 232, 0.4],
      ] as const)
        arrows += at(
          x,
          y,
          s,
          path(`M-40 -8 h50 v-16 l30 24 l-30 24 v-16 h-50 Z`, "#f6d02a", stroke("#a0841a", 3)),
          -26,
        );
      return (
        path(`M120 450 Q300 330 440 220 Q480 190 520 182`, "none", stroke("#d9b98a", 70)) +
        path(
          `M120 450 Q300 330 440 220 Q480 190 520 182`,
          "none",
          stroke("#c8a676", 2) + ' stroke-dasharray="10 14"',
        ) +
        arrows +
        marker(130, 360, 0.8) +
        cathedral(530, 186, 0.3) +
        at(
          250,
          420,
          0.5,
          person({
            dress: "casual",
            robe: "#6cbf4a",
            face: "joy",
            hat: pilgrimHat(),
            back: backpack("#e2533b"),
            held: staff(-44, -10, 150),
          }),
        ) +
        at(
          330,
          360,
          0.36,
          person({
            dress: "casual",
            robe: "#a04ad0",
            hairStyle: "pony",
            hair: "#c58a3a",
            face: "smile",
            hat: pilgrimHat("#8a6a3a"),
            back: backpack("#2f7fc4"),
          }),
        ) +
        sparkle(530, 70, 12)
      );
    },
    { hills: true },
  ),
  compostela: light("modlitwa", function compostela() {
    return (
      rays(300, 60, "#fff6c8", 16, 480, 0.2, "compostela") +
      glow(300, 160, 200, "#fff3c0", 0.6) +
      rect(0, 392, 600, 58, "#bfb6a2", 0, stroke("#7a7262", 2)) +
      cathedral(300, 398, 0.78) +
      shell(300, 180, 0.6, "#f6d36a") +
      sparkles("compostela", 12, undefined, [40, 20, 520, 180])
    );
  }),
  botafumeiro: light("slowo", function botafumeiro() {
    const censer = at(
      0,
      0,
      1,
      line(0, -330, 0, -70, "#7a5a3a", 5) +
        path(`M-40 -70 Q0 -110 40 -70 Z`, "#d9dde4", stroke("#6a6e78", 3)) +
        path(`M-46 -70 h92 Q42 0 0 6 Q-42 0 -46 -70 Z`, "#d9dde4", stroke("#6a6e78", 3)) +
        path(`M-30 -46 h60 M-24 -24 h48`, "none", stroke("#9aa0aa", 3)) +
        circle(-14, -36, 4, "#ff7a2a") +
        circle(12, -32, 4, "#ff7a2a"),
      0,
    );
    let smoke = "";
    for (let i = 0; i < 7; i++)
      smoke += path(
        `M${200 - i * 22} ${290 - i * 6} q-40 -30 -10 -70 q30 -40 -10 -80`,
        "none",
        stroke("#ffffff", 14 - i) + ` opacity="${0.5 - i * 0.05}"`,
      );
    const arch =
      path(`M40 450 V140 Q300 -40 560 140 V450`, "none", stroke("#c9b48a", 26)) +
      path(`M40 450 V140 Q300 -40 560 140 V450`, "none", stroke("#8a7650", 3));
    return (
      arch +
      glow(300, 80, 120, "#fff3c0", 0.6) +
      smoke +
      at(300, 40, 1, `<g transform="rotate(22)">${at(0, 330, 1.15, censer)}</g>`) +
      fx(
        path(
          `M160 300 q-60 -40 -40 -110`,
          "none",
          stroke("#fff8d8", 3) + ' opacity="0.5" stroke-dasharray="4 10"',
        ),
      ) +
      sparkles("botafumeiro", 10, undefined, [60, 60, 480, 260])
    );
  }),
  albergue: light("modlitwa", function albergue() {
    return (
      rect(0, 330, 600, 120, "#b48a5a", 0, stroke("#6a4a2a", 2)) +
      rect(40, 60, 520, 270, "#efe2c8", 0, stroke("#a08a6a", 2)) +
      path(`M250 100 h100 v90 h-100 Z`, "#2a3a6a", stroke("#6a5a3a", 4)) +
      line(300, 100, 300, 190, "#6a5a3a", 3) +
      fx(circle(330, 125, 12, "#fff3b0")) +
      shell(150, 110, 0.5, "#f6d36a") +
      bunk(150, 400, 1) +
      sleeper(100, 314, SKIN[0], "#c58a3a") +
      sleeper(100, 214, SKIN[3], "#1a1a1a") +
      bunk(450, 400, 1) +
      sleeper(400, 314, SKIN[1], "#7a3a1a") +
      sleeper(400, 214, SKIN[4], "#3a2a1a") +
      at(300, 412, 0.6, backpack("#2f7fc4") + shell(0, -86, 0.4, "#fbf3dc")) +
      zzz(200, 190, 1) +
      zzz(500, 170, 0.9) +
      zzz(220, 300, 0.8)
    );
  }),
};
