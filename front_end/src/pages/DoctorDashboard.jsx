 import React from 'react'
import { useEffect,useState } from 'react'
import { data } from 'react-router-dom';

const DoctorDashboard = () => {
  const [appointments,setAppointments] = useState([]);

  // useEffect(() => {
  //   fetch("http://127.0.0.1:8000/api/doctor-appointments/",{
  //     method: "GET",
  //     headers: {
  //       "Authorization":"Bearer "+ localStorage.getItem("token"), 
  //     },
  //   })
  //   .then((res) => res.json())
  //   .then((data) => {
  //     console.log(data);
  //     setAppointments(data);
  //   });
  // },[]);
  useEffect(() => {
  fetch("http://127.0.0.1:8000/api/accounts/doctor-appointments/", {
    method: "GET",
    headers: {
      "Authorization": "Bearer " + localStorage.getItem("access"),
    },
  })
    .then((res) => {
      if (!res.ok) {
        throw new Error("Failed to fetch appointments");
      }
      return res.json();
    })
    .then((data) => {
      console.log(data);
      setAppointments(data);
    })
    .catch((err) => {
      console.error(err);
    });
}, []);


const updateStatus = async (id) =>{
  const token = localStorage.getItem("access");
  const response = await fetch(`http://127.0.0.1:8000/api/accounts/update-status/${id}/`,
    {
      method: "PATCH",
      headers: {
        "Content-Type":"application/json",
        "Authorization":"Bearer " + token,
      },
      body: JSON.stringify({

        status:"completed",
    })
    }
  )

  const data = await response.json();
  console.log(data);
  window.location.reload();
};
  return (
    <div>
      <h2>doctor dashboard</h2>
      {appointments.map((app) => (
        <div key={app.id}>
          <p>Patient: {app.patient_name}</p>
          <p>Date: {app.date}</p>
          <p>Time: {app.time}</p>
          <p>Description: {app.description}</p>
          <p>Status: {app.status}</p>
          <button onClick={() => updateStatus(app.id)}>
             Mark as Completed
          </button>
          <hr />
        </div>
      ))}
    </div>
    
  );
}
export default DoctorDashboard

