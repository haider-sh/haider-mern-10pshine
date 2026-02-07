import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import Login from "../../src/pages/Login";
import * as AppContext from "../../src/AppContext";

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => jest.fn(),
}));

describe("Login Component", () => {
  const mockContextValue = {
    saveUser: jest.fn(),
    user: { id: "", username: "", email: "" },
    setUser: jest.fn(),
    saveJwtToken: jest.fn(),
    loggedIn: false,
    setLoggedIn: jest.fn(),
    logUserOut: jest.fn(),
    notes: [],
    setNotes: jest.fn(),
    showSideBar: false,
    setShowSideBar: jest.fn(),
    getToken: jest.fn(() => null),
  };

  beforeEach(() => {
    jest.clearAllMocks();
    global.fetch = jest.fn();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test("renders login form with username and password fields", () => {
    render(
      <BrowserRouter>
        <AppContext.AppContext.Provider value={mockContextValue as any}>
          <Login />
        </AppContext.AppContext.Provider>
      </BrowserRouter>,
    );

    const usernameInput = document.querySelector(
      "[name='username']",
    ) as HTMLInputElement;
    const passwordInput = document.querySelector(
      "[name='password']",
    ) as HTMLInputElement;

    expect(usernameInput).toBeInTheDocument();
    expect(passwordInput).toBeInTheDocument();
  });

  test("shows error when fields are empty", async () => {
    render(
      <BrowserRouter>
        <AppContext.AppContext.Provider value={mockContextValue as any}>
          <Login />
        </AppContext.AppContext.Provider>
      </BrowserRouter>,
    );

    const submitButton = screen.getByRole("button", { name: /login/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/all fields are required/i)).toBeInTheDocument();
    });
  });

  test("calls fetch with correct credentials on successful login", async () => {
    const mockNavigate = jest.fn();
    jest.mock("react-router-dom", () => ({
      ...jest.requireActual("react-router-dom"),
      useNavigate: () => mockNavigate,
    }));

    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: () =>
        Promise.resolve({
          success: true,
          token: "mock-token",
          user: { id: "1", username: "testuser", email: "test@example.com" },
        }),
    });

    render(
      <BrowserRouter>
        <AppContext.AppContext.Provider value={mockContextValue as any}>
          <Login />
        </AppContext.AppContext.Provider>
      </BrowserRouter>,
    );

    const usernameInput = document.querySelector(
      "[name='username']",
    ) as HTMLInputElement;
    const passwordInput = document.querySelector(
      "[name='password']",
    ) as HTMLInputElement;
    const submitButton = screen.getByRole("button", { name: /login/i });

    fireEvent.change(usernameInput, { target: { value: "testuser" } });
    fireEvent.change(passwordInput, { target: { value: "password123" } });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(mockContextValue.saveJwtToken).toHaveBeenCalledWith("mock-token");
      expect(mockContextValue.setLoggedIn).toHaveBeenCalledWith(true);
    });
  });

  test("displays error message on login failure", async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      json: () =>
        Promise.resolve({
          success: false,
          message: "Invalid credentials",
        }),
    });

    render(
      <BrowserRouter>
        <AppContext.AppContext.Provider value={mockContextValue as any}>
          <Login />
        </AppContext.AppContext.Provider>
      </BrowserRouter>,
    );

    const usernameInput = document.querySelector(
      "[name='username']",
    ) as HTMLInputElement;
    const passwordInput = document.querySelector(
      "[name='password']",
    ) as HTMLInputElement;
    const submitButton = screen.getByRole("button", { name: /login/i });

    fireEvent.change(usernameInput, { target: { value: "testuser" } });
    fireEvent.change(passwordInput, { target: { value: "wrong" } });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/invalid credentials/i)).toBeInTheDocument();
    });
  });

  test("shows reset password popup when reset button clicked", async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: () =>
        Promise.resolve({
          success: true,
          email: "test@example.com",
        }),
    });

    render(
      <BrowserRouter>
        <AppContext.AppContext.Provider value={mockContextValue as any}>
          <Login />
        </AppContext.AppContext.Provider>
      </BrowserRouter>,
    );

    const usernameInput = document.querySelector(
      "[name='username']",
    ) as HTMLInputElement;

    const resetButton = screen.getByRole("button", {
      name: /forgot password/i,
    });

    fireEvent.change(usernameInput, { target: { value: "testuser" } });
    fireEvent.click(resetButton);

    await waitFor(() => {
      expect(screen.getByText(/reset link has been sent/i)).toBeInTheDocument();
    });
  });
});
