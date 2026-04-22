import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";

const mockSignOut = jest.fn().mockResolvedValue({ error: null });

jest.mock("../context/AuthContext", () => ({
  useAuth: () => ({ signOut: mockSignOut }),
}));

let LandingNav;

beforeAll(async () => {
  LandingNav = (await import("../components/ui/LandingNav")).LandingNav;
});

beforeEach(() => {
  mockSignOut.mockClear();
});

function renderNav(props = {}) {
  return render(
    <MemoryRouter>
      <LandingNav onLaunch={() => {}} {...props} />
    </MemoryRouter>,
  );
}

describe("LandingNav", () => {
  test("renders brand, section links, CTA, and sign out", () => {
    renderNav();
    expect(screen.getByText("Conference Agent")).toBeInTheDocument();
    expect(screen.getByText("Features")).toBeInTheDocument();
    expect(screen.getByText("Pipeline")).toBeInTheDocument();
    expect(screen.getByText(/Get Started/)).toBeInTheDocument();
    expect(screen.getByText("Sign out")).toBeInTheDocument();
  });
});
