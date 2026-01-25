import { X } from "lucide-react";
import { useState } from "react";
import NoteEditor from "./NoteEditor";
import type { NoteData } from "../types";

function EditDialog({
  note,
  setShowPopup,
}: {
  note: NoteData | null,
  setShowPopup: (state: boolean) => void;
}) {
  const [title, setTitle] = useState(note ? note.title : "");
  const [content, setContent] = useState(note ? note.content : "e.g complete assignment");

  return (
    <div className="fixed inset-0 bg-white/30 z-40 w-full">
      <form className="flex flex-col gap-2 w-full">
        <div className="flex gap-4 flex-col items-start p-2 w-2/5 max-[800px]:w-9/10 flex-1 h-min absolute inset-1 bg-(--color-bg) z-50 text-(--color-text) rounded-[20px] m-auto shadow-[0_0_10px_1px_#5D5D5D]">
          <div className="flex w-full justify-between items-center">
            <div className="flex basis-1/2 max-[400px]:basis-3/4 shrink-0 gap-2 items-center">
              <button
                onClick={() => setShowPopup(false)}
                className="text-[20px] p-2 mr-2 justify-center flex rounded-full cursor-pointer hover:bg-(--color-accent-hover)"
              >
                <X />
              </button>
              <div className="font-semibold w-full flex text-[20px] max-[400px]:text-[16px] ">Add Note</div>
            </div>
            <div className="flex basis-2/3 w-full grow-0 justify-end">
              <button
                // onClick={saveProfile}
                className="text-[16px] text-(--color-bg) p-1 px-3 bg-[#fff] justify-center flex rounded-[30px] cursor-pointer hover:bg-(--color-text)"
              >
                Save
              </button>
            </div>
          </div>
          <div className="flex flex-col border-1 border-dotted border-(--color-border) w-full p-2 rounded-[5px] text-[16px] text-(--color-text-secondary) ">
            <label htmlFor="username">Title:</label>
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
            <label htmlFor="username">Content:</label>
            <NoteEditor setContent={setContent} initialValue={note!.content} />
            {/* <textarea
              className="text-[16px] text-(--color-text) h-[30vh] resize-none outline-none"
              name="content"
              value={content}
              placeholder="e.g complete assignment"
              onChange={(e) => setContent(e.target.value)}
            /> */}
          </div>
        </div>
      </form>
    </div>
  );
}

export default EditDialog;
