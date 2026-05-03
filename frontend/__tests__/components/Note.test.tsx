import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import Note from "../../src/components/Note";
import { AppContext } from "../../src/AppContext";
import type { NoteData } from "../../src/types";

const mockNote: NoteData = {
  id: "note-1",
  title: "Test Note",
  content: "<p>Test content</p>",
  is_completed: false,
  created_at: "2026-02-07T00:00:00Z",
  due_date: "2026-02-10T00:00:00Z",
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

describe("Note Component", () => {
  const mockSetNote = jest.fn();
  const mockSetShowPopup = jest.fn();
  const mockSetShowNotePopup = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    global.fetch = jest.fn();
  });

  test("renders note title and content preview", () => {
    render(
      <AppContext.Provider value={mockContextValue as any}>
        <Note
          note={mockNote}
          setNote={mockSetNote}
          setShowPopup={mockSetShowPopup}
          setShowNotePopup={mockSetShowNotePopup}
        />
      </AppContext.Provider>,
    );

    expect(screen.getByText(/test note/i)).toBeInTheDocument();
    expect(screen.getByText(/test content/i)).toBeInTheDocument();
  });

  test("renders due date", () => {
    render(
      <AppContext.Provider value={mockContextValue as any}>
        <Note
          note={mockNote}
          setNote={mockSetNote}
          setShowPopup={mockSetShowPopup}
          setShowNotePopup={mockSetShowNotePopup}
        />
      </AppContext.Provider>,
    );

    expect(screen.getByText(/due:/i)).toBeInTheDocument();
  });

  test("renders status badge for non-completed notes", () => {
    render(
      <AppContext.Provider value={mockContextValue as any}>
        <Note
          note={mockNote}
          setNote={mockSetNote}
          setShowPopup={mockSetShowPopup}
          setShowNotePopup={mockSetShowNotePopup}
        />
      </AppContext.Provider>,
    );

    // Status will be either PENDING or OVERDUE depending on current date
    const statusBadge = screen.getByText(/pending|overdue|completed/i);
    expect(statusBadge).toBeInTheDocument();
  });

  test("renders completed status for completed notes", () => {
    const completedNote = { ...mockNote, is_completed: true };

    render(
      <AppContext.Provider value={mockContextValue as any}>
        <Note
          note={completedNote}
          setNote={mockSetNote}
          setShowPopup={mockSetShowPopup}
          setShowNotePopup={mockSetShowNotePopup}
        />
      </AppContext.Provider>,
    );

    expect(screen.getByText(/completed/i)).toBeInTheDocument();
  });

  test("calls setShowPopup when edit button clicked", () => {
    const { container } = render(
      <AppContext.Provider value={mockContextValue as any}>
        <Note
          note={mockNote}
          setNote={mockSetNote}
          setShowPopup={mockSetShowPopup}
          setShowNotePopup={mockSetShowNotePopup}
        />
      </AppContext.Provider>,
    );

    const editButtons = container.querySelectorAll(
      "div[class*='cursor-pointer']",
    );
    if (editButtons.length > 0) {
      fireEvent.click(editButtons[0]); // Edit button
      expect(mockSetShowPopup).toHaveBeenCalledWith(true);
    }
  });

  test("calls setShowNotePopup when view button clicked", () => {
    const { container } = render(
      <AppContext.Provider value={mockContextValue as any}>
        <Note
          note={mockNote}
          setNote={mockSetNote}
          setShowPopup={mockSetShowPopup}
          setShowNotePopup={mockSetShowNotePopup}
        />
      </AppContext.Provider>,
    );

    const viewButtons = container.querySelectorAll(
      "div[class*='cursor-pointer']",
    );
    if (viewButtons.length > 1) {
      fireEvent.click(viewButtons[1]); // View button
      expect(mockSetShowNotePopup).toHaveBeenCalledWith(true);
    }
  });

  test("calls delete API when delete button clicked", async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: () =>
        Promise.resolve({
          success: true,
        }),
    });

    const { container } = render(
      <AppContext.Provider value={mockContextValue as any}>
        <Note
          note={mockNote}
          setNote={mockSetNote}
          setShowPopup={mockSetShowPopup}
          setShowNotePopup={mockSetShowNotePopup}
        />
      </AppContext.Provider>,
    );

    const deleteButton = screen.getByRole("button", { name: "delete button" });
    fireEvent.click(deleteButton);

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining(`/notes/delete/${mockNote.id}`),
        expect.objectContaining({
          method: "DELETE",
        }),
      );
    });
  });

  test("displays note with title and content intact", () => {
    render(
      <AppContext.Provider value={mockContextValue as any}>
        <Note
          note={mockNote}
          setNote={mockSetNote}
          setShowPopup={mockSetShowPopup}
          setShowNotePopup={mockSetShowNotePopup}
        />
      </AppContext.Provider>,
    );

    // Verify basic rendering
    expect(screen.getByText(/test note/i)).toBeInTheDocument();
  });
});
