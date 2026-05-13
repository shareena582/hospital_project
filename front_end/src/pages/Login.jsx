import React from 'react';
import { useState } from 'react';
import { useNavigate,Link} from 'react-router-dom';

const Login = () => {
    const navigate = useNavigate();
    const [username,setUsername] = useState("");
    const [password,setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    
    const handleLogin = async () => {
      setLoading(true);
      try {
       const response = await fetch("http://127.0.0.1:8000/api/accounts/login/",{
        method:"POST",
        headers:{
            "Content-Type":"application/json",
        },
        body:JSON.stringify({username,password}),
    });
    const data = await response.json();
    console.log("Login response:",data);
    //store Token
    if(response.ok && data.access){

       localStorage.setItem("access", data.access);
       localStorage.setItem("refresh", data.refresh);
       localStorage.setItem("role", data.role);
      //  localStorage.setItem("token",JSON.stringify(data));


       //Role based navigation

       if( data.role === "doctor"){
         navigate("/doctor");
       } else if(data.role ==="patient") {
         navigate("/patient");
       } else{
         alert("Unknown role");
       }

   
    } else {
      alert(data.datail || "Invalid username or password");
      console.log(data);
    }
   }catch(error){
      console.error("Login error:",error);
      alert("something went wrong");
   }finally {
      setLoading(false);
   }
    

};
  return (
    <div>
       <h2>Login</h2>

       <input
          type="text"
          placeholder='Username'
          onChange={(e) => setUsername(e.target.value)}
       />

       <input 
          type="password"
          placeholder='Password'
          onChange={(e) => setPassword(e.target.value)}
       />

       <button onClick={handleLogin}> {loading ? "Loading..." : "Login"}
       </button>

        <p>
          Don't have an account?
          <Link to="/register"> Register</Link>
        </p>
    </div>
  );
}

export default Login;
