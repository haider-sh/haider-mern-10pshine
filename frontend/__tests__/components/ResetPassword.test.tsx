import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import ResetPassword from "../../src/pages/ResetPassword";

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => jest.fn(),
  useSearchParams: () => [
    new URLSearchParams("token=reset-token-123"),
    jest.fn(),
  ],
}));

describe("ResetPassword Component", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    global.fetch = jest.fn();
  });

  test("renders reset password form", () => {
    const { container } = render(
      <BrowserRouter>
        <ResetPassword />
      </BrowserRouter>
    );

    expect(container.querySelector('input[name="password"]')).toBeInTheDocument();
    expect(container.querySelector('input[name="confirmpassword"]')).toBeInTheDocument();
  });

  test("shows error when fields are empty", async () => {
    render(
      <BrowserRouter>
        <ResetPassword />
      </BrowserRouter>
    );

    const submitButton = screen.getByRole("button", { name: /reset password/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/all fields are required/i)).toBeInTheDocument();
    });
  });

  test("shows error when passwords do not match", async () => {
    const { container } = render(
      <BrowserRouter>
        <ResetPassword />
      </BrowserRouter>
    );

    const passwordInput = container.querySelector('input[name="password"]') as HTMLInputElement;
    const confirmPasswordInput = container.querySelector('input[name="confirmpassword"]') as HTMLInputElement;
    const submitButton = screen.getByRole("button", { name: /reset password/i });

    fireEvent.change(passwordInput, { target: { value: "newpass123" } });
    fireEvent.change(confirmPasswordInput, { target: { value: "different" } });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/passwords do not match/i)).toBeInTheDocument();
    });
  });

  test("calls API with correct token on successful reset", async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: () =>
        Promise.resolve({
          success: true,
        }),
    });

    const { container } = render(
      <BrowserRouter>
        <ResetPassword />
      </BrowserRouter>
    );

    const passwordInput = container.querySelector('input[name="password"]') as HTMLInputElement;
    const confirmPasswordInput = container.querySelector('input[name="confirmpassword"]') as HTMLInputElement;
    const submitButton = screen.getByRole("button", { name: /reset password/i });

    fireEvent.change(passwordInput, { target: { value: "newpass123" } });
    fireEvent.change(confirmPasswordInput, { target: { value: "newpass123" } });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining("/resetPassword"),
        expect.objectContaining({
          method: "POST",
          headers: expect.objectContaining({
            Authorization: "Bearer reset-token-123",
          }),
        })
      );
    });
  });

  test("shows error message on API failure", async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      json: () =>
        Promise.resolve({
          success: false,
          message: "Token expired",
        }),
    });

    const { container } = render(
      <BrowserRouter>
        <ResetPassword />
      </BrowserRouter>
    );

    const passwordInput = container.querySelector('input[name="password"]') as HTMLInputElement;
    const confirmPasswordInput = container.querySelector('input[name="confirmpassword"]') as HTMLInputElement;
    const submitButton = screen.getByRole("button", { name: /reset password/i });

    fireEvent.change(passwordInput, { target: { value: "newpass123" } });
    fireEvent.change(confirmPasswordInput, { target: { value: "newpass123" } });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/token expired/i)).toBeInTheDocument();
    });
  });

  test("shows error on network failure", async () => {
    (global.fetch as jest.Mock).mockRejectedValueOnce(new Error("Network error"));

    const { container } = render(
      <BrowserRouter>
        <ResetPassword />
      </BrowserRouter>
    );

    const passwordInput = container.querySelector('input[name="password"]') as HTMLInputElement;
    const confirmPasswordInput = container.querySelector('input[name="confirmpassword"]') as HTMLInputElement;
    const submitButton = screen.getByRole("button", { name: /reset password/i });

    fireEvent.change(passwordInput, { target: { value: "newpass123" } });
    fireEvent.change(confirmPasswordInput, { target: { value: "newpass123" } });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(
        screen.getByText(/password couldn't be changed|link might be expired/i)
      ).toBeInTheDocument();
    });
  });
});
