import React from "react";
import { useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();
  function submit (e) {
    e.preventDefault()
    navigate('/dashboard')
  }
  return (
    <div className="flex justify-center items-center w-screen h-screen bg-slate-400">
      <form className="p-6 rounded-2xl flex flex-col gap-3 items-center border bg-orange-100">
        <div className="flex flex-col">
          <label htmlFor="">Full Name</label>
          <input className="w-full border rounded-lg p-2" type="text" />
        </div>
        <div className="flex flex-col">
          <label htmlFor="">Email</label>
          <input className="w-full border rounded-lg p-2" type="email" />
        </div>
        <div className="flex flex-col">
          <label htmlFor="">Password</label>
          <input className="w-full border rounded-lg p-2" type="password" />
        </div>
        <button onClick={submit} className="w-full bg-yellow-400 p-2 rounded-lg" type="submit">
          Signup
        </button>
        <p>
          Already have an account? <a href="/login">Login</a>
        </p>
      </form>
    </div>
  );
}

export default Signup;
