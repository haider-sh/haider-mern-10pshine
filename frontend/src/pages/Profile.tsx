import { useContext, useState } from "react";
import { AppContext } from "../AppContext";
import { CircleUserRound, LogOut, Mail, Menu } from "lucide-react";

function Profile() {
  const {
    user,
    setUser,
    saveUser,
    logUserOut,
    showSideBar,
    setShowSideBar,
    getToken,
  } = useContext(AppContext);

  const [username, setUsername] = useState(user.username);
  const [email, setEmail] = useState(user.email);
  const [currPassword, setCurrPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [changePassword, setChangePassword] = useState(false);
  const [error, setError] = useState("");

  function handleBtnClick() {
    setChangePassword(!changePassword);
    setError("");
    setCurrPassword("");
    setNewPassword("");
    setConfirmPassword("");
  }

  async function saveChanges() {
    if (
      !email ||
      !username ||
      (changePassword && !(currPassword && newPassword && confirmPassword))
    ) {
      setError("One or more fields are empty");
      return;
    }
    if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    const response = await fetch(`${import.meta.env.VITE_API_URL}/update`, {
      headers: {
        Authorization: `Bearer ${getToken()}`,
        "Content-Type": "application/json",
      },
      method: "POST",
      body: JSON.stringify({
        username,
        email,
        currPassword,
        newPassword,
        confirmPassword,
      }),
    });

    const { success, user, message } = await response.json();

    if (success) {
      setUser(user);
      saveUser(user);
    }

    setError(message);
  }

  return (
    <div className="flex flex-col justify-between w-full bg-(--color-bg) box-border p-5 gap-10 ">
      <div className="flex flex-col gap-8">
        <div className="flex gap-3 items-start w-full">
          <div
            className={`hidden max-[500px]:flex mt-2 min-[500px]:hidden`}
            onClick={() => setShowSideBar(!showSideBar)}
          >
            <Menu color="gray" size="30" />
          </div>
          <div className="flex flex-col w-full gap-5 ">
            <h1 className="m-0 text-(--color-text) font-bold text-[30px]">
              Personal Information
            </h1>
            <div className="text-(--color-text) text-[18px] font-medium ">
              Manage your profile information here.
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-8">
          <div className="flex w-full flex-wrap items-center gap-10">
            <div className="flex flex-col w-[320px] max-[920px]:w-[250px]  bg-(--color-bg-secondary) p-2 rounded-[20px] shadow-[0 2px 10px rgba(0, 0, 0, 0.2)] shadow-md ">
              <div className="flex w-full justify-between items-center p-2 ">
                <div className="font-bold text-[18px] text-(--color-text) ">
                  Username
                </div>
                <CircleUserRound size={26} color="white" />
              </div>
              <div className="flex w-full gap-4 justify-between p-2">
                <input
                  className="text-[16px] w-full text-(--color-text) outline-none border-b-1 border-dotted border-[gray]"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>
            </div>
            <div className="flex flex-col w-[320px] max-[920px]:w-[250px] bg-(--color-bg-secondary) p-2 rounded-[20px] shadow-[0 2px 10px rgba(0, 0, 0, 0.2)] shadow-md ">
              <div className="flex w-full justify-between items-center p-2 ">
                <div className="font-bold text-[18px] text-(--color-text) ">
                  Email
                </div>
                <Mail size={26} color="white" />
              </div>
              <div className="flex w-full gap-4 justify-between p-2">
                <input
                  className="text-[16px] w-full text-(--color-text) outline-none border-b-1 border-dotted border-[gray]"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>
          </div>
          <button
            aria-label="changePassword"
            onClick={handleBtnClick}
            className="rounded-[15px] w-[180px] p-2 text-(--color-text) text-[18px] bg-(--color-bg-secondary) shadow-[0 2px 10px rgba(0, 0, 0, 0.2)] shadow-sm cursor-pointer hover:text-(--color-text-secondary)"
          >
            {!changePassword ? "Change Password" : "Collapse"}
          </button>
          {changePassword && (
            <div className="flex flex-wrap gap-10 items-center">
              <div className="flex flex-col w-[280px] max-[920px]:w-[250px] bg-(--color-bg-secondary) text-(--color-text) p-2 rounded-[20px] shadow-[0 2px 10px rgba(0, 0, 0, 0.2)] shadow-md ">
                <div className="flex w-full justify-between items-center p-2">
                  <div className="font-medium text-[16px] ">
                    Current Password
                  </div>
                </div>
                <div className="flex w-full p-2">
                  <input
                    className="text-[16px] w-full outline-none border-b-1 border-dotted border-[gray]"
                    type="password"
                    value={currPassword}
                    name="currPassword"
                    onChange={(e) => setCurrPassword(e.target.value)}
                  />
                </div>
              </div>
              <div className="flex flex-col w-[280px] max-[920px]:w-[250px] text-(--color-text) text-[18px] bg-(--color-bg-secondary) p-2 rounded-[20px] shadow-[0 2px 10px rgba(0, 0, 0, 0.2)] shadow-md ">
                <div className="flex w-full justify-between items-center p-2 ">
                  <div className="font-medium text-[16px] ">New Password</div>
                </div>
                <div className="flex w-full p-2">
                  <input
                    className="text-[16px] w-full outline-none border-b-1 border-dotted border-[gray]"
                    type="password"
                    name="newPassword"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                  />
                </div>
              </div>
              <div className="flex flex-col w-[280px] max-[920px]:w-[250px] text-(--color-text) text-[18px] bg-(--color-bg-secondary) p-2 rounded-[20px] shadow-[0 2px 10px white] shadow-md ">
                <div className="flex w-full justify-between items-center p-2">
                  <div className="font-medium text-[16px] ">
                    Confirm New Password
                  </div>
                </div>
                <div className="flex w-full p-2">
                  <input
                    className="text-[16px] w-full outline-none border-b-1 border-dotted border-[gray]"
                    type="password"
                    name="confirmPassword"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                </div>
              </div>
            </div>
          )}
          <button
            aria-label="save"
            onClick={saveChanges}
            className="rounded-[15px] w-[80px] p-2 text-(--color-text) text-[18px] bg-(--color-bg-secondary) shadow-[0 2px 10px rgba(0, 0, 0, 0.2)] shadow-sm cursor-pointer hover:text-(--color-text-secondary)"
          >
            Save
          </button>
          {error && <div className="flex w-full text-[red] px-2">{error}</div>}
        </div>
      </div>
      <button
        aria-label="logout"
        onClick={logUserOut}
        className="flex items-center box-border gap-3 rounded-[15px] w-[130px] justify-self-end p-2 text-(--color-text) text-[18px] bg-(--color-bg-secondary) shadow-[0 2px 10px rgba(0, 0, 0, 0.2)] shadow-sm cursor-pointer hover:text-(--color-text-secondary)"
      >
        <LogOut />
        Log out
      </button>
    </div>
  );
}

export default Profile;
