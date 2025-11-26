import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    const ok = login(email, password);

    if (!ok) {
      setError("Correo o contraseña incorrectos");
      return;
    }

    navigate("/dashboard"); // si las credenciales coinciden, entra al dashboard
  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card p-4 shadow" style={{ maxWidth: "400px", width: "100%" }}>
        <h2 className="text-center mb-4">Iniciar sesión</h2>

        <div className="mb-3">
          <label className="form-label">Correo</label>
          <input type="email" className="form-control"
            value={email} onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Contraseña</label>
          <input type="password" className="form-control"
            value={password} onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {error && <p className="text-danger">{error}</p>}

        <button className="btn btn-primary w-100 mb-3" onClick={handleLogin}>
          Entrar
        </button>

        <div className="text-center">
          <Link to="/register">Crear cuenta</Link>
        </div>
      </div>
    </div>
  );
}
