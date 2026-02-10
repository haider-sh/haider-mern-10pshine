import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import EditDialog from "../../src/components/EditDialog";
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

jest.mock("../../src/components/NoteEditor", () => {
  return function MockNoteEditor({
    content,
    setContent,
  }: {
    content: string;
    setContent: (content: string) => void;
  }) {
    return (
      <input
        data-testid="note-editor"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
    );
  };
});

describe("EditDialog Component", () => {
  const mockSetShowPopup = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    global.fetch = jest.fn();
  });

  test("renders edit dialog for existing note with pre-filled data", () => {
    render(
      <AppContext.Provider value={mockContextValue as any}>
        <EditDialog note={mockNote} setShowPopup={mockSetShowPopup} />
      </AppContext.Provider>
    );

    const titleInput = screen.getByDisplayValue(mockNote.title);
    expect(titleInput).toBeInTheDocument();
  });

  test("shows error when required fields are empty", async () => {
    render(
      <AppContext.Provider value={mockContextValue as any}>
        <EditDialog note={mockNote} setShowPopup={mockSetShowPopup} />
      </AppContext.Provider>
    );

    const titleInput = screen.getByDisplayValue(mockNote.title);
    fireEvent.change(titleInput, { target: { value: "" } });

    const saveButton = screen.getByRole("button", { name: /save/i });
    fireEvent.click(saveButton);

    await waitFor(() => {
      expect(screen.getByText(/all fields are required/i)).toBeInTheDocument();
    });
  });

  test("closes dialog when close button clicked", () => {
    render(
      <AppContext.Provider value={mockContextValue as any}>
        <EditDialog note={mockNote} setShowPopup={mockSetShowPopup} />
      </AppContext.Provider>
    );

    const closeButton = screen.getByRole("button", {name: "close button"});
    fireEvent.click(closeButton);

    expect(mockSetShowPopup).toHaveBeenCalledWith(false);
  });

  test("calls fetch with PUT method when editing existing note", async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: () =>
        Promise.resolve({
          success: true,
          note: mockNote,
        }),
    });

    render(
      <AppContext.Provider value={mockContextValue as any}>
        <EditDialog note={mockNote} setShowPopup={mockSetShowPopup} />
      </AppContext.Provider>
    );

    const saveButton = screen.getByRole("button", { name: /save/i });
    fireEvent.click(saveButton);

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining(`/notes/edit/${mockNote.id}`),
        expect.objectContaining({
          method: "PUT",
        })
      );
    });
  });

  test("calls fetch with POST method when creating new note", async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: () =>
        Promise.resolve({
          success: true,
          note: mockNote,
        }),
    });

    const { container } = render(
      <AppContext.Provider value={mockContextValue as any}>
        <EditDialog note={null} setShowPopup={mockSetShowPopup} />
      </AppContext.Provider>
    );

    const titleInput = container.querySelector("[name='title']") as HTMLInputElement; 
    fireEvent.change(titleInput, { target: { value: "New Note" } });

    const editorInput = screen.getByTestId("note-editor") as HTMLInputElement;
    fireEvent.change(editorInput, { target: { value: "<p>New content</p>" } });

    const dateInput = container.querySelector("input[type='date']") as HTMLInputElement;
    fireEvent.change(dateInput, { target: { value: "2026-02-10" } });

    const saveButton = screen.getByRole("button", { name: /save/i });
    fireEvent.click(saveButton);

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining("/notes/"),
        expect.objectContaining({
          method: "POST",
        })
      );
    });
  });

  test("updates notes in context on successful save", async () => {
    const updatedNote = { ...mockNote, title: "Updated Title" };
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: () =>
        Promise.resolve({
          success: true,
          note: updatedNote,
        }),
    });

    render(
      <AppContext.Provider value={mockContextValue as any}>
        <EditDialog note={mockNote} setShowPopup={mockSetShowPopup} />
      </AppContext.Provider>
    );

    const titleInput = screen.getByDisplayValue(mockNote.title);
    fireEvent.change(titleInput, { target: { value: "Updated Title" } });

    const saveButton = screen.getByRole("button", { name: /save/i });
    fireEvent.click(saveButton);

    await waitFor(() => {
      expect(mockContextValue.setNotes).toHaveBeenCalled();
    });
  });
});
