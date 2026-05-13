import {useEffect,useState} from 'react'
import { Prev } from 'react-bootstrap/esm/PageItem';
import { data } from 'react-router-dom';

const PatientDashboard = () => {

  const [appointments,setAppointments] = useState([]);
  const [doctor,setDoctor] = useState("");
  const [date,setDate] = useState("");
  const [time,setTime] = useState("");
  const [description,setDescription] = useState("");
  const [doctors,setDoctors] = useState([]);

  useEffect(() => {
    // const storedData = JSON.parse(localStorage.getItem("token"));
    // const token = storedData?.access;
    const token = localStorage.getItem("access");
    
     
  if (!token) {
    console.log("No token found");
    return;
  }

    fetch("http://127.0.0.1:8000/api/accounts/patient-appointments/", {
      method: "GET",
      headers: {
        "Authorization": "Bearer " + token,
      
      }
    })
  
    .then((res) => res.json())
    .then((data) => {
      console.log(data);
      setAppointments(data);

          })
    .catch((err) => console.error("Appointments error:", err));


      fetch("http://127.0.0.1:8000/api/accounts/doctors/",{


        method: "GET",
        headers: {
          "Authorization": "Bearer " + token,
        },

      })
      .then((res) => res.json())
      .then((data) => {
        console.log("Doctors:",data);
        setDoctors(data);
      })
    
     .catch((err) => console.error("Doctors error:", err))
    }, []);


  const bookAppointment = async () => {

    // const storedData = JSON.parse(localStorage.getItem("token"));
    // const token = storedData?.access;
    const token = localStorage.getItem("access");
    
         if (!token) {
           alert("Please login first");
           return;
           }
   try{
    const response = await fetch("http://127.0.0.1:8000/api/accounts/my-appointments/",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer " + token,
      },
      body:JSON.stringify({
        doctor,
        date,
        time,
        description,
      }),
    }
    );
    const data = await response.json();
    console.log(data);

       if (!doctor || !date || !time || !description) {
      alert("Please fill all fields");
      return;
   }


      if (response.ok) {
    alert("Appointment booked");

    setAppointments((Prev) => [...Prev,data]);
  } else {
    alert(data?.detail || "Error booking appointment");
  }
} catch (error){
  console.error("Booking error:",error);
  alert("something went wrong");
}
  };
    
    // alert("Appointment booked");
    // window.location.reload();
    // setAppointments((prev) => [...prev, data]);
  

  return (
    <div>
      <h2>patient dashboard</h2>
       {
        appointments.length === 0 &&(
          <p>No appointments booked</p>
        )}
          {appointments.length > 0 &&
            appointments.map((app) => (
            <div key={app.id}>
              <p>Doctor: {app.doctor_name}</p>
              <p>Date: {app.date}</p>
              <p>Status: {app.status}</p>
              <hr />
              </div>
          ))
      
       }
       <h3>Book Appointment</h3>

       {/* <input placeholder="Doctor ID" onChange={(e) => setDoctor(e.target.value)}/> */}
       <select onChange={(e) => setDoctor(e.target.value)}>
          <option value="">Select Doctor</option>
          {Array.isArray(doctors) &&
            doctors.map((doc) => (
              <option key={doc.id} value={doc.id}>
                {doc.username}
              </option>
            ))
          }
       </select>
       <input type="date" onChange={(e) => setDate(e.target.value)}/>
       <input type='time' onChange={(e) => setTime(e.target.value)}/>
       <input placeholder='Description' onChange={(e) => setDescription(e.target.value)}/>

       <button onClick={bookAppointment}>Book Appointment</button>
    </div>
  );
}

export default PatientDashboard;
