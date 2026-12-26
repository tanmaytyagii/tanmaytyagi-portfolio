import { afterEach, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import Contact from "@/pages/Contact";
import { profile } from "@/lib/portfolio";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it("opens a draft with intact contact details and clears the hint after editing", () => {
  const location = { href: "" };
  vi.stubGlobal("location", location);
  vi.stubGlobal("IntersectionObserver", class {
    observe() {}
    unobserve() {}
    disconnect() {}
  });
  render(<Contact />);
  const button = screen.getByRole("button", { name: /Open Email Draft/ });
  fireEvent.click(button);
  expect(location.href).toBe("");

  const fields = [
    ["First Name*", "Sam"], ["Last Name*", "Diaz"], ["Email*", "sam@example.com"],
    ["Subject*", "React & AI?"], ["Message*", "A + B\nCafé #2"],
  ];
  for (const [label, value] of fields) {
    fireEvent.change(screen.getByLabelText(label), { target: { value } });
  }
  fireEvent.click(button);
  const draft = new URL(location.href);
  expect(draft.protocol).toBe("mailto:");
  expect(draft.pathname).toBe(profile.email);
  expect(draft.searchParams.get("subject")).toBe("React & AI?");
  expect(draft.searchParams.get("body")).toBe("A + B\nCafé #2\r\n\r\nFrom: Sam Diaz <sam@example.com>");
  expect(screen.getByRole("status")).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText("Message*"), { target: { value: "Updated" } });
  expect(screen.queryByRole("status")).toBeNull();
});
