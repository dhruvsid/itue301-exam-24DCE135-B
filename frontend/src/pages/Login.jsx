import * as React from "react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";
import { useAuth } from "../AuthContext";
export default function Login() {
  const [email,setEmail]=useState(""); const [password,setPassword]=useState(""); const [error,setError]=useState("");
  const {login}=useAuth(); const navigate=useNavigate();
  async function submit(e){e.preventDefault();setError("");try{const {data}=await api.post("/auth/login",{email,password});login(data);navigate("/");}catch(err){setError(err.response?.data?.message||"Login failed");}}
  return <section className="form-card"><p className="eyebrow">WELCOME BACK</p><h1>Sign in to MediSlot</h1><form onSubmit={submit}><label>Email<input type="email" required value={email} onChange={e=>setEmail(e.target.value)}/></label><label>Password<input type="password" required value={password} onChange={e=>setPassword(e.target.value)}/></label>{error&&<p className="error">{error}</p>}<button>Sign in</button></form><p>New here? <Link to="/register">Create an account</Link></p></section>;
}

