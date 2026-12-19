import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { RecommendationPanel } from "./RecommendationPanel";

const { mockRecommend } = vi.hoisted(() => ({
  mockRecommend: vi.fn(),
}));

vi.mock("@/lib/hooks/useRecommendation", () => ({
  useRecommendation: () => ({
    recommend: mockRecommend,
    result: null,
    loading: false,
    error: null,
    clear: vi.fn(),
  }),
}));

describe("RecommendationPanel", () => {
  beforeEach(() => {
    mockRecommend.mockReset();
  });

  it("submits recommendation controls through the form", () => {
    render(<RecommendationPanel />);

    const submitButton = screen.getByRole("button", {
      name: "Get Recommendation",
    });
    const form = submitButton.closest("form");

    expect(form).not.toBeNull();
    expect(submitButton).toHaveAttribute("type", "submit");
    expect(screen.getByRole("button", { name: "70%" })).toHaveAttribute(
      "type",
      "button",
    );

    fireEvent.submit(form!);

    expect(mockRecommend).toHaveBeenCalledWith(1, "medium", undefined, 90);
  });
});
