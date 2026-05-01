import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { TalkCard } from "@/components/cards/TalkCard";

const baseTalk = {
  slug: "blackhat-eu-2024",
  title: "The build pipeline is the new perimeter",
  conference: "Black Hat Europe 2024",
  date: "2024-12-11T00:00:00.000Z",
  location: "London, UK",
  summary: "Talk summary.",
  body: "<p>body</p>",
  permalink: "/talks/blackhat-eu-2024",
};

describe("TalkCard", () => {
  it("renders title, conference, location, and date", () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    render(<TalkCard talk={baseTalk as any} />);
    expect(
      screen.getByRole("heading", {
        name: "The build pipeline is the new perimeter",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Black Hat Europe 2024/),
    ).toBeInTheDocument();
    expect(screen.getByText(/London, UK/)).toBeInTheDocument();
    expect(screen.getByText(/Dec 11, 2024/)).toBeInTheDocument();
  });

  it("renders TALK eyebrow", () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    render(<TalkCard talk={baseTalk as any} />);
    expect(screen.getByText("TALK")).toBeInTheDocument();
  });

  it("does not render Watch or Slides when neither is set", () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    render(<TalkCard talk={baseTalk as any} />);
    expect(screen.queryByRole("link", { name: "Watch" })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Slides" })).not.toBeInTheDocument();
  });

  it("renders Watch link when video is provided", () => {
    const talk = {
      ...baseTalk,
      video: "https://example.com/video",
    };
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    render(<TalkCard talk={talk as any} />);
    const watch = screen.getByRole("link", { name: "Watch" });
    expect(watch).toHaveAttribute("href", "https://example.com/video");
    expect(watch).toHaveAttribute("target", "_blank");
    expect(screen.queryByRole("link", { name: "Slides" })).not.toBeInTheDocument();
  });

  it("renders Slides link when slides is provided", () => {
    const talk = {
      ...baseTalk,
      slides: "https://example.com/slides.pdf",
    };
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    render(<TalkCard talk={talk as any} />);
    const slides = screen.getByRole("link", { name: "Slides" });
    expect(slides).toHaveAttribute("href", "https://example.com/slides.pdf");
    expect(slides).toHaveAttribute("target", "_blank");
  });

  it("renders both Watch and Slides when both are set", () => {
    const talk = {
      ...baseTalk,
      video: "https://example.com/video",
      slides: "https://example.com/slides.pdf",
    };
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    render(<TalkCard talk={talk as any} />);
    expect(screen.getByRole("link", { name: "Watch" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Slides" })).toBeInTheDocument();
  });
});
