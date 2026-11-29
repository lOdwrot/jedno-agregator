import { useState } from "react";
import { vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ChipGroup } from "./ChipGroup";

const options = [
  { value: "a", label: "Alfa" },
  { value: "b", label: "Beta" },
  { value: "c", label: "Gamma" },
];

function Harness({ allowClear }: { allowClear?: boolean }) {
  const [v, setV] = useState<string | null>("a");
  return (
    <ChipGroup label="Autor" options={options} value={v} onChange={setV} allowClear={allowClear} />
  );
}

describe("ChipGroup", () => {
  it("has roving tabindex and selects with arrow keys", async () => {
    const user = userEvent.setup();
    render(<Harness />);
    expect(screen.getByRole("radio", { name: "Alfa" })).toHaveAttribute("tabindex", "0");
    expect(screen.getByRole("radio", { name: "Beta" })).toHaveAttribute("tabindex", "-1");
    screen.getByRole("radio", { name: "Alfa" }).focus();
    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("radio", { name: "Beta" })).toHaveAttribute("aria-checked", "true");
    expect(screen.getByRole("radio", { name: "Beta" })).toHaveFocus();
    await user.keyboard("{End}");
    expect(screen.getByRole("radio", { name: "Gamma" })).toHaveAttribute("aria-checked", "true");
    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("radio", { name: "Alfa" })).toHaveAttribute("aria-checked", "true");
  });

  it("skips disabled chips with the keys and ignores clicks on them", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <ChipGroup
        label="Wersja"
        defaultValue="a"
        onChange={onChange}
        options={[options[0]!, { ...options[1]!, disabled: true }, options[2]!]}
      />,
    );
    const beta = screen.getByRole("radio", { name: "Beta" });
    expect(beta).toBeDisabled();
    await user.click(beta);
    expect(onChange).not.toHaveBeenCalled();
    screen.getByRole("radio", { name: "Alfa" }).focus();
    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("radio", { name: "Gamma" })).toHaveAttribute("aria-checked", "true");
    expect(screen.getByRole("radio", { name: "Gamma" })).toHaveFocus();
  });

  it("clicking the active chip clears when allowClear", async () => {
    const user = userEvent.setup();
    render(<Harness allowClear />);
    await user.click(screen.getByRole("radio", { name: "Alfa" }));
    expect(screen.getByRole("radio", { name: "Alfa" })).toHaveAttribute("aria-checked", "false");
  });

  it("keeps selection when clicking active without allowClear", async () => {
    const user = userEvent.setup();
    render(<Harness />);
    await user.click(screen.getByRole("radio", { name: "Alfa" }));
    expect(screen.getByRole("radio", { name: "Alfa" })).toHaveAttribute("aria-checked", "true");
  });

  it("adds a joined action button that does not change the selection", async () => {
    const user = userEvent.setup();
    const onInfo = vi.fn();
    const onChange = vi.fn();
    render(
      <ChipGroup
        label="Talia"
        value="a"
        onChange={onChange}
        options={[
          { value: "a", label: "Alfa" },
          {
            value: "b",
            label: "Beta",
            action: { label: "Pokaż: Beta", icon: "i", onClick: onInfo },
          },
        ]}
      />,
    );
    await user.click(screen.getByRole("button", { name: "Pokaż: Beta" }));
    expect(onInfo).toHaveBeenCalledOnce();
    expect(onChange).not.toHaveBeenCalled();
    expect(screen.getByRole("radio", { name: "Alfa" })).toHaveAttribute("aria-checked", "true");
  });
});
