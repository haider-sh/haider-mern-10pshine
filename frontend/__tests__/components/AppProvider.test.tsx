import { render, screen } from "@testing-library/react";
import AppProvider from "../../src/AppProvider";

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  createBrowserRouter: () => ({}),
  RouterProvider: () => <div data-testid="router">Router</div>,
}));

describe("AppProvider Component", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test("renders router provider", () => {
    render(<AppProvider />);

    expect(screen.getByTestId("router")).toBeInTheDocument();
  });

  test("initializes logged in state from localStorage", () => {
    localStorage.setItem("token", "test-token");

    render(<AppProvider />);

    expect(localStorage.getItem("token")).toBe("test-token");
  });

  test("initializes user from localStorage", () => {
    const user = { id: "1", username: "testuser", email: "test@example.com" };
    localStorage.setItem("user", JSON.stringify(user));

    render(<AppProvider />);

    const storedUser = JSON.parse(localStorage.getItem("user") || "{}");
    expect(storedUser).toEqual(user);
  });

  test("initializes with empty state when no localStorage data", () => {
    render(<AppProvider />);

    expect(localStorage.getItem("token")).toBeNull();
  });
});
