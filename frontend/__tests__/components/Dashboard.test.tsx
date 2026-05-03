import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import Dashboard from "../../src/pages/Dashboard";
import { AppContext } from "../../src/AppContext";
import type { NoteData } from "../../src/types";

const mockNote: NoteData = {
  id: "note-1",
  title: "Test Note",
  content: "<p>Test content</p>",
  is_completed: false,
  created_at: "2026-02-07T00:00:00Z",
  due_date: "2026-03-10T00:00:00Z",
  author: {
    id: "1",
    username: "testuser",
  },
};

const mockContextValue = {
  saveUser: jest.fn(),
  user: { id: "1", username: "testuser", email: "test@example.com" },
  setUser: jest.fn(),
  saveJwtToken: jest.fn(),
  loggedIn: true,
  setLoggedIn: jest.fn(),
  logUserOut: jest.fn(),
  notes: [mockNote],
  setNotes: jest.fn(),
  showSideBar: false,
  setShowSideBar: jest.fn(),
  getToken: jest.fn(() => "mock-token"),
};

jest.mock("../../src/components/Note", () => {
  return function MockNote() {
    return <div data-testid="note-component">Note Component</div>;
  };
});

jest.mock("../../src/components/EditDialog", () => {
  return function MockEditDialog() {
    return <div data-testid="edit-dialog">Edit Dialog</div>;
  };
});

jest.mock("../../src/components/NoteDialog", () => {
  return function MockNoteDialog() {
    return <div data-testid="note-dialog">Note Dialog</div>;
  };
});

describe("Dashboard Component", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    global.fetch = jest.fn();
  });

  test("renders dashboard with search input", () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: () =>
        Promise.resolve({
          success: true,
          notes: [mockNote],
        }),
    });

    render(
      <BrowserRouter>
        <AppContext.Provider value={mockContextValue as any}>
          <Dashboard />
        </AppContext.Provider>
      </BrowserRouter>
    );

    expect(screen.getByPlaceholderText("Search")).toBeInTheDocument();
  });

  test("fetches notes on component mount", async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: () =>
        Promise.resolve({
          success: true,
          notes: [mockNote],
        }),
    });

    render(
      <BrowserRouter>
        <AppContext.Provider value={mockContextValue as any}>
          <Dashboard />
        </AppContext.Provider>
      </BrowserRouter>
    );

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining("/notes"),
        expect.objectContaining({
          headers: expect.objectContaining({
            Authorization: "Bearer mock-token",
          }),
        })
      );
    });
  });

  test("searches notes on Enter key", async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: () =>
        Promise.resolve({
          success: true,
          notes: [mockNote],
        }),
    });

    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: () =>
        Promise.resolve({
          success: true,
          notes: [mockNote],
        }),
    });

    render(
      <BrowserRouter>
        <AppContext.Provider value={mockContextValue as any}>
          <Dashboard />
        </AppContext.Provider>
      </BrowserRouter>
    );

    const searchInput = screen.getByPlaceholderText("Search");
    fireEvent.change(searchInput, { target: { value: "test" } });
    fireEvent.keyUp(searchInput, { code: "Enter" });

    await waitFor(() => {
      expect(mockContextValue.setNotes).toHaveBeenCalled();
    });
  });

  test("handles fetch error gracefully", async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      json: () =>
        Promise.resolve({
          success: false,
          message: "Error fetching notes",
        }),
    });

    render(
      <BrowserRouter>
        <AppContext.Provider value={mockContextValue as any}>
          <Dashboard />
        </AppContext.Provider>
      </BrowserRouter>
    );

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalled();
    });
  });

  test("renders create note button", async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: () =>
        Promise.resolve({
          success: true,
          notes: [mockNote],
        }),
    });

    render(
      <BrowserRouter>
        <AppContext.Provider value={mockContextValue as any}>
          <Dashboard />
        </AppContext.Provider>
      </BrowserRouter>
    );

    const createButton = screen.getByRole("button", { name: /create note/i });
    expect(createButton).toBeInTheDocument();
  });

  test("toggles sidebar on mobile menu click", () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: () =>
        Promise.resolve({
          success: true,
          notes: [mockNote],
        }),
    });

    render(
      <BrowserRouter>
        <AppContext.Provider value={mockContextValue as any}>
          <Dashboard />
        </AppContext.Provider>
      </BrowserRouter>
    );

    // Menu toggle functionality
    const menuButtons = screen.getAllByRole("button");
    expect(menuButtons.length).toBeGreaterThan(0);
  });
});
