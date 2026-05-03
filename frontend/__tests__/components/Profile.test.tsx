import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import Profile from "../../src/pages/Profile";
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

describe("Profile Component", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    // Default fetch mock that returns a valid response
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: jest.fn().mockResolvedValue({
        success: false,
        message: "No specific mock set",
      }),
    });
  });

  test("renders profile page with user information", () => {
    render(
      <BrowserRouter>
        <AppContext.Provider value={mockContextValue as any}>
          <Profile />
        </AppContext.Provider>
      </BrowserRouter>
    );

    expect(screen.getByText("Personal Information")).toBeInTheDocument();
    expect(screen.getByText(/manage your profile/i)).toBeInTheDocument();
  });

  test("displays current user data in form fields", () => {
    render(
      <BrowserRouter>
        <AppContext.Provider value={mockContextValue as any}>
          <Profile />
        </AppContext.Provider>
      </BrowserRouter>
    );

    expect(screen.getByDisplayValue(mockContextValue.user.username)).toBeInTheDocument();
    expect(screen.getByDisplayValue(mockContextValue.user.email)).toBeInTheDocument();
  });

  test("shows change password section when button clicked", async () => {
    render(
      <BrowserRouter>
        <AppContext.Provider value={mockContextValue as any}>
          <Profile />
        </AppContext.Provider>
      </BrowserRouter>
    );

    const changePasswordButton = screen.getByRole("button", {
      name: /changePassword/i,
    });
    fireEvent.click(changePasswordButton);

    await waitFor(() => {
      const currPasswordInput = document.querySelector("[name='currPassword']") as HTMLInputElement;
      expect(currPasswordInput).toBeInTheDocument();
    });
  });

  test("validates email format on save", async () => {
    render(
      <BrowserRouter>
        <AppContext.Provider value={mockContextValue as any}>
          <Profile />
        </AppContext.Provider>
      </BrowserRouter>
    );

    const emailInput = screen.getByDisplayValue(mockContextValue.user.email);
    fireEvent.change(emailInput, { target: { value: "invalid-email" } });

    const saveButton = screen.getByRole("button", { name: /save/i });
    fireEvent.click(saveButton);

    await waitFor(() => {
      expect(screen.getByText(/valid email/i)).toBeInTheDocument();
    });
  });

  test("shows error when required fields are empty", async () => {
    render(
      <BrowserRouter>
        <AppContext.Provider value={mockContextValue as any}>
          <Profile />
        </AppContext.Provider>
      </BrowserRouter>
    );

    const usernameInput = screen.getByDisplayValue(mockContextValue.user.username);
    fireEvent.change(usernameInput, { target: { value: "" } });

    const saveButton = screen.getByRole("button", { name: /save/i });
    fireEvent.click(saveButton);

    await waitFor(() => {
      expect(screen.getByText(/one or more fields are empty/i)).toBeInTheDocument();
    });
  });

  test("calls update API on save with correct payload", async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: jest.fn().mockResolvedValue({
        success: true,
        user: mockContextValue.user,
        message: "Profile updated successfully",
      }),
    });

    render(
      <BrowserRouter>
        <AppContext.Provider value={mockContextValue as any}>
          <Profile />
        </AppContext.Provider>
      </BrowserRouter>
    );

    const saveButton = screen.getByRole("button", { name: /save/i });
    fireEvent.click(saveButton);

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining("/update"),
        expect.objectContaining({
          method: "POST",
          headers: expect.objectContaining({
            Authorization: "Bearer mock-token",
          }),
        })
      );
    });
  });

  test("renders logout button", () => {
    render(
      <BrowserRouter>
        <AppContext.Provider value={mockContextValue as any}>
          <Profile />
        </AppContext.Provider>
      </BrowserRouter>
    );

    const logoutButton = screen.getByRole("button", { name: /logout/i });
    expect(logoutButton).toBeInTheDocument();
  });

  test("calls logUserOut on logout button click", () => {
    render(
      <BrowserRouter>
        <AppContext.Provider value={mockContextValue as any}>
          <Profile />
        </AppContext.Provider>
      </BrowserRouter>
    );

    const logoutButton = screen.getByRole("button", { name: /logout/i });
    fireEvent.click(logoutButton);

    expect(mockContextValue.logUserOut).toHaveBeenCalled();
  });

  test("validates password match when changing password", async () => {
    render(
      <BrowserRouter>
        <AppContext.Provider value={mockContextValue as any}>
          <Profile />
        </AppContext.Provider>
      </BrowserRouter>
    );

    const changePasswordButton = screen.getByRole("button", {
      name: "changePassword",
    });
    fireEvent.click(changePasswordButton);

    const currPasswordInput = document.querySelector("[name='currPassword']") as HTMLInputElement;
    const newPasswordInput = document.querySelector("[name='newPassword']") as HTMLInputElement;
    const confirmPasswordInput = document.querySelector("[name='confirmPassword']") as HTMLInputElement;

    fireEvent.change(currPasswordInput, { target: { value: "oldpass" } });
    fireEvent.change(newPasswordInput, { target: { value: "newpass" } });
    fireEvent.change(confirmPasswordInput, { target: { value: "different" } });

    const saveButton = screen.getByRole("button", { name: "save" });
    fireEvent.click(saveButton);

    // Should show error for mismatched passwords
    await waitFor(() => {
    expect(screen.getByText(/Passwords do not match/i)).toBeInTheDocument();
    });
  });
});
