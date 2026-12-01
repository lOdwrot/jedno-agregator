import { Button } from "@/ui";
import { getCard, isBasic } from "../data/cards";
import type { SupportDef } from "../data/types";
import {
  attackBlock,
  benchEnergyTargets,
  canAttach,
  canBench,
  canUseAbility,
  evolveTargets,
  retreatBlock,
  type Action,
} from "../engine/actions";
import { fuelMax, placeRule, previewDamage, retreatCost } from "../engine/combat";
import {
  canPlaySupport,
  councilPicks,
  skipEvolvePairs,
  lockedBy,
  supportTargets,
  targetKind,
} from "../engine/support";
import { setupTurn } from "../engine/opening";
import { charDef, inPlay, nameOf, type CardInst, type Game, type InPlay } from "../engine/state";
import { tr } from "../i18n/lang";

export type Selection = { zone: "hand" | "field" | "opp"; uid: number };

interface Opt {
  label: string;
  action?: Action;
  note?: string;
}

const where = (g: Game, c: InPlay) =>
  g.players.me.active?.uid === c.uid ? tr("aktywna", "active") : tr("ławka", "bench");

function handOptions(g: Game, c: CardInst): Opt[] {
  const d = getCard(c.cardId);
  const me = g.players.me;
  if (g.phase === "opening")
    return [
      {
        label: "",
        note: tr(
          "Najpierw zatrzymaj rękę albo przetasuj talię (pasek na dole).",
          "First keep your hand or reshuffle your deck (bar at the bottom).",
        ),
      },
    ];
  if (g.phase === "setup" && (me.active || setupTurn(g) !== "me"))
    return [
      {
        label: "",
        note: tr("Czekaj, aż rywal wystawi postać.", "Wait for the rival to send out a character."),
      },
    ];
  if (g.phase === "setup") {
    return isBasic(d)
      ? [
          {
            label: tr("Wystaw do walki", "Send out to fight"),
            action: { type: "chooseActive", uid: c.uid },
          },
        ]
      : [
          {
            label: "",
            note: tr("Na start wybierz postać podstawową.", "To start, choose a basic character."),
          },
        ];
  }
  if (g.turn !== "me" || g.phase !== "main")
    return [{ label: "", note: tr("Poczekaj na swoją turę.", "Wait for your turn.") }];
  if (d.kind === "character") {
    if (!d.evolvesFrom)
      return canBench(g, "me", c)
        ? [
            {
              label: tr("Posadź na ławce", "Put on the bench"),
              action: { type: "playBasic", uid: c.uid },
            },
          ]
        : [
            {
              label: "",
              note: tr("Ławka jest pełna (3 miejsca).", "The bench is full (3 places)."),
            },
          ];
    const t = evolveTargets(g, "me", c);
    return t.length
      ? t.map((x) => ({
          label: tr(
            `Rozwiń: ${nameOf(x)} (${where(g, x)})`,
            `Evolve: ${nameOf(x)} (${where(g, x)})`,
          ),
          action: { type: "evolve", uid: c.uid, target: x.uid },
        }))
      : [
          {
            label: "",
            note: tr(
              `Potrzebujesz w grze: ${getCard(d.evolvesFrom).name}, wystawionego co najmniej turę wcześniej (od 2. tury każdego gracza).`,
              `You need ${getCard(d.evolvesFrom).name} in play, put down at least a turn earlier (from each player's 2nd turn).`,
            ),
          },
        ];
  }
  if (d.kind === "energy") {
    if (!canAttach(g, "me", c))
      return [
        {
          label: "",
          note: tr(
            "W tej turze dołączono już energię (1 na turę).",
            "Energy has already been attached this turn (1 per turn).",
          ),
        },
      ];
    return inPlay(me).map((x) => ({
      label: tr(
        `Dołącz do: ${nameOf(x)} (${where(g, x)})`,
        `Attach to: ${nameOf(x)} (${where(g, x)})`,
      ),
      action: { type: "attach", uid: c.uid, target: x.uid },
    }));
  }
  const s = d as SupportDef;
  if (!canPlaySupport(g, "me", c)) {
    const lock = lockedBy(g, s.kind);
    return [
      {
        label: "",
        note: lock
          ? tr(
              `${nameOf(lock)} blokuje ${s.kind === "item" ? "przedmioty" : "pomocników"}, dopóki jest aktywną postacią.`,
              `${nameOf(lock)} blocks ${s.kind === "item" ? "items" : "supporters"} while it is the active character.`,
            )
          : s.kind === "supporter" && g.flags.supporter
            ? tr("Pomocnika można zagrać raz na turę.", "You can play one supporter per turn.")
            : s.kind === "item" && placeRule(g, "noItems")
              ? tr(
                  `${getCard(g.place!.cardId).name}: nikt nie może teraz zagrywać przedmiotów.`,
                  `${getCard(g.place!.cardId).name}: nobody can play items now.`,
                )
              : s.effect.k === "council"
                ? tr(
                    "Potrzebujesz w ręce Łaski i papieża oraz wolnego miejsca na ławce.",
                    "You need a Grace and a pope in your hand and a free place on the bench.",
                  )
                : s.effect.k === "skipEvolve"
                  ? tr(
                      "Potrzebujesz w ręce drugiej ewolucji, a w grze jej postaci podstawowej wystawionej co najmniej turę wcześniej (od 2. tury każdego gracza).",
                      "You need a stage 2 evolution in your hand and its basic character in play, put down at least a turn earlier (from each player's 2nd turn).",
                    )
                  : tr(
                      "Ta karta teraz nic by nie zmieniła.",
                      "This card wouldn't change anything now.",
                    ),
      },
    ];
  }
  if (s.effect.k === "council")
    return councilPicks(g, "me").map((x) => ({
      label: tr(
        `Na ławkę: ${nameOf(x)} (odrzuć 1 ✨)`,
        `To the bench: ${nameOf(x)} (discard 1 ✨)`,
      ),
      action: { type: "support", uid: c.uid, target: x.uid },
    }));
  if (s.effect.k === "skipEvolve")
    return skipEvolvePairs(g, "me").map((x) => ({
      label: `${nameOf(x.target)} (${where(g, x.target)}) → ${nameOf(x.card)}`,
      action: { type: "support", uid: c.uid, target: x.target.uid, with: x.card.uid },
    }));
  const kind = targetKind(s);
  if (!kind)
    return [
      { label: tr("Zagraj kartę", "Play the card"), action: { type: "support", uid: c.uid } },
    ];
  return supportTargets(g, "me", s).map((x) => ({
    label: tr(`Wybierz: ${nameOf(x)}`, `Choose: ${nameOf(x)}`),
    action: { type: "support", uid: c.uid, target: x.uid },
  }));
}

