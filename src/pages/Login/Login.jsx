import PhoneFrame from "../../components/PhoneFrame/PhoneFrame";
import "./Login.css";

function Login() {
  return (
    <PhoneFrame>
      <div className="login-container">

        <h1>
          Signin to your <br />
          PopX account
        </h1>

        <p>
          Lorem ipsum dolor sit amet,
          <br />
          consectetur adipiscing elit,
        </p>

        <div className="input-group">
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter email address"
          />
        </div>

        <div className="input-group">
          <label>Password</label>
          <input
            type="password"
            placeholder="Enter password"
          />
        </div>

        <button className="login-btn">
          Login
        </button>

      </div>
    </PhoneFrame>
  );
}

export default Login;