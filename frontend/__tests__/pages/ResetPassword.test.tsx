import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import PasswordReset from "../../src/pages/ResetPassword";

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => jest.fn(),
  useSearchParams: () => [new URLSearchParams({ token: "mock-token" })],
}));

describe("PasswordReset Component", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    global.fetch = jest.fn();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test("renders password reset form with input fields", () => {
    const { container } = render(
      <BrowserRouter>
        <PasswordReset />
      </BrowserRouter>,
    );

    expect(
      screen.getByText(/Reset your Quicknote Password/i),
    ).toBeInTheDocument();

    const passwordInput = container.querySelector('input[name="password"]');
    const confirmPasswordInput = container.querySelector('input[name="confirmpassword"]');

    expect(passwordInput).toBeInTheDocument();
    expect(confirmPasswordInput).toBeInTheDocument();
  });

  test("shows error when fields are empty", async () => {
    render(
      <BrowserRouter>
        <PasswordReset />
      </BrowserRouter>,
    );

    const submitButton = screen.getByRole("button", {
      name: /Reset Password/i,
    });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/All fields are required/i)).toBeInTheDocument();
    });
  });

  test("shows error when passwords do not match", async () => {
    const { container } = render(
      <BrowserRouter>
        <PasswordReset />
      </BrowserRouter>,
    );

    const passwordInput = container.querySelector('input[name="password"]') as HTMLInputElement;
    const confirmPasswordInput = container.querySelector('input[name="confirmpassword"]') as HTMLInputElement;

    fireEvent.change(passwordInput, { target: { value: "password123" } });
    fireEvent.change(confirmPasswordInput, {
      target: { value: "password456" },
    });

    const submitButton = screen.getByRole("button", {
      name: /Reset Password/i,
    });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/Passwords do not match/i)).toBeInTheDocument();
    });
  });

  test("calls fetch API with correct data on successful password reset", async () => {
    const mockNavigate = jest.fn();
    jest.doMock("react-router-dom", () => ({
      ...jest.requireActual("react-router-dom"),
      useNavigate: () => mockNavigate,
    }));

    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: () =>
        Promise.resolve({
          success: true,
          message: "Password reset successful",
        }),
    });

    const { container } = render(
      <BrowserRouter>
        <PasswordReset />
      </BrowserRouter>,
    );

    const passwordInput = container.querySelector('input[name="password"]') as HTMLInputElement;
    const confirmPasswordInput = container.querySelector('input[name="confirmpassword"]') as HTMLInputElement;

    fireEvent.change(passwordInput, { target: { value: "newpassword123" } });
    fireEvent.change(confirmPasswordInput, {
      target: { value: "newpassword123" },
    });

    const submitButton = screen.getByRole("button", {
      name: /Reset Password/i,
    });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith(
        `localhost:8080/resetPassword`,
        expect.objectContaining({
          method: "POST",
          headers: expect.objectContaining({
            Authorization: "Bearer mock-token",
          }),
          body: JSON.stringify({ newPassword: "newpassword123" }),
        }),
      );
    });
  });

  test("shows error when API request fails", async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      json: () =>
        Promise.resolve({
          success: false,
          message: "Invalid token",
        }),
    });

    const { container } = render(
      <BrowserRouter>
        <PasswordReset />
      </BrowserRouter>,
    );

    const passwordInput = container.querySelector('input[name="password"]') as HTMLInputElement;
    const confirmPasswordInput = container.querySelector('input[name="confirmpassword"]') as HTMLInputElement;

    fireEvent.change(passwordInput, { target: { value: "newpassword123" } });
    fireEvent.change(confirmPasswordInput, {
      target: { value: "newpassword123" },
    });

    const submitButton = screen.getByRole("button", {
      name: /Reset Password/i,
    });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/Invalid token/i)).toBeInTheDocument();
    });
  });

  test("shows error when fetch throws exception", async () => {
    (global.fetch as jest.Mock).mockRejectedValueOnce(
      new Error("Network error"),
    );

    const { container } = render(
      <BrowserRouter>
        <PasswordReset />
      </BrowserRouter>,
    );

    const passwordInput = container.querySelector('input[name="password"]') as HTMLInputElement;
    const confirmPasswordInput = container.querySelector('input[name="confirmpassword"]') as HTMLInputElement;

    fireEvent.change(passwordInput, { target: { value: "newpassword123" } });
    fireEvent.change(confirmPasswordInput, {
      target: { value: "newpassword123" },
    });

    const submitButton = screen.getByRole("button", {
      name: /Reset Password/i,
    });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(
        screen.getByText(
          /Password couldn't be changed, the link might be expired/i,
        ),
      ).toBeInTheDocument();
    });
  });
});
