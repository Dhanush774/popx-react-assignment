import PhoneFrame from "../../components/PhoneFrame/PhoneFrame";
import "./Profile.css";

function Profile() {
  return (
    <PhoneFrame>
      <div className="profile-page">

        <div className="header">
          <h3>Account Settings</h3>
        </div>

        <div className="profile-info">

          <div className="profile-image">

            <img
              src="https://i.pravatar.cc/150?img=47"
              alt="profile"
            />

            <div className="camera-icon">
              📷
            </div>

          </div>

          <div className="user-details">
            <h4>Marry Doe</h4>
            <p>marry.doe@example.com</p>
          </div>

        </div>

        <p className="description">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,
          Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore
          Magna Aliquyam Erat, Sed Diam.
        </p>

      </div>
    </PhoneFrame>
  );
}

export default Profile;