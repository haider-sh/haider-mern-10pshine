import { CirclePlus, CircleUserRound, Menu, Search } from "lucide-react";
import Note from "../components/Note";
import { useContext, useState, useRef, type KeyboardEvent } from "react";
import { AppContext } from "../AppContext";
import type { NoteData } from "../types";
import EditDialog from "../components/EditDialog";
import NoteDialog from "../components/NoteDialog";
import { useEffect } from "react";

function Home() {
  const {
    user,
    notes,
    setNotes,
    showSideBar,
    setShowSideBar,
    getToken,
    logUserOut,
  } = useContext(AppContext);

  const [note, setNote] = useState<NoteData | null>(null);
  const [showPopup, setShowPopup] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [showNotePopup, setShowNotePopup] = useState(false);
  const [showButton, setShowButton] = useState(false);

  const logOutRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    function handleLogout(event: MouseEvent) {
      if (logOutRef.current && !logOutRef.current.contains(event.target as Node)) {
        setShowButton(false);
      }
    }
    document.addEventListener("mousedown", handleLogout);
    return (() => {
      document.removeEventListener("mousedown", handleLogout);
    })
  }, []);

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/notes`, {
          headers: {
            Authorization: `Bearer ${getToken()}`,
          },
        });
        const { notes, success, message } = await response.json();

        if (!success) {
          setError(message);
          return;
        }
        setNotes(notes);
        setError("");
      } catch (error) {
        console.error("Failed to fetch notes:", error);
      }
    };

    fetchNotes();
  }, []);

  const searchNotes = async (e: KeyboardEvent) => {
    try {
      if (e.code !== "Enter") {
        return;
      }

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/notes?search=${search}`,
        {
          headers: {
            Authorization: `Bearer ${getToken()}`,
          },
        },
      );
      const { notes, success, message } = await response.json();

      if (!success) {
        setError(message);
        return;
      }
      setNotes(notes);
      setError("");
    } catch (error) {
      console.error("Failed to fetch notes:", error);
    }
  };

  const inputRef = useRef<HTMLInputElement>(null);
  function handleClick() {
    inputRef.current?.focus();
  }

  return (
    <div className="flex flex-col items-center w-full h-full text-(--color-text) ">
      {showPopup && <EditDialog note={note} setShowPopup={setShowPopup} />}
      {showNotePopup && (
        <NoteDialog note={note} setShowPopup={setShowNotePopup} />
      )}
      <div className="flex items-center w-full justify-between grow-0 basis-1 p-3 bg-(--color-bg-secondary)">
        <div className="flex items-center w-8/10 gap-3">
          <div
            className={`hidden max-[500px]:flex mt-2 min-[500px]:hidden`}
            onClick={() => setShowSideBar(!showSideBar)}
          >
            <Menu color="gray" size="30" />
          </div>
          <button onClick={handleClick} className="cursor-pointer">
            <Search color="gray" />
          </button>
          <input
            type="text"
            className=" border-none w-full outline-none "
            placeholder="Search"
            onChange={(e) => setSearch(e.target.value)}
            onKeyUp={searchNotes}
            ref={inputRef}
          />
        </div>
        <button
          onClick={() => setShowButton(!showButton)}
          className="flex gap-3 cursor-pointer"
        >
          <CircleUserRound color="gray" />
          <div className="max-[1000px]:hidden text-[gray] font-semibold">
            {user.username}
          </div>
        </button>
        <div ref={logOutRef}>
          {showButton && (
            <button
              onClick={logUserOut}
              className="flex justify-center w-[120px] border-1 border-(--color-border) text-(--color-text) absolute top-12 bg-(--color-bg-secondary) hover:bg-(--color-accent-hover) cursor-pointer p-3 right-1"
            >
              Log out
            </button>
          )}
        </div>
      </div>
      <div className="flex w-full h-full flex-col overflow-y-auto ">
        <div className="flex w-full p-5 justify-between">
          <div className="font-bold text-[24px]">Your Notes</div>
          <button
            aria-label="create note"
            onClick={() => {
              setNote(null);
              setShowPopup(true);
            }}
            className="flex gap-3 items-center cursor-pointer"
          >
            <CirclePlus />
            Add new note
          </button>
        </div>
        <div className="flex w-full flex-wrap flex-1 gap-4  p-5">
          {error && (
            <div className="flex w-full text-[18px] font-bold text-(--color-text)">
              {error}
            </div>
          )}
          {!error &&
            notes?.map((note) => (
              <Note
                key={note.id}
                note={note}
                setShowPopup={setShowPopup}
                setShowNotePopup={setShowNotePopup}
                setNote={setNote}
              />
            ))}
        </div>
      </div>
    </div>
  );
}

export default Home;
