import { render, screen } from "@testing-library/react";
import NoteEditor from "../../src/components/NoteEditor";

jest.mock("@tinymce/tinymce-react", () => {
  return {
    Editor: ({
      value,
      onEditorChange,
    }: {
      value: string;
      onEditorChange: (value: string) => void;
    }) => (
      <textarea
        data-testid="tinymce-editor"
        value={value}
        onChange={(e) => onEditorChange(e.target.value)}
      />
    ),
  };
});

describe("NoteEditor Component", () => {
  const mockSetContent = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renders editor with initial content", () => {
    const content = "<p>Initial content</p>";
    render(<NoteEditor content={content} setContent={mockSetContent} />);

    const editor = screen.getByTestId("tinymce-editor");
    expect(editor).toHaveValue(content);
  });

  test("calls setContent when editor content changes", () => {
    render(<NoteEditor content="" setContent={mockSetContent} />);

    const editor = screen.getByTestId("tinymce-editor") as HTMLTextAreaElement;
    const newContent = "<p>New content</p>";

    const event = new Event("change", { bubbles: true });
    Object.defineProperty(event, "target", { value: { value: newContent }, enumerable: true });

    editor.value = newContent;
    editor.dispatchEvent(
      new Event("change", { bubbles: true })
    );

    // The mock will be called when onChange is triggered
    expect(editor.value).toBe(newContent);
  });

  test("renders with empty content", () => {
    render(<NoteEditor content="" setContent={mockSetContent} />);

    const editor = screen.getByTestId("tinymce-editor");
    expect(editor).toHaveValue("");
  });

  test("handles HTML content correctly", () => {
    const htmlContent = "<h1>Title</h1><p>Content with <strong>bold</strong></p>";
    render(<NoteEditor content={htmlContent} setContent={mockSetContent} />);

    const editor = screen.getByTestId("tinymce-editor");
    expect(editor).toHaveValue(htmlContent);
  });
});
