import { useRef, useState } from "react";
import { Badge, Button, Heading, Icon } from "@/ui";
import { track } from "@/lib/analytics";
import { PACKS, rollPack, type PackType } from "../collection/packs";
import {
  canOpenBooster,
  freshFlags,
  openBooster,
  type CardKey,
  type Profile,
} from "../collection/profile";
import { BoosterOpening } from "./BoosterOpening";
import { BoosterPack } from "./BoosterPack";
import { tr } from "../i18n/lang";

interface Opening {
  pack: PackType;
  cards: CardKey[];
  fresh: boolean[];
  key: number;
}

/** Booster editions to choose from; opening one plays the full-screen animation. */
export function BoosterShop({
  profile,
  update,
}: {
  profile: Profile;
  update: (fn: (p: Profile) => Profile) => void;
}) {
  const [opening, setOpening] = useState<Opening | null>(null);
  const seq = useRef(0);

  const open = (pack: PackType, p: Profile = profile) => {
    if (!canOpenBooster(p, pack.price)) return;
    const cards = rollPack(pack);
    const fresh = freshFlags(p, cards);
    update((x) => openBooster(x, cards, pack.price));
    track("booster_open", { pack: pack.id });
    setOpening({ pack, cards, fresh, key: ++seq.current });
  };

  const why = (pack: PackType) =>
    profile.packs <= 0
      ? tr(
          "Rozegraj pojedynek, żeby zdobyć kolejny booster.",
          "Play a duel to earn another booster.",
        )
      : profile.talents < pack.price
        ? tr(
            `Brakuje ${pack.price - profile.talents} talentów.`,
            `You need ${pack.price - profile.talents} more talents.`,
          )
        : null;

  return (
    <div className="flex flex-col gap-5">
      <div className="rounded-card bg-surface p-4 shadow-card">
        <Heading level={3} size="sm">
          {tr("Wybierz paczkę", "Choose a pack")}
        </Heading>
        <p className="mt-1 text-sm text-ink-muted">
          {tr(
            "Każda paczka ma 5 kart: 3 pospolite, 1 niepospolitą i 1 rzadką lub legendarną. Karty mogą trafić się w wersji złoconej ✦ (+10 ♥) albo witrażowej ❖ (+20 ♥, +10 obrażeń). Po każdym pojedynku możesz otworzyć jedną paczkę. Papieże wieków zawsze mają Kandydata na papieża — często złoconego albo witrażowego. Zakrystia i sanktuaria ma same przedmioty i miejsca. Witraże Katedry za 600 talentów gwarantują co najmniej 2 karty witrażowe ❖. Skarbiec Katedry za 1000 talentów gwarantuje kartę rzadką i legendarną oraz daje dużo większą szansę na złocenia i witraże. Rozeta Pelplińska za 6000 talentów ma wyłącznie karty witrażowe ❖ i zawsze co najmniej jedną legendarną.",
            "Every pack has 5 cards: 3 common, 1 uncommon and 1 rare or legendary. Cards can come in a gilded ✦ (+10 ♥) or stained-glass ❖ (+20 ♥, +10 damage) print. After every duel you can open one pack. Popes of the Ages always contain a Papal Candidate — often gilded or stained-glass. Sacristy and Shrines has only items and places. Cathedral Windows for 600 talents guarantee at least 2 stained-glass cards ❖. The Cathedral Treasury for 1000 talents guarantees a rare and a legendary card and gives a much bigger chance of gilded and stained-glass prints. The Pelplin Rose Window for 6000 talents has only stained-glass cards ❖ and always at least one legendary.",
          )}
        </p>
      </div>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {PACKS.map((pack) => {
          const reason = why(pack);
          return (
            <li
              key={pack.id}
              className="flex flex-col items-center gap-3 rounded-card bg-navy p-5 text-white shadow-lift"
            >
              <button
                type="button"
                onClick={() => open(pack)}
                disabled={!!reason}
                className="group rounded-card transition-transform duration-300 hover:-translate-y-2 hover:rotate-2 disabled:opacity-60 motion-reduce:transition-none"
                aria-hidden="true"
                tabIndex={-1}
              >
                <BoosterPack pack={pack} />
              </button>
              <p className="text-center text-sm text-white/85">{pack.subtitle}</p>
              <Badge tone="navy" className="bg-surface/15">
                {tr(`${pack.price} talentów`, `${pack.price} talents`)}
              </Badge>
              <Button
                size="sm"
                onClick={() => open(pack)}
                disabled={!!reason}
                leftIcon={<Icon name="sparkle" size={16} />}
                aria-label={tr(
                  `Otwórz paczkę ${pack.name} za ${pack.price} talentów`,
                  `Open the ${pack.name} pack for ${pack.price} talents`,
                )}
              >
                {tr("Otwórz", "Open")}
              </Button>
              {reason && <p className="text-center text-xs text-white/80">{reason}</p>}
            </li>
          );
        })}
      </ul>
      {opening && (
        <BoosterOpening
          key={opening.key}
          pack={opening.pack}
          cards={opening.cards}
          fresh={opening.fresh}
          onClose={() => setOpening(null)}
          onAgain={canOpenBooster(profile, opening.pack.price) ? () => open(opening.pack) : null}
        />
      )}
    </div>
  );
}
