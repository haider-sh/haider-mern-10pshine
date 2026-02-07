import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import PrivateRoutes from "../../src/PrivateRoutes";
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

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  Outlet: () => <div data-testid="outlet">Outlet</div>,
}));

describe("PrivateRoutes Component", () => {
  test("renders outlet when user is logged in", () => {
    render(
      <BrowserRouter>
        <AppContext.Provider value={mockContextValue as any}>
          <PrivateRoutes />
        </AppContext.Provider>
      </BrowserRouter>
    );

    expect(screen.getByTestId("outlet")).toBeInTheDocument();
  });

  test("redirects to login when user is not logged in", () => {
    const loggedOutContext = { ...mockContextValue, loggedIn: false };

    const { container } = render(
      <BrowserRouter>
        <AppContext.Provider value={loggedOutContext as any}>
          <PrivateRoutes />
        </AppContext.Provider>
      </BrowserRouter>
    );

    // When not logged in, should navigate to /login
    // Check that outlet is not rendered
    expect(screen.queryByTestId("outlet")).not.toBeInTheDocument();
  });
});
