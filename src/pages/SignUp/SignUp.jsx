import PhoneFrame from "../../components/PhoneFrame/PhoneFrame";
import "./SignUp.css";

function SignUp() {
  return (
    <PhoneFrame>
      <div className="signup-container">

        <h1>
          Create your <br />
          PopX account
        </h1>

        <div className="input-group">
          <label>Full Name*</label>
          <input type="text" placeholder="Marry Doe" />
        </div>

        <div className="input-group">
          <label>Phone number*</label>
          <input type="text" placeholder="9876543210" />
        </div>

        <div className="input-group">
          <label>Email address*</label>
          <input type="email" placeholder="marry.doe@example.com" />
        </div>

        <div className="input-group">
          <label>Password*</label>
          <input type="password" placeholder="Marry@123" />
        </div>

        <div className="input-group">
          <label>Company name</label>
          <input type="text" placeholder="Educase Pvt Ltd" />
        </div>

        <div className="agency-section">

          <p>
            Are you an Agency?<span>*</span>
          </p>

          <div className="radio-group">

            <label>
              <input
                type="radio"
                name="agency"
                defaultChecked
              />
              Yes
            </label>

            <label>
              <input
                type="radio"
                name="agency"
              />
              No
            </label>

          </div>

        </div>

        <button className="create-account-btn">
          Create Account
        </button>

      </div>
    </PhoneFrame>
  );
}

export default SignUp;