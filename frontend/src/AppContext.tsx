import { createContext } from "react";
import type { NoteData } from "./types";

type AppContextValue = {
  saveUser: (user: { id: string; username: string }) => void;
  user: { id: string; username: string };
  setUser: (user: { id: string; username: string }) => void;
  saveJwtToken: (token: string) => void;
  loggedIn: boolean;
  setLoggedIn: (loggedIn: boolean) => void;
  logUserOut: () => void;
  notes: NoteData[];
  setNotes: React.Dispatch<React.SetStateAction<NoteData[]>>;
  showSideBar: boolean;
  setShowSideBar: (status: boolean) => void;
  getToken: () => string | null;
};

export const AppContext = createContext<AppContextValue>({
  saveUser: () => undefined,
  user: { id: "", username: "" },
  setUser: () => {},
  saveJwtToken: () => undefined,
  loggedIn: false,
  setLoggedIn: () => {},
  logUserOut: () => {},
  notes: [],
  setNotes: () => {},
  showSideBar: false,
  setShowSideBar: () => {},
  getToken: () => undefined,
});