function fieldOptions(g: Game, c: InPlay): Opt[] {
  const me = g.players.me;
  if (g.phase === "promote" && g.promote?.who === "me")
    return me.bench.some((b) => b.uid === c.uid)
      ? [{ label: tr("Wyślij do walki", "Send to fight"), action: { type: "promote", uid: c.uid } }]
      : [];
  if (g.turn !== "me" || g.phase !== "main") return [];
  const out: Opt[] = [];
  const energy = me.hand.find((x) => canAttach(g, "me", x));
  if (energy)
    out.push({
      label: tr("Dołącz Łaskę ✨", "Attach Grace ✨"),
      action: { type: "attach", uid: energy.uid, target: c.uid },
    });
  for (const h of me.hand)
    if (evolveTargets(g, "me", h).some((t) => t.uid === c.uid))
      out.push({
        label: tr(`Rozwiń w: ${nameOf(h)}`, `Evolve into: ${nameOf(h)}`),
        action: { type: "evolve", uid: h.uid, target: c.uid },
      });
  if (canUseAbility(g, "me", c))
    out.push({
      label: tr(`Użyj mocy: ${charDef(c).ability!.name}`, `Use power: ${charDef(c).ability!.name}`),
      action: { type: "ability", target: c.uid },
    });
  else if (charDef(c).ability && placeRule(g, "noAbilities"))
    out.push({
      label: "",
      note: tr(
        `${getCard(g.place!.cardId).name}: nikt nie może teraz używać mocy.`,
        `${getCard(g.place!.cardId).name}: nobody can use powers now.`,
      ),
    });
  if (me.active?.uid === c.uid) {
    charDef(c).attacks.forEach((a, index) => {
      const block = attackBlock(g, "me", a);
      if (block) return void out.push({ label: `${tr("Atak", "Attack")}: ${a.name}`, note: block });
      const targets = benchEnergyTargets(g, "me", a);
      if (targets.length)
        return void targets.forEach((t) =>
          out.push({
            label: tr(
              `Atak: ${a.name} (${previewDamage(g, "me", a)} obr.) — ✨ dla: ${nameOf(t)}`,
              `Attack: ${a.name} (${previewDamage(g, "me", a)} dmg) — ✨ for: ${nameOf(t)}`,
            ),
            action: { type: "attack", index, target: t.uid },
          }),
        );
      for (let fuel = 0; fuel <= fuelMax(g, "me", a); fuel++)
        out.push({
          label: fuel
            ? tr(
                `Atak: ${a.name} + odrzuć ${fuel} ✨ z ręki (${previewDamage(g, "me", a, fuel)} obr.)`,
                `Attack: ${a.name} + discard ${fuel} ✨ from hand (${previewDamage(g, "me", a, fuel)} dmg)`,
              )
            : tr(
                `Atak: ${a.name} (${previewDamage(g, "me", a)} obr.)`,
                `Attack: ${a.name} (${previewDamage(g, "me", a)} dmg)`,
              ),
          action: fuel ? { type: "attack", index, fuel } : { type: "attack", index },
        });
    });
  } else {
    const block = retreatBlock(g, "me");
    const cost = me.active ? retreatCost(g, "me", me.active) : 0;
    out.push(
      block
        ? { label: tr("Zamień z aktywną", "Switch with the active"), note: block }
        : {
            label: tr(
              `Zamień z aktywną (wycofanie: ${cost} ✨)`,
              `Switch with the active (retreat: ${cost} ✨)`,
            ),
            action: { type: "retreat", target: c.uid },
          },
    );
  }
  return out;
}

