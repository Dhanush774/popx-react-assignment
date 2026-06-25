import "./PhoneFrame.css";

function PhoneFrame({ children }) {
  return (
    <div className="page-container">
      <div className="phone-frame">
        {children}
      </div>
    </div>
  );
}

export default PhoneFrame;