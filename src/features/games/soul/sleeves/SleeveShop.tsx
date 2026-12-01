import { useState } from "react";
import { Badge, Button, Dialog, Heading } from "@/ui";
import type { Profile } from "../collection/profile";
import { SLEEVE_CATEGORIES, SLEEVES, type Sleeve } from "./catalog";
import { activeSleeve, buySleeve, canBuySleeve, ownsSleeve, wearSleeve } from "./shop";
import { SleeveBack } from "./SleeveBack";
import { getLang, tr } from "../i18n/lang";

const num = (n: number) => n.toLocaleString(getLang() === "en" ? "en-GB" : "pl-PL");
const price = (s: Sleeve) => `${num(s.price)} ${tr("talentów", "talents")}`;

/** The "Koszulki" tab: buy sleeves for talents and put one on — the back of all your cards. */
export function SleeveShop({
  profile,
  update,
}: {
  profile: Profile;
  update: (fn: (p: Profile) => Profile) => void;
}) {
  const [open, setOpen] = useState<Sleeve | null>(null);
  const worn = activeSleeve(profile);

  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-card bg-surface p-4 shadow-card">
        <Heading level={3} size="sm">
          {tr("Koszulki na karty", "Card sleeves")}
        </Heading>
        <p className="mt-1 text-sm text-ink-muted">
          {tr(
            "Koszulka to rewers wszystkich Twoich kart — w talii na stole, w albumie i w pojedynkach multiplayer (rywal też ją widzi). Karty przeciwników mają swoje rewersy. Masz",
            "A sleeve is the back of all your cards — in the deck on the table, in the album and in multiplayer duels (the rival sees it too). Opponents' cards have their own backs. You have",
          )}{" "}
          <strong className="text-navy">
            {num(profile.talents)} {tr("talentów", "talents")}
          </strong>
          .
        </p>
      </div>
      {SLEEVE_CATEGORIES.map((cat) => (
        <section
          key={cat.id}
          aria-labelledby={`koszulki-${cat.id}`}
          className="flex flex-col gap-3"
        >
          <div>
            <Heading level={3} size="sm" id={`koszulki-${cat.id}`}>
              {cat.label}
            </Heading>
            <p className="text-sm text-ink-muted">{cat.note}</p>
          </div>
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {SLEEVES.filter((s) => s.category === cat.id).map((s) => (
              <li
                key={s.id}
                className="flex flex-col items-center gap-2 rounded-card bg-surface p-3 text-center shadow-card"
              >
                <button
                  type="button"
                  onClick={() => setOpen(s)}
                  aria-label={tr(`Obejrzyj koszulkę ${s.name}`, `Look at the sleeve ${s.name}`)}
                  className="w-full max-w-40 rounded-card transition-transform duration-300 hover:-translate-y-1 motion-reduce:transition-none"
                >
                  <SleeveBack sleeve={s.id} className="aspect-5/7 w-full" />
                </button>
                <p className="font-display font-extrabold text-navy">{s.name}</p>
                <Status profile={profile} sleeve={s} worn={worn} />
                <Action profile={profile} sleeve={s} worn={worn} update={update} onBuy={setOpen} />
              </li>
            ))}
          </ul>
        </section>
      ))}
      <Dialog
        open={!!open}
        onClose={() => setOpen(null)}
        title={open ? `${tr("Koszulka", "Sleeve")}: ${open.name}` : tr("Koszulka", "Sleeve")}
        size="sm"
        description={open?.description}
      >
        {open && (
          <div className="flex flex-col items-center gap-4">
            <SleeveBack sleeve={open.id} className="aspect-5/7 w-full max-w-64" />
            <Status profile={profile} sleeve={open} worn={worn} />
            <Action
              profile={profile}
              sleeve={open}
              worn={worn}
              update={update}
              confirm
              onBuy={() => undefined}
            />
          </div>
        )}
      </Dialog>
    </div>
  );
}

function Status({ profile, sleeve, worn }: { profile: Profile; sleeve: Sleeve; worn: string }) {
  if (sleeve.id === worn) return <Badge tone="success">{tr("✓ Założona", "✓ Worn")}</Badge>;
  if (ownsSleeve(profile, sleeve.id)) return <Badge>{tr("Masz ją", "Owned")}</Badge>;
  return <Badge tone="accent">{price(sleeve)}</Badge>;
}

/**
 * Wear an owned sleeve; buying goes through the preview dialog (`confirm`), so 10 000 talents are
 * never spent by a stray tap.
 */
function Action({
  profile,
  sleeve,
  worn,
  update,
  confirm = false,
  onBuy,
}: {
  profile: Profile;
  sleeve: Sleeve;
  worn: string;
  update: (fn: (p: Profile) => Profile) => void;
  confirm?: boolean;
  onBuy: (s: Sleeve) => void;
}) {
  if (sleeve.id === worn) return null;
  if (ownsSleeve(profile, sleeve.id))
    return (
      <Button size="sm" variant="navy" onClick={() => update((p) => wearSleeve(p, sleeve.id))}>
        {tr("Załóż", "Wear")}
      </Button>
    );
  const missing = sleeve.price - profile.talents;
  return (
    <>
      <Button
        size="sm"
        disabled={!canBuySleeve(profile, sleeve.id)}
        onClick={() => (confirm ? update((p) => buySleeve(p, sleeve.id)) : onBuy(sleeve))}
      >
        {confirm ? tr(`Kupuję za ${price(sleeve)}`, `Buy for ${price(sleeve)}`) : tr("Kup", "Buy")}
      </Button>
      {missing > 0 && (
        <p className="text-xs text-ink-muted">
          {tr(`Brakuje ${num(missing)} talentów.`, `You need ${num(missing)} more talents.`)}
        </p>
      )}
    </>
  );
}
