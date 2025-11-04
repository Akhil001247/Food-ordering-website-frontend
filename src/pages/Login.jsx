import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      navigate("/");
    } catch {}
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-2xl shadow">
      <h2 className="text-2xl font-bold mb-4">Login</h2>
      <form onSubmit={submit} className="space-y-4">
        <input className="w-full p-2 border rounded" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
        <div className="flex">
          <input type={show ? "text" : "password"} className="w-full p-2 border rounded" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
          <button type="button" onClick={() => setShow(s => !s)} className="ml-2 px-3 rounded border  bg-amber-400">{show ? "Hide" : "Show"}</button>
        </div>
        <button className="w-full py-2 bg-amber-400 rounded-full">Login</button>
      </form>
      <p className="mt-4 text-gray-900">Not a user? <Link to="/register" className="text-amber-500">Register here</Link></p>
    </div>
  );
}
