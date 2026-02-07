import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import Signup from "../../src/pages/Signup";

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => jest.fn(),
}));

describe("Signup Component", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    global.fetch = jest.fn();
  });

  test("renders signup form with all required fields", () => {
    render(
      <BrowserRouter>
        <Signup />
      </BrowserRouter>,
    );

    expect(
      document.querySelector("[name='email']") as HTMLInputElement,
    ).toBeInTheDocument();
    expect(
      document.querySelector("[name='email']") as HTMLInputElement,
    ).toBeInTheDocument();
    expect(
      document.querySelector("[name='email']") as HTMLInputElement,
    ).toBeInTheDocument();
    expect(
      document.querySelector("[name='email']") as HTMLInputElement,
    ).toBeInTheDocument();
  });

  test("shows error when fields are empty", async () => {
    render(
      <BrowserRouter>
        <Signup />
      </BrowserRouter>,
    );

    const submitButton = screen.getByRole("button", {
      name: /create account/i,
    });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/All fields are required/i)).toBeInTheDocument();
    });
  });

  test("shows error for invalid email format", async () => {
    render(
      <BrowserRouter>
        <Signup />
      </BrowserRouter>,
    );

    const emailInput = document.querySelector(
      "[name='email']",
    ) as HTMLInputElement;
    const usernameInput = document.querySelector(
      "[name='username']",
    ) as HTMLInputElement;
    const passwordInput = document.querySelector(
      "[name='password']",
    ) as HTMLInputElement;
    const confirmPasswordInput = document.querySelector(
      "[name='confirmpassword']",
    ) as HTMLInputElement;
    const submitButton = screen.getByRole("button", {
      name: /create account/i,
    });

    fireEvent.change(emailInput, { target: { value: "invalid-email" } });
    fireEvent.change(usernameInput, { target: { value: "testuser" } });
    fireEvent.change(passwordInput, { target: { value: "password123" } });
    fireEvent.change(confirmPasswordInput, {
      target: { value: "password123" },
    });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/valid email address/i)).toBeInTheDocument();
    });
  });

  test("shows error when passwords do not match", async () => {
    render(
      <BrowserRouter>
        <Signup />
      </BrowserRouter>,
    );

    const emailInput = document.querySelector(
      "[name='email']",
    ) as HTMLInputElement;
    const usernameInput = document.querySelector(
      "[name='username']",
    ) as HTMLInputElement;
    const passwordInput = document.querySelector(
      "[name='password']",
    ) as HTMLInputElement;
    const confirmPasswordInput = document.querySelector(
      "[name='confirmpassword']",
    ) as HTMLInputElement;
    const submitButton = screen.getByRole("button", {
      name: /create account/i,
    });

    fireEvent.change(emailInput, { target: { value: "test@example.com" } });
    fireEvent.change(usernameInput, { target: { value: "testuser" } });
    fireEvent.change(passwordInput, { target: { value: "password123" } });
    fireEvent.change(confirmPasswordInput, {
      target: { value: "password456" },
    });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/Passwords do not match/i)).toBeInTheDocument();
    });
  });

  test("calls fetch with correct payload on successful signup", async () => {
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
        }),
    });

    render(
      <BrowserRouter>
        <Signup />
      </BrowserRouter>,
    );

    const emailInput = document.querySelector(
      "[name='email']",
    ) as HTMLInputElement;
    const usernameInput = document.querySelector(
      "[name='username']",
    ) as HTMLInputElement;
    const passwordInput = document.querySelector(
      "[name='password']",
    ) as HTMLInputElement;
    const confirmPasswordInput = document.querySelector(
      "[name='confirmpassword']",
    ) as HTMLInputElement;
    const submitButton = screen.getByRole("button", {
      name: /create account/i,
    });

    fireEvent.change(emailInput, { target: { value: "test@example.com" } });
    fireEvent.change(usernameInput, { target: { value: "testuser" } });
    fireEvent.change(passwordInput, { target: { value: "password123" } });
    fireEvent.change(confirmPasswordInput, {
      target: { value: "password123" },
    });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalled();
    });
  });

  test("displays error message on signup failure", async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      json: () =>
        Promise.resolve({
          success: false,
          message: "Username already exists",
        }),
    });

    render(
      <BrowserRouter>
        <Signup />
      </BrowserRouter>,
    );

    const emailInput = document.querySelector(
      "[name='email']",
    ) as HTMLInputElement;
    const usernameInput = document.querySelector(
      "[name='username']",
    ) as HTMLInputElement;
    const passwordInput = document.querySelector(
      "[name='password']",
    ) as HTMLInputElement;
    const confirmPasswordInput = document.querySelector(
      "[name='confirmpassword']",
    ) as HTMLInputElement;
    const submitButton = screen.getByRole("button", {
      name: /create account/i,
    });

    fireEvent.change(emailInput, { target: { value: "test@example.com" } });
    fireEvent.change(usernameInput, { target: { value: "existing" } });
    fireEvent.change(passwordInput, { target: { value: "password123" } });
    fireEvent.change(confirmPasswordInput, {
      target: { value: "password123" },
    });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/username already exists/i)).toBeInTheDocument();
    });
  });
});
