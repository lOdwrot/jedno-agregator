import { useState } from "react";
import { Switch } from "@/ui";
import { loadPrefs, savePrefs, type AudioPrefs } from "../audio/context";
import { canVibrate, useHaptics } from "../audio/haptics";
import { useCardArt } from "../data/artPref";
import { useMuted } from "../../audio/mute";
import { tr } from "../i18n/lang";
import { LangSwitch } from "../i18n/LangSwitch";

/** "Ustawienia" tab of the hub: sound effects, music, vibrations and card pictures (all remembered on this device). */
export function Settings() {
  const [prefs, setPrefs] = useState<AudioPrefs>(loadPrefs);
  const [haptics, setHaptics] = useHaptics();
  const [cardArt, setCardArt] = useCardArt();
  // the page's "Dźwięk" button switches the same sound effects — follow it
  const [muted] = useMuted();
  const set = (k: keyof AudioPrefs) => (v: boolean) => {
    const next = { ...prefs, sfx: !muted, [k]: v };
    setPrefs(next);
    savePrefs(next);
  };
  const vibrates = canVibrate();
  return (
    <section
      aria-labelledby="soul-settings"
      className="flex max-w-xl flex-col gap-2 rounded-card bg-surface p-5 shadow-card"
    >
      <h3 id="soul-settings" className="font-display text-lg font-extrabold text-navy">
        {tr("Ustawienia", "Settings")}
      </h3>
      <p className="text-sm text-ink-muted">
        {tr("Zapamiętujemy je na tym urządzeniu.", "We remember them on this device.")}
      </p>
      <div className="flex flex-wrap items-center justify-between gap-2 py-2">
        <span className="font-bold text-ink">🌐 {tr("Język", "Language")}</span>
        <LangSwitch />
      </div>
      <Switch
        checked={!muted}
        onChange={set("sfx")}
        label={tr("🔊 Efekty dźwiękowe", "🔊 Sound effects")}
        description={tr("Ataki, zagrania kart, moneta.", "Attacks, card plays, the coin.")}
      />
      <Switch
        checked={prefs.music}
        onChange={set("music")}
        label={tr("🎵 Muzyka w tle", "🎵 Background music")}
        description={tr("Gra podczas pojedynku.", "Plays during a duel.")}
      />
      <Switch
        checked={cardArt}
        onChange={setCardArt}
        label={tr("🖼️ Ilustracje kart", "🖼️ Card illustrations")}
        description={tr(
          "Rysunki na kartach. Wyłączone — karty pokazują emoji jak dawniej.",
          "Pictures on the cards. Off — cards show emoji like before.",
        )}
      />
      <Switch
        checked={haptics}
        onChange={setHaptics}
        label={tr("📳 Wibracje (haptyka)", "📳 Vibration (haptics)")}
        description={
          vibrates
            ? tr(
                "Telefon drga, gdy kładziesz kartę na stół, przy ataku i trafieniu.",
                "The phone vibrates when you put a card on the table, attack and hit.",
              )
            : tr(
                "To urządzenie nie obsługuje wibracji w przeglądarce (np. iPhone, komputer).",
                "This device doesn't support vibration in the browser (e.g. iPhone, computer).",
              )
        }
      />
    </section>
  );
}
