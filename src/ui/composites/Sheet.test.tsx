import { render, screen } from "@testing-library/react";
import { Sheet } from "./Sheet";

describe("Sheet", () => {
  it("side=bottom is a full-screen panel without the drag handle", () => {
    render(
      <Sheet open onClose={() => {}} side="bottom" title="Podgląd" panelClassName="bg-navy">
        <p>Treść</p>
      </Sheet>,
    );
    const dialog = screen.getByRole("dialog", { name: "Podgląd" });
    const panel = dialog.querySelector('[data-side="bottom"]');
    expect(panel).toHaveClass("h-dvh", "bg-navy");
    expect(panel?.querySelector(".rounded-full.w-12")).toBeNull();
  });
});
