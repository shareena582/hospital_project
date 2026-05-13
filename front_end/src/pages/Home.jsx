import { useNavigate } from "react-router-dom";
import "./Home.css";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home">
      <div className="overlay">
        <div className="content">
          <h1>Hospital Management System</h1>

          <p>
            Book appointments, manage doctors, and access healthcare services
            easily.
          </p>

          <div className="btns">
            <button onClick={() => navigate("/login")}>
              Login
            </button>

            <button onClick={() => navigate("/register")}>
              Register
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;