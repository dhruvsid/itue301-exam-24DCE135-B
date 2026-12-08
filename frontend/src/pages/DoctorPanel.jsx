import * as React from "react";
import { useEffect,useState } from "react";
import api from "../api";
export default function DoctorPanel(){
 const [items,setItems]=useState([]);const [status,setStatus]=useState({});const [message,setMessage]=useState("");
 async function load(){try{const r=await api.get("/appointments/doctor");setItems(r.data.appointments||[]);}catch{setMessage("Doctor panel endpoint is not enabled for listing in this starter. Use Thunder Client to test PATCH /appointments/:id/status.");}}
 useEffect(()=>{load();},[]);
 async function update(id){try{await api.patch(`/appointments/${id}/status`,{status:status[id]});setMessage("Appointment status updated");load();}catch(e){setMessage(e.response?.data?.message||"Update failed");}}
 return <div><p className="eyebrow">CLINIC WORKSPACE</p><h1>Doctor panel</h1><p>{message}</p>{items.map(a=><article className="appointment" key={a._id}><div><b>{a.appointmentNo}</b><p>{a.status}</p></div><div><select onChange={e=>setStatus({...status,[a._id]:e.target.value})}><option value="">Next status</option><option>checked-in</option><option>in-consultation</option><option>completed</option></select><button onClick={()=>update(a._id)}>Update</button></div></article>)}</div>;
}

