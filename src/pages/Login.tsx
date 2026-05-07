import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  return (
    <div style={{
      display: "flex",
      height: "100vh",
      justifyContent: "center",
      alignItems: "center",
      background: "#020617"
    }}>
      <button
        onClick={() => navigate("/home")}
        style={{
          background: "yellow",
          color: "black",
          padding: "20px 40px",
          fontSize: "20px",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer"
        }}
      >
        GO TO HOME
      </button>
    </div>
  );
};

export default Login;