import { useState, type MouseEvent } from "react";
import { useNavigate } from "react-router-dom";

function Signup() {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  async function handleSubmit(e: MouseEvent) {
    e.preventDefault();

    if (!email || !username || !password || !confirmPassword) {
      setError("All fields are required.");
    } else if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email)) {
      setError("Please enter a valid email address.");
    } else if (password !== confirmPassword) {
      setError("Passwords do not match.");
    } else {
      setError("");
      const response = await fetch(`${import.meta.env.VITE_API_URL}/signup`, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      const result = await response.json();

      if (result.success) {
        navigate("/login");
      } else {
        setError(result.message);
      }
    }
  }

  return (
    <div className="flex flex-col bg-(--color-bg) w-full justify-between h-min items-center gap-20">
      <div className="flex bg-(--color-bg-secondary) justify-center items-center gap-5 w-full p-5 text-[30px] text-(--color-text)">
        <div className="flex justify-center">QuickNote</div>
        <img className="w-[50px] flex" src="/icon.png" alt="QuickNote icon" />
      </div>
      <div className="flex flex-col text-(--color-text) items-center rounded-[50px] box-border bg-(--color-bg-secondary) max-[720px]:w-95/100  max-[1048px]:w-6/10 gap-10 w-2/5 p-5 min-[720px]:max-[1048px]:p-10">
        <h2 className="text-[34px] max-[720px]:text-[30px]">
          Sign up for QuickNote
        </h2>
        <form className="flex flex-col items-center w-full gap-10 text-[20px]">
          <div className="flex w-9/10 justify-between max-[720px]:w-full items-center gap-10">
            <label htmlFor="username">Email:</label>
            <input
              className="text-[18px] border-b-1 max-[720px]:w-9/10 b-none outline-none"
              name="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="flex w-9/10 justify-between max-[720px]:w-full items-center gap-10">
            <label htmlFor="username">Username:</label>
            <input
              className="text-[18px] border-b-1 max-[720px]:w-9/10 b-none outline-none"
              name="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <div className="flex w-9/10 justify-between max-[720px]:w-full items-center gap-10">
            <label htmlFor="password">Password:</label>
            <input
              className="text-[18px] border-b-1 max-[720px]:w-9/10 b-none outline-none"
              name="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <div className="flex w-9/10 justify-between max-[720px]:w-full items-center gap-10">
            <label htmlFor="confirmpassword">Confirm Password:</label>
            <input
              className="text-[18px] border-b-1 max-[720px]:w-9/10 b-none outline-none"
              name="confirmpassword"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>
          <button
            aria-label="create account"
            onClick={handleSubmit}
            className="b-none py-[5px] px-3 cursor-pointer bg-(--color-button) text-(--color-button-text) self-center rounded-[20px]"
          >
            Create Account
          </button>
        </form>
        {error && (
          <div className="flex w-full justify-center text-[red]   ">
            {error}
          </div>
        )}
      </div>
      <div className="flex flex-col bg-(--color-bg-secondary) gap-1 items-center text-(--color-text) w-full p-5 text-[16px]">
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

export default Signup;
