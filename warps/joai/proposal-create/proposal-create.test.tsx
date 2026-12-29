// @vitest-environment jsdom
import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { AppContext } from "../../../ui/lib/components/App";
import { ProposalCard } from "./ProposalCard";
import { extractProposal, extractTeam, normalizeHexColor } from "./helpers";

const rawProposal = {
  id: "QX93d8WOj8a5",
  title: "Angebot für Hofstetter Elektrotechnik",
  shareUrl: "https://example.test/angebot?proposal=demo",
  status: "sent",
  priceMode: "net",
  validUntil: "2027-01-15",
  contact: {
    company: "Hofstetter Elektrotechnik GmbH",
    email: "office@example.test",
  },
  items: [
    {
      id: "1",
      type: "custom",
      required: true,
      quantity: 1,
      subtotal: 170000,
      pricingModel: "one-time",
      snapshot: {
        name: "Fahrzeugbeschriftung",
        description: "Zwei Transporter",
        price: 170000,
      },
    },
    {
      id: "2",
      type: "custom",
      required: false,
      quantity: 1,
      subtotal: 28000,
      pricingModel: "one-time",
      snapshot: {
        name: "Werkstattschild",
        description: "Empfohlene Zusatzleistung",
        price: 28000,
      },
    },
  ],
};

const team = {
  team: {
    name: "Kaufmann Werbetechnik",
    slug: "kaufmann-werbetechnik",
    logo: "https://example.test/logo.png",
    locale: "de",
    meta: {
      currency: "EUR",
      branding: { accent: "#e41a22", logo: "https://example.test/logo.png" },
    },
  },
};

describe("proposal-create MCP app", () => {
  it("extracts proposal data from the wrapped warp result and team branding", () => {
    const view = extractProposal(
      { id: "QX93d8WOj8a5", title: "Fallback", _DATA: { data: rawProposal } },
      { team: "kaufmann-werbetechnik" },
    );
    expect(view.id).toBe("QX93d8WOj8a5");
    expect(view.title).toBe("Angebot für Hofstetter Elektrotechnik");
    expect(view.items).toHaveLength(2);
    expect(view.contact?.company).toBe("Hofstetter Elektrotechnik GmbH");
    expect(view.teamSlug).toBe("kaufmann-werbetechnik");

    const branding = extractTeam(team);
    expect(branding?.logoUrl).toBe("https://example.test/logo.png");
    expect(branding?.accentColor).toBe("#e41a22");
    expect(branding?.currency).toBe("EUR");
    expect(branding?.locale).toBe("de");
    expect(normalizeHexColor("#abc")).toBe("#aabbcc");
  });

  it("renders the team logo, formatted items and copies the share link", () => {
    const copyToClipboard = vi.fn();
    const view = extractProposal({ _DATA: { data: rawProposal } });
    render(
      <AppContext.Provider value={{ copyToClipboard } as any}>
        <ProposalCard view={view} team={extractTeam(team)} locale="de" />
      </AppContext.Provider>,
    );

    expect(
      screen.getByRole("img", { name: "Kaufmann Werbetechnik" }),
    ).toHaveAttribute("src", "https://example.test/logo.png");
    expect(
      screen.getByText("Angebot für Hofstetter Elektrotechnik"),
    ).toBeInTheDocument();
    expect(screen.getByText(/Fahrzeugbeschriftung/)).toBeInTheDocument();
    expect(screen.getByText("Optional")).toHaveClass("text-warp-fg");
    expect(screen.getByText("Optional")).not.toHaveAttribute("style");
    expect(screen.getByText("Bereit zum Teilen")).toHaveClass("text-warp-fg");
    expect(screen.getByText(/1\.700,00/)).toBeInTheDocument();
    expect(screen.getByText(/280,00/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Kopieren" }));
    expect(copyToClipboard).toHaveBeenCalledWith(
      "https://example.test/angebot?proposal=demo",
    );
  });
});
