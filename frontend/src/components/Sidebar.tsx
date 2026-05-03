import { Link } from "react-router-dom";
import { Menu, NotebookTabs, UserRound } from "lucide-react";
import { useContext } from "react";
import { AppContext } from "../AppContext";

function Sidebar() {
  const { showSideBar, setShowSideBar } = useContext(AppContext);
  return (
    <>
      <div
        className={`flex flex-col flex-1 max-[500px]:h-full max-[500px]:absolute max-[500px]:z-50 max-[500px]:transition-transform max-[500px]:duration-300 max-[500px]:ease-in-out ${showSideBar ? "max-[500px]:translate-x-0" : "max-[500px]:-translate-x-full"} basis-1/4 bg-(--color-bg-secondary) border-r-1 border-dotted border-(--color-border)`}
      >
        <div className="flex justify-center items-center gap-3 w-full p-5 text-[26px] text-(--color-text)">
          <div className="flex justify-center">QuickNote</div>
          <img className="w-[30px] flex" src="/icon.png" alt="QuickNote icon" />
          <button
            className={`${showSideBar ? "max-[500px]:flex" : "hidden"}`}
            aria-label="menu button"
            onClick={() => setShowSideBar(!showSideBar)}
          >
            <Menu color="gray" size="30" />
          </button>
        </div>
        <div className="w-full h-[1px] bg-(--color-border) "></div>
        <div className="flex flex-col items-center">
          <Link
            to={"/"}
            className="flex cursor-pointer hover:text-(--color-text-secondary) justify-between text-[22px] text-(--color-text) items-center gap-3 p-3"
          >
            <NotebookTabs />
            Dashboard
          </Link>
          <Link
            to={"/profile"}
            className="flex cursor-pointer hover:text-(--color-text-secondary) justify-between text-[22px] text-(--color-text) items-center gap-3 p-3"
          >
            <UserRound />
            Profile
          </Link>
        </div>
      </div>
    </>
  );
}

export default Sidebar;
