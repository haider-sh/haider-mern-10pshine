import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import NoteDialog from "../../src/components/NoteDialog";
import type { NoteData } from "../../src/types";

const mockNote: NoteData = {
  id: "note-1",
  title: "Test Note",
  content: "<p>Test content with <strong>HTML</strong></p>",
  is_completed: false,
  created_at: "2026-02-07T00:00:00Z",
  due_date: "2026-02-10T00:00:00Z",
  author: {
    id: "1",
    username: "testuser",
  },
};

describe("NoteDialog Component", () => {
  const mockSetShowPopup = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renders note dialog with title and content", () => {
    render(<NoteDialog note={mockNote} setShowPopup={mockSetShowPopup} />);

    expect(screen.getByText("Note")).toBeInTheDocument();
    expect(screen.getByText("Title:")).toBeInTheDocument();
    expect(screen.getByText("Content:")).toBeInTheDocument();
  });

  test("displays note title", () => {
    render(<NoteDialog note={mockNote} setShowPopup={mockSetShowPopup} />);

    expect(screen.getByText(mockNote.title)).toBeInTheDocument();
  });

  test("displays note content with HTML preserved", () => {
    const { container } = render(
      <NoteDialog note={mockNote} setShowPopup={mockSetShowPopup} />
    );

    // Check that HTML content is rendered
    const contentDiv = container.querySelector('[class*="content"]');
    expect(contentDiv?.innerHTML).toContain(mockNote.content);
  });

  test("closes dialog when close button clicked", () => {
    render(<NoteDialog note={mockNote} setShowPopup={mockSetShowPopup} />);

    const closeButton = screen.getByRole("button");
    fireEvent.click(closeButton);

    expect(mockSetShowPopup).toHaveBeenCalledWith(false);
  });

  test("renders with null note gracefully", () => {
    render(<NoteDialog note={null} setShowPopup={mockSetShowPopup} />);

    expect(screen.getByText("Note")).toBeInTheDocument();
  });

  test("has correct styling classes for modal", () => {
    const { container } = render(
      <NoteDialog note={mockNote} setShowPopup={mockSetShowPopup} />
    );

    const backdrop = container.firstChild;
    expect(backdrop).toHaveClass("fixed", "inset-0", "bg-white/30", "z-40");
  });

  test("modal is scrollable for long content", () => {
    const longNote = {
      ...mockNote,
      content:
        "<p>Very long content " + "that continues ".repeat(50) + "for testing scrolling</p>",
    };

    const { container } = render(
      <NoteDialog note={longNote} setShowPopup={mockSetShowPopup} />
    );

    const contentDiv = container.querySelector('[class*="overflow-y-auto"]');
    expect(contentDiv).toBeInTheDocument();
  });
});
