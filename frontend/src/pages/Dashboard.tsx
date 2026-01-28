import { CirclePlus, CircleUserRound, Menu, Search } from "lucide-react";
import Note from "../components/Note";
import { useContext, useState } from "react";
import { AppContext } from "../AppContext";
import type { NoteData } from "../types";
import EditDialog from "../components/EditDialog";
import NoteDialog from "../components/NoteDialog";

const dummyNotes: NoteData[] = [
  {
    id: "1",
    title: "Project Planning",
    content: "Outline the main objectives and timeline for Q1",
    status: "in-progress",
    created_at: new Date("2024-01-15"),
    due_date: new Date("2024-02-01"),
    author: {
      id: "u1",
      username: "haider"
    }
  },
  {
    id: "2",
    title: "Code Review Notes",
    content: "Review pull requests and provide feedback to team members. Review pull requests and provide feedback to team members.",
    status: "pending",
    created_at: new Date("2024-01-20"),
    due_date: new Date("2024-01-25"),
    author: {
      id: "u1",
      username: "haider"
    }
  },
  {
    id: "3",
    title: "Database Schema",
    content: "Design and implement the new database schema for user management",
    status: "completed",
    created_at: new Date("2024-01-10"),
    due_date: new Date("2024-01-18"),
    author: {
      id: "u1",
      username: "haider"
    }
  }
];

function Home() {
  const { showSideBar, setShowSideBar } = useContext(AppContext);

  const [notes, setNotes] = useState<NoteData[]>(dummyNotes);
  const [note, setNote] = useState<NoteData | null>(null);
  const [showPopup, setShowPopup] = useState(false);
  const [showNotePopup, setShowNotePopup] = useState(false);

  return (
    <div className="flex flex-col items-center w-full h-full text-(--color-text) ">
      {showPopup && <EditDialog note={note} setShowPopup={setShowPopup} />}
      {showNotePopup && <NoteDialog note={note} setShowPopup={setShowNotePopup} />}
      <div className="flex items-center w-full justify-between grow-0 basis-1 p-3 bg-(--color-bg-secondary)">
        <div className="flex items-center w-8/10 gap-3">
          <div
            className={`${!showSideBar ? "max-[500px]:flex" : "hidden"} min-[500px]:hidden`}
            onClick={() => setShowSideBar(!showSideBar)}
          >
            <Menu color="gray" size="30" />
          </div>
          <Search color="gray" />
          <input
            type="text"
            className=" border-none w-full outline-none "
            placeholder="Search"
          />
        </div>
        <div className="flex gap-3">
          <CircleUserRound color="gray" />
          <div className="max-[1000px]:hidden text-[gray] font-semibold">
            haider
          </div>
        </div>
      </div>
      <div className="flex w-full h-full flex-col overflow-y-auto ">
        <div className="flex w-full p-5 justify-between">
          <div className="font-bold text-[24px]">Your Notes</div>
          <button onClick={() => setShowPopup(true)} className="flex gap-3 items-center cursor-pointer">
            <CirclePlus />
            Add new note
          </button>
        </div>
        <div className="flex w-full flex-wrap flex-1 gap-4  p-5">
          {
            notes?.map(note => (
              <Note
              note={note}
              setShowPopup={setShowPopup}
              setShowNotePopup={setShowNotePopup}
              setNote={setNote}
              />
            ))
          }
        </div>
      </div>
    </div>
  );
}

export default Home;
