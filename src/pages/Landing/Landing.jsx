import { Link } from "react-router-dom";
import PhoneFrame from "../../components/PhoneFrame/PhoneFrame";
import "./Landing.css";

function Landing() {
  return (
    <PhoneFrame>
      <div className="landing-container">
        <div className="landing-content">
          <h1>Welcome to PopX</h1>

          <p>
            Lorem ipsum dolor sit amet,
            <br />
            consectetur adipiscing elit,
          </p>

          <Link to="/signup" className="create-btn">
            Create Account
          </Link>

          <Link to="/login" className="login-btn">
            Already Registered? Login
          </Link>
        </div>
      </div>
    </PhoneFrame>
  );
}

export default Landing;