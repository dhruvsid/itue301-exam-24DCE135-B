import * as React from "react";
import { useEffect,useState } from "react";
import api from "../api";
import AppointmentCard from "../components/AppointmentCard";
export default function MyAppointments(){
 const [items,setItems]=useState([]);const [error,setError]=useState("");const [loading,setLoading]=useState(true);
 async function load(){try{const r=await api.get("/appointments/my");setItems(r.data.appointments);}catch(e){setError(e.response?.data?.message||"Unable to load appointments");}finally{setLoading(false);}}
 useEffect(()=>{load();},[]);
 async function cancel(id){try{await api.patch(`/appointments/${id}/cancel`);load();}catch(e){setError(e.response?.data?.message||"Cancellation failed");}}
 return <div><p className="eyebrow">YOUR CARE TIMELINE</p><h1>My appointments</h1>{loading?<p>Loading…</p>:error?<p className="error">{error}</p>:items.length?items.map(a=><AppointmentCard key={a._id} appointment={a} onCancel={cancel}/>):<div className="empty">No appointments yet. Book your first visit.</div>}</div>;
}

