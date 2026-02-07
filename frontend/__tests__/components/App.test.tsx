import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import App from "../../src/App";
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

jest.mock("../../src/components/Sidebar", () => {
  return function MockSidebar() {
    return <div data-testid="sidebar">Sidebar</div>;
  };
});

describe("App Component", () => {
  test("renders sidebar and outlet", () => {
    render(
      <BrowserRouter>
        <AppContext.Provider value={mockContextValue as any}>
          <App />
        </AppContext.Provider>
      </BrowserRouter>
    );

    expect(screen.getByTestId("sidebar")).toBeInTheDocument();
  });

  test("applies correct styling classes", () => {
    const { container } = render(
      <BrowserRouter>
        <AppContext.Provider value={mockContextValue as any}>
          <App />
        </AppContext.Provider>
      </BrowserRouter>
    );

    const appDiv = container.firstChild;
    expect(appDiv).toHaveClass("flex", "w-full", "max-h-full", "min-h-screen");
  });
});
