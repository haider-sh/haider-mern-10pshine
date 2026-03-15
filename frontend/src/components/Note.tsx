import { Eye, Pencil, Trash2 } from "lucide-react";
import { compareAsc, format } from "date-fns";
import type { NoteData } from "../types.ts";
import { useState, useEffect, useContext } from "react";
import { AppContext } from "../AppContext.tsx";
import DeleteNote from "./DeleteNote.tsx";

function Note({
  note,
  setNote,
  setShowPopup,
  setShowNotePopup,
}: {
  note: NoteData;
  setNote: (state: NoteData) => void;
  setShowPopup: (state: boolean) => void;
  setShowNotePopup: (state: boolean) => void;
}) {
  const { notes, setNotes, getToken } = useContext(AppContext);

  const editNote = () => {
    setShowPopup(true);
    setNote(note);
  };

  const viewNote = () => {
    setShowNotePopup(true);
    setNote(note);
  };

  const [delPopup, setDelPopup] = useState(false);
  const [delID, setDelID] = useState<string | null>(null);

  function handleDelete(id: string) {
    setDelID(id);
    setDelPopup(true);
  }

  const deleteNote = async (id: string) => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/notes/delete/${id}`, {
        headers: {
          Authorization: `Bearer ${getToken()}`,
        },
        method: "DELETE",
      });
      const { success, message } = await response.json();

      if (!success) {
        console.log(message);
        return;
      }
      setNotes((prevNotes: NoteData[]) =>
        prevNotes.filter((note) => note.id !== id),
      );
    } catch (error) {
      console.error("Failed to delete note:", error);
    }
  };

  const calculateStatus = (due_date: string) => {
    const currDate = new Date();
    const dueDate = new Date(due_date);

    const status = compareAsc(currDate, dueDate);

    return status === 1 ? "OVERDUE" : "PENDING";
  };

  const statusText = note.is_completed ? "COMPLETED" : calculateStatus(note.due_date);

  let statusColor = "bg-green-500";

  if (statusText === "PENDING") {
    statusColor = "bg-yellow-500";
  } else if (statusText === "OVERDUE") {
    statusColor = "bg-red-500";
  }

  return (
    <div className="flex flex-col justify-between h-min max-h-[50vh] shrink-0 w-1/4 min-w-[250px] bg-(--color-bg-secondary) gap-3 p-3 rounded-[5px] hover:scale-103">
      <div className="flex justify-between items-center">
        <div className="flex text-[14px] text-(--color-text-secondary) ">
          Due: {format(note.due_date, "P")}
        </div>
        <div className={`flex rounded-full px-2 text-[12px] ${statusColor}`}>
          {statusText}
        </div>
      </div>
      <div className="flex w-full font-bold text-[20px]">
        {note.title.substr(0, 25) + (note.title.length > 25 ? "....." : "")}
      </div>
      <div
        className="flex w-full text-[14px]"
        dangerouslySetInnerHTML={{
          __html:
            note.content.substr(0, 70) +
            (note.content.length > 70 ? "....." : ""),
        }}
      ></div>
      <div className="flex w-full items-center gap-3 justify-end">
        <button aria-label="edit button" className="cursor-pointer" onClick={editNote}>
          <Pencil size="20" />
        </button>
        <button aria-label="view button" className="cursor-pointer" onClick={viewNote}>
          <Eye size="20" />
        </button>
        <button aria-label="delete button" className="cursor-pointer" onClick={() => handleDelete(note.id)}>
          <Trash2 size="20" />
        </button>
        {
          delPopup && (
            <DeleteNote
              onConfirm={
                () => {
                  if (delID) { deleteNote(delID) }
                  setDelPopup(false);
                }
              }
              onCancel={
                () => {
                  setDelPopup(false);
                }
              }
            ></DeleteNote>
          )
        }
      </div>
    </div>
  );
}

export default Note;
