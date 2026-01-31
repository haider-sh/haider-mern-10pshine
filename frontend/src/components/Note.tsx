import { Eye, Pencil, Trash2 } from "lucide-react";
import { format } from "date-fns";
import type { NoteData } from "../types.ts";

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
  const editNote = () => {
    setShowPopup(true);
    setNote(note);
  };

  const viewNote = () => {
    setShowNotePopup(true);
    setNote(note);
  };
  return (
    <div className="flex flex-col justify-between h-min max-h-[50vh] shrink-0 w-1/4 min-w-[250px] bg-(--color-bg-secondary) gap-3 p-3 rounded-[5px]">
      <div className="flex justify-between items-center">
        <div className="flex text-[14px] text-(--color-text-secondary) ">
          {format(note.due_date, "Pp")}
        </div>
        <div className="flex rounded-full px-2 text-[12px] bg-[green] ">
          {note.status}
        </div>
      </div>
      <div className="flex w-full font-bold text-[20px]">
        {note.title.substr(0, 20)+ (note.title.length > 20 ? "....." : "")}
      </div>
      <div className="flex w-full text-[16px]">
        {note.content.substr(0, 70) + (note.content.length > 70 ? "....." : "")}
      </div>
      <div className="flex w-full items-center gap-3 justify-end">
        <div className="cursor-pointer" onClick={editNote}>
          <Pencil size="20" />
        </div>
        <div className="cursor-pointer" onClick={viewNote}>
          <Eye size="20" />
        </div>
        <div className="cursor-pointer">
          <Trash2 size="20" />
        </div>
      </div>
    </div>
  );
}

export default Note;
