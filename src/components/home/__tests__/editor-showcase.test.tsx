import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vitest";

import { EditorShowcase } from "../editor-showcase";

it("switches the slide between English and Arabic", async () => {
  const { container } = render(<EditorShowcase />);
  const activeSlide = () => container.querySelector('[data-active="true"]');

  expect(activeSlide()).toHaveAttribute("dir", "ltr");

  await userEvent.click(screen.getByRole("button", { name: "العربية" }));

  expect(activeSlide()).toHaveAttribute("dir", "rtl");
  expect(screen.getByRole("button", { name: "العربية" })).toHaveAttribute("aria-pressed", "true");
  expect(screen.getByRole("button", { name: "English" })).toHaveAttribute("aria-pressed", "false");
});
