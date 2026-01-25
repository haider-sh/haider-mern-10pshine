import { createContext } from "react";

export const AppContext = createContext({
  saveUser: (user: { id: string; username: string }) => undefined,
  user: { id: "", username: "" },
  setUser: (user: { id: string; username: string }) => {},
  saveJwtToken: (token: string) => undefined,
  loggedIn: false,
  setLoggedIn: (loggedIn: boolean) => {},
  logUserOut: () => {},
  notes: [],
  setNotes: (notes: []) => {},
  showSideBar: false,
  setShowSideBar: (status: boolean) => {}
});
