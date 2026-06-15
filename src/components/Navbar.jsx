import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div
      style={{
        background: "#222",
        padding: "15px",
      }}
    >
      <Link
        to="/"
        style={{
          color: "white",
          marginRight: "20px",
          textDecoration: "none",
        }}
      >
        Dashboard
      </Link>

      <Link
        to="/students"
        style={{
          color: "white",
          marginRight: "20px",
          textDecoration: "none",
        }}
      >
        Students
      </Link>

      <Link
        to="/reports"
        style={{
          color: "white",
          textDecoration: "none",
        }}
      >
        Reports
      </Link>
    </div>
  );
}

export default Navbar;