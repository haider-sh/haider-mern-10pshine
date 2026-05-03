import { X } from "lucide-react";
import type { NoteData } from "../types";

function NoteDialog({
  note,
  setShowPopup,
}: {
  note: NoteData | null,
  setShowPopup: (state: boolean) => void;
}) {

  return (
    <div className="fixed inset-0 bg-white/30 z-40 w-full">
      <div className="flex flex-col gap-2 w-full">
        <div className="flex gap-4 flex-col items-start p-2 w-2/5 max-[800px]:w-9/10 flex-1 h-[50vh] absolute inset-1 bg-(--color-bg) z-50 text-(--color-text) rounded-[20px] m-auto shadow-[0_0_10px_1px_#5D5D5D]">
          <div className="flex w-full justify-between items-center">
            <div className="flex basis-1/2 max-[400px]:basis-3/4 shrink-0 gap-2 items-center">
              <button
                onClick={() => setShowPopup(false)}
                className="text-[20px] p-2 mr-2 justify-center flex rounded-full cursor-pointer hover:bg-(--color-accent-hover)"
              >
                <X />
              </button>
              <div className="font-semibold w-full flex text-[20px] max-[400px]:text-[16px] ">Note</div>
            </div>            
          </div>
          <div className="flex flex-col border-1 border-dotted border-(--color-border) w-full p-2 rounded-[5px] text-[16px] text-(--color-text) ">
            <div className="text-(--color-text-secondary) text-[14px] ">Title:</div>
            {note ? note.title : "Title"}
          </div>
          <div className="flex flex-col border-1 border-dotted border-(--color-border) w-full p-2 rounded-[5px] text-[16px] text-(--color-text) h-full overflow-y-auto">
            <div className="text-(--color-text-secondary) text-[14px] ">Content:</div>
            <div className="content" dangerouslySetInnerHTML={{__html: note ? note.content : "Content"}}></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NoteDialog;
