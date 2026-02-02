import routes from "./routes.tsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { AppContext } from "./AppContext.tsx";
import { useState } from "react";
import type { NoteData } from "./types.ts";

function AppProvider() {
  const router = createBrowserRouter(routes);

  const [showSideBar, setShowSideBar] = useState(false);
  const [loggedIn, setLoggedIn] = useState(Boolean(getToken()));
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")!));
  const [notes, setNotes] = useState<NoteData[]>([]);

  function saveJwtToken(token: string): undefined {
    localStorage.setItem("token", token);
  }

  function saveUser(user: { username: string; id: string }): undefined {
    localStorage.setItem("user", JSON.stringify(user));
  }

  function getToken() {
    return localStorage.getItem("token");
  }

  async function logUserOut() {
    setLoggedIn(false);
    setUser(null);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  }

  return (
    <AppContext.Provider
      value={{
        saveUser,
        user,
        setUser,
        saveJwtToken,
        getToken,
        loggedIn,
        setLoggedIn,
        logUserOut,
        notes,
        setNotes,
        showSideBar,
        setShowSideBar,
      }}
    >
      <RouterProvider router={router} />
    </AppContext.Provider>
  );
}

export default AppProvider;
