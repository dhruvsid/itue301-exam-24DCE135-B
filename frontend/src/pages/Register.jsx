import * as React from "react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";
export default function Register(){
 const [form,setForm]=useState({name:"",email:"",password:"",phone:""});const [error,setError]=useState("");const nav=useNavigate();
 const change=e=>setForm({...form,[e.target.name]:e.target.value});
 async function submit(e){e.preventDefault();setError("");try{await api.post("/auth/register",form);nav("/login");}catch(err){setError(err.response?.data?.message||"Registration failed");}}
 return <section className="form-card"><p className="eyebrow">PATIENT REGISTRATION</p><h1>Create your account</h1><form onSubmit={submit}>{[["name","Full name","text"],["email","Email","email"],["phone","10-digit phone","tel"],["password","Password","password"]].map(([name,label,type])=><label key={name}>{label}<input name={name} type={type} required value={form[name]} onChange={change}/></label>)}{error&&<p className="error">{error}</p>}<button>Create account</button></form><p>Already registered? <Link to="/login">Sign in</Link></p></section>;
}

