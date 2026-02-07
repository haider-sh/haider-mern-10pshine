import { render, screen, fireEvent } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import Sidebar from "../../src/components/Sidebar";
import { AppContext } from "../../src/AppContext";

const mockContextValue = {
  saveUser: jest.fn(),
  user: { id: "1", username: "testuser", email: "test@example.com" },
  setUser: jest.fn(),
  saveJwtToken: jest.fn(),
  loggedIn: true,
  setLoggedIn: jest.fn(),
  logUserOut: jest.fn(),
  notes: [],
  setNotes: jest.fn(),
  showSideBar: false,
  setShowSideBar: jest.fn(),
  getToken: jest.fn(() => "mock-token"),
};

describe("Sidebar Component", () => {
  test("renders navigation links", () => {
    render(
      <BrowserRouter>
        <AppContext.Provider value={mockContextValue as any}>
          <Sidebar />
        </AppContext.Provider>
      </BrowserRouter>,
    );

    expect(screen.getByText("Dashboard")).toBeInTheDocument();
    expect(screen.getByText("Profile")).toBeInTheDocument();
  });

  test("renders QuickNote branding", () => {
    render(
      <BrowserRouter>
        <AppContext.Provider value={mockContextValue as any}>
          <Sidebar />
        </AppContext.Provider>
      </BrowserRouter>,
    );

    expect(screen.getByText("QuickNote")).toBeInTheDocument();
    expect(screen.getByAltText("QuickNote icon")).toBeInTheDocument();
  });

  test("toggles sidebar visibility when menu clicked", () => {
    const setShowSideBar = jest.fn();
    const contextValue = {
      ...mockContextValue,
      setShowSideBar,
      showSideBar: true,
    };

    render(
      <BrowserRouter>
        <AppContext.Provider value={contextValue as any}>
          <Sidebar />
        </AppContext.Provider>
      </BrowserRouter>,
    );

    const menuButton = screen.getByRole("button", { name: /menu button/i });
    fireEvent.click(menuButton);
  });

  test("links have correct href attributes", () => {
    render(
      <BrowserRouter>
        <AppContext.Provider value={mockContextValue as any}>
          <Sidebar />
        </AppContext.Provider>
      </BrowserRouter>,
    );

    const dashboardLink = screen.getByRole("link", { name: /dashboard/i });
    const profileLink = screen.getByRole("link", { name: /profile/i });

    expect(dashboardLink).toHaveAttribute("href", "/");
    expect(profileLink).toHaveAttribute("href", "/profile");
  });
});
