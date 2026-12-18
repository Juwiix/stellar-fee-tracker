import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { DashboardShell } from "./DashboardShell";

describe("DashboardShell", () => {
  it("announces the initial loading state to assistive technology", () => {
describe("DashboardShell loading state", () => {
  it("announces loading fee data while marking the main region busy", () => {
    render(
      <DashboardShell
        initialData={{
          current: null,
          history: null,
          trend: null,
          insights: null,
          error: null,
        }}
      />,
    );

    expect(screen.getByRole("status")).toHaveTextContent("Loading fee data");
    expect(
      screen.getByRole("status", { name: "Loading fee data" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("main")).toHaveAttribute("aria-busy", "true");
  });
});