/** Buttons available for the selected card. */
export function CardActions({
  g,
  sel,
  onAction,
  allowed = () => true,
}: {
  g: Game;
  sel: Selection;
  onAction: (a: Action) => void;
  /** Moves the tutorial lets through right now (others are shown disabled). */
  allowed?: (a: Action) => boolean;
}) {
  let opts: Opt[] = [];
  if (sel.zone === "hand") {
    const c = g.players.me.hand.find((x) => x.uid === sel.uid);
    if (c) opts = handOptions(g, c);
  } else if (sel.zone === "field") {
    const c = inPlay(g.players.me).find((x) => x.uid === sel.uid);
    if (c) opts = fieldOptions(g, c);
  }
  if (!opts.length) return null;
  return (
    <div className="flex flex-col gap-2">
      {opts.map((o, i) =>
        o.action ? (
          <Button
            key={i}
            variant={o.action.type === "attack" ? "solid" : "navy"}
            fullWidth
            disabled={!allowed(o.action)}
            onClick={() => onAction(o.action!)}
          >
            {o.label}
          </Button>
        ) : (
          <p key={i} className="rounded-lg bg-surface-muted p-2 text-sm text-ink-muted">
            {o.label && <strong className="text-navy">{o.label}: </strong>}
            {o.note}
          </p>
        ),
      )}
    </div>
  );
}
