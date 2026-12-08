import * as React from "react";
export default function AppointmentCard({ appointment, onCancel }) {
  const doctor = appointment.doctorId || {};
  return <article className="appointment">
    <div><h3>{doctor.name || "Doctor"}</h3><p>{doctor.specialization || "Clinic appointment"}</p>
      <p>{new Date(appointment.date).toLocaleDateString()} · {appointment.timeSlot}</p>
      <p>{appointment.visitType === "video" ? "Video consultation" : "In-person visit"} {appointment.visitType === "video" && <span className="tag">VIDEO</span>}</p>
      <p>Fee: ₹{appointment.fee} · #{appointment.appointmentNo}</p></div>
    <div className="right"><span className={`badge ${appointment.status}`}>{appointment.status}</span>
      {appointment.status === "booked" && <button className="danger" onClick={() => onCancel(appointment._id)}>Cancel</button>}</div>
  </article>;
}

