import { useState, type MouseEvent } from "react";
import "../index.css";
import { useNavigate, useSearchParams } from "react-router-dom";

function PasswordReset() {
  const [params] = useSearchParams();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const resetPassword = async (e: MouseEvent) => {
    try {
      e.preventDefault();
      if (!password || !confirmPassword) {
        setError("All fields are required.");
        return;
      } else if (password !== confirmPassword) {
        setError("Passwords do not match.");
      } else {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/resetPassword`,
          {
            method: "POST",
            headers: {
              Accept: "application/json",
              "Content-Type": "application/json",
              Authorization: `Bearer ${params.get("token")}`,
            },
            body: JSON.stringify({ newPassword: password }),
          },
        );

        const { success, message } = await response.json();

        if (success) {
          navigate("/login");
        } else {
          setError(message);
        }
      }
    } catch (error) {
      setError(
        "Password couldn't be changed, the link might be expired. Please try again.",
      );
    }
  };

  return (
    <div className="flex bg-(--color-bg) flex-col w-full justify-between h-full items-center gap-20">
      <div className="flex bg-(--color-bg-secondary) justify-center items-center gap-5 w-full p-5 text-[30px] text-(--color-text)">
        <div className="flex justify-center">QuickNote</div>
        <img className="w-[50px] flex" src="/icon.png" alt="QuickNote icon" />
      </div>
      <div className="flex flex-col text-(--color-text) items-center rounded-[50px] bg-(--color-bg-secondary) gap-10 w-2/5 max-[1048px]:w-6/10 max-[720px]:w-95/100 p-5 border-box min-[720px]:max-[1048px]:p-10">
        <h2 className="text-[30px]">
          Reset your Quicknote Password
        </h2>
        <form className="flex flex-col items-center w-full gap-10 text-[20px]">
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
          <div className="flex w-9/10 justify-between max-[720px]:w-full items-center gap-10">
            <label htmlFor="confirmpassword">Confirm Password:</label>
            <input
              className="text-[18px] border-b-1 max-[720px]:w-9/10 b-none outline-none"
              name="confirmpassword"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              type="password"
            />
          </div>
          <div className="flex flex-col w-full items-center gap-5">
            <button
              onClick={resetPassword}
              className="b-none py-[5px] px-10 bg-(--color-button) text-(--color-button-text) cursor-pointer self-center rounded-[20px] "
            >
              Reset Password
            </button>
          </div>
        </form>
        {error && (
          <div className="flex w-full justify-center text-[red] text-[14px] ">
            {error}
          </div>
        )}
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

export default PasswordReset;
