import { useContext, useState, type MouseEvent } from "react";
import "../index.css";
import { Link, useNavigate } from "react-router-dom";
import { AppContext } from "../AppContext.tsx";
import { MonitorCheck, X } from "lucide-react";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [emailAddress, setEmailAddress] = useState("sye*****.com");
  const [showPopup, setShowPopup] = useState(false);

  const { saveJwtToken, setLoggedIn, saveUser, setUser } =
    useContext(AppContext);

  const navigate = useNavigate();

  async function handleLogin(e: MouseEvent) {
    e.preventDefault();

    if (!username || !password) {
      setError("All fields are required.");
    } else {
      setError("");
      const response = await fetch(`${import.meta.env.VITE_API_URL}/login`, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      const result = await response.json();

      if (result.success) {
        saveJwtToken(result.token!);
        saveUser(result.user!);
        setUser(result.user!);
        setLoggedIn(true);
        navigate("/");
      } else {
        setError(result.message || "Login failed");
      }
    }
  }

  const resetPassword = async () => {
    if (!username) {
      setError("Please enter a username first.");
      return;
    }
    setError("");
    const response = await fetch(`${import.meta.env.VITE_API_URL}/sendEmail`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username }),
    });

    const { success, message, email } = await response.json();

    if (success) {
      setEmailAddress(email);
      setShowPopup(true);
    } else {
      setError(message);
    }
  };

  return (
    <div className="flex bg-(--color-bg) flex-col w-full justify-between h-full items-center gap-20">
      <div className="flex bg-(--color-bg-secondary) justify-center items-center gap-5 w-full p-5 text-[30px] text-(--color-text)">
        <div className="flex justify-center">QuickNote</div>
        <img className="w-[50px] flex" src="/icon.png" alt="QuickNote icon" />
      </div>
      {showPopup && (
        <div className="fixed inset-0 bg-white/30 z-40 w-full">
          <div className="flex flex-col gap-2 w-full">
            <div className="flex gap-4 flex-col items-start p-2 w-2/5 max-[800px]:w-9/10 flex-1 h-min absolute inset-1 bg-(--color-bg) z-50 text-(--color-text) rounded-[20px] m-auto shadow-[0_0_10px_1px_#5D5D5D]">
              <div className="flex w-full justify-between items-center">
                <button
                  onClick={() => setShowPopup(false)}
                  className="text-[20px] p-2 justify-center flex rounded-full cursor-pointer hover:bg-(--color-accent-hover)"
                >
                  <X />
                </button>
              </div>
              <div className="flex gap-5 items-center flex-col w-full p-2 text-[16px] text-(--color-text) ">
                <MonitorCheck size={100} />
                An email with the reset link has been sent to your registered
                email address:
                <div className="flex justify-center ">{emailAddress}</div>
              </div>
            </div>
          </div>
        </div>
      )}
      <div className="flex flex-col text-(--color-text) items-center rounded-[50px] bg-(--color-bg-secondary) gap-10 w-2/5 max-[1048px]:w-6/10 max-[720px]:w-95/100 p-5 border-box min-[720px]:max-[1048px]:p-10">
        <h2 className="text-[34px] max-[720px]:text-[30px]">
          Log in to QuickNote
        </h2>
        <form className="flex flex-col items-center w-full gap-10 text-[20px]">
          <div className="flex w-9/10 justify-between max-[720px]:w-full items-center gap-10">
            <label htmlFor="username">Username:</label>
            <input
              className="text-[18px] border-b-1 max-[720px]:w-9/10 b-none outline-none"
              name="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              type="text"
            />
          </div>
          <div className="flex w-9/10 justify-between max-[720px]:w-full items-center gap-10">
            <label htmlFor="password">Password:</label>
            <input
              className="text-[18px] border-b-1 max-[720px]:w-9/10 b-none outline-none"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
            />
          </div>
          <div className="flex flex-col w-full items-center gap-5">
            <button
              onClick={handleLogin}
              className="b-none py-[5px] px-10 bg-(--color-button) text-(--color-button-text) cursor-pointer self-center rounded-[20px] "
            >
              Log In
            </button>
          </div>
        </form>
        <div className="flex gap-3 flex-col items-center">
          <button
            onClick={resetPassword}
            className="flex flex-col items-center cursor-pointer hover:text-(--color-text-secondary) text-[18px] "
          >
            Forgot password?
          </button>
          <div className="flex flex-col gap-2 text-[14px] items-center">
            <Link to="/signup">Don't have an account? Sign Up</Link>
          </div>
          {error && (
            <div className="flex w-full justify-center text-[red] text-[14px] ">
              {error}
            </div>
          )}
        </div>
      </div>
      <div className="flex flex-col bg-(--color-bg-secondary) text-(--color-text) gap-1 items-center w-full p-5 text-[16px]">
        <div className="text-[24px] flex justify-center">
          Copyright &copy; 2026 QuickNote
        </div>
        <a href="https://www.flaticon.com/free-icons/notes" title="notes icons">
          Notes icons created by Freepik - Flaticon
        </a>
      </div>
    </div>
  );
}

export default Login;
