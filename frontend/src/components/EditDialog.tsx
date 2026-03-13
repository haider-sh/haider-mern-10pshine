import { Check, X } from "lucide-react";
import { useContext, useState, type MouseEvent } from "react";
import NoteEditor from "./NoteEditor";
import type { NoteData } from "../types";
import { AppContext } from "../AppContext";

function EditDialog({
  note,
  setShowPopup,
}: {
  note: NoteData | null;
  setShowPopup: (state: boolean) => void;
}) {
  const { notes, setNotes, getToken } = useContext(AppContext);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [title, setTitle] = useState(note ? note.title : "");
  const [content, setContent] = useState(
    note ? note.content : "e.g complete assignment",
  );

  const [date, setDate] = useState(note ? note.due_date : "");
  const [status, setStatus] = useState(note ? note.is_completed : false);

  const saveNote = async (e: MouseEvent) => {
    try {
      e.preventDefault();
      if (!title || !content || !date) {
        setError("All fields are required.");
        return;
      }
      setLoading(true);
      let fetchStr = `${import.meta.env.VITE_API_URL}/notes/`;
      let body: {
        note: {
          title: string;
          content: string;
          complete_by: Date;
          is_completed?: boolean;
        };
      } = { note: { title, content, complete_by: new Date(date) } };

      if (note) {
        fetchStr = `${import.meta.env.VITE_API_URL}/notes/edit/${note.id}`;
        body = { note: { ...body.note, is_completed: status } };
      }

      const response = await fetch(fetchStr, {
        headers: {
          Authorization: `Bearer ${getToken()}`,
          "Content-Type": "application/json",
        },
        method: note ? "PUT" : "POST",
        body: JSON.stringify(body),
      });
      const { note: newNote, success, message } = await response.json();

      if (!success) {
        console.log(message);
        setLoading(false);
        return;
      }

      if (!note) setNotes([newNote, ...notes]);
      else
        setNotes((prevNotes: NoteData[]) =>
          prevNotes.map((prevNote) => {
            if (prevNote.id === note.id) {
              return newNote;
            } else return prevNote;
          }),
        );
      setLoading(false);
      setShowPopup(false);
    } catch (error) {
      console.error("Failed to add note:", error);
    }
  };

  const formatDateToYYYYMMDD = (dateString: string): string => {
    if (!dateString) return "";
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  return (
    <div className="fixed inset-0 bg-white/30 z-40 w-full">
      <form className="flex flex-col gap-2 w-full">
        <div className="flex gap-4 flex-col items-start p-2 w-2/5 max-[800px]:w-9/10 flex-1 h-[90vh] overflow-y-auto absolute inset-1 bg-(--color-bg) z-50 text-(--color-text) rounded-[20px] m-auto shadow-[0_0_10px_1px_#5D5D5D]">
          <div className="flex w-full justify-between items-center">
            <div className="flex basis-1/2 max-[400px]:basis-3/4 shrink-0 gap-2 items-center">
              <button
                aria-label="close button"
                onClick={() => setShowPopup(false)}
                className="text-[20px] p-2 mr-2 justify-center flex rounded-full cursor-pointer hover:bg-(--color-accent-hover)"
              >
                <X />
              </button>
              <div className="font-semibold w-full flex text-[20px] max-[400px]:text-[16px] ">
                Add Note
              </div>
            </div>
            <div className="flex basis-2/3 w-full grow-0 justify-end">
              <button
                onClick={saveNote}
                className="text-[16px] text-(--color-bg) p-1 px-3 bg-[#fff] justify-center flex rounded-[30px] cursor-pointer hover:bg-(--color-text)"
              >
                {loading ? "Saving..." : "Save"}
              </button>
            </div>
          </div>
          <div className="flex flex-col border-1 border-dotted border-(--color-border) w-full p-2 rounded-[5px] text-[16px] text-(--color-text-secondary) ">
            <label htmlFor="title">Title:</label>
            <input
              className="text-[15px] text-(--color-text) outline-none"
              name="title"
              value={title}
              placeholder="e.g uni tasks"
              onChange={(e) => setTitle(e.target.value)}
              type="text"
            />
          </div>
          <div className="flex flex-col border-1 border-dotted border-(--color-border) w-full p-2 rounded-[5px] text-[16px] text-(--color-text-secondary) ">
            <label>Content:</label>
            <NoteEditor setContent={setContent} content={content} />
          </div>
          <div className="flex flex-col border-1 border-dotted border-(--color-border) w-full p-2 rounded-[5px] text-[16px] text-(--color-text-secondary) ">
            <label htmlFor="date">Due Date:</label>
            <input
              className="text-[15px] text-(--color-text) outline-none"
              name="date"
              value={formatDateToYYYYMMDD(date)}
              onChange={(e) => setDate(e.target.value)}
              type="date"
            />
          </div>
          {note && (
            <button
              onClick={(e) => {
                e.preventDefault();
                setStatus(!status);
              }}
              className="flex gap-2 items-center cursor-pointer hover:bg-(--color-accent-hover) p-2 px-3 text-(--color-text) bg-(--color-bg-secondary) rounded-[10px] "
            >
              {status ? <Check /> : <X />}
              {status ? "Completed" : "Not completed"}
            </button>
          )}
          {error && (
            <div className="flex w-full text-[16px] text-[red] justify-center ">
              {error}
            </div>
          )}
        </div>
      </form>
    </div>
  );
}

export default EditDialog;
