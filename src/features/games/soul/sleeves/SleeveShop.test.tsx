import { useState } from "react";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { newProfile, type Profile } from "../collection/profile";
import { SleeveShop } from "./SleeveShop";

function Harness({ talents }: { talents: number }) {
  const [p, setP] = useState<Profile>({ ...newProfile(), talents });
  return (
    <>
      <output data-testid="talents">{p.talents}</output>
      <SleeveShop profile={p} update={(fn) => setP(fn)} />
    </>
  );
}

describe("SleeveShop", () => {
  it("buys a sleeve only after confirming in the preview, then wears it", async () => {
    const user = userEvent.setup();
    render(<Harness talents={13000} />);
    const item = screen.getByText("Totus Tuus").closest("li")!;
    await user.click(within(item).getByRole("button", { name: "Kup" }));
    expect(screen.getByTestId("talents")).toHaveTextContent("13000");
    const dialog = await screen.findByRole("dialog", { name: "Koszulka: Totus Tuus" });
    await user.click(within(dialog).getByRole("button", { name: /Kupuję za 12/ }));
    expect(screen.getByTestId("talents")).toHaveTextContent("1000");
    expect(within(dialog).getByText("✓ Założona")).toBeInTheDocument();
  });

  it("says how many talents are missing and switches back to an owned sleeve", async () => {
    const user = userEvent.setup();
    render(<Harness talents={500} />);
    const crimson = screen.getByText("Karmazynowa").closest("li")!;
    expect(within(crimson).getByRole("button", { name: "Kup" })).toBeDisabled();
    expect(within(crimson).getByText("Brakuje 500 talentów.")).toBeInTheDocument();
    const navy = screen.getByText("Granatowa").closest("li")!;
    expect(within(navy).getByText("✓ Założona")).toBeInTheDocument();
    expect(within(navy).queryByRole("button", { name: "Załóż" })).toBeNull();
    await user.click(within(navy).getByRole("button", { name: "Obejrzyj koszulkę Granatowa" }));
    expect(await screen.findByRole("dialog", { name: "Koszulka: Granatowa" })).toBeInTheDocument();
  });
});
