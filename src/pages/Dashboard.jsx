import { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate("/");
    }
  }, [user, navigate]);

  return (
    <div className="container mt-5">
      <h1 className="mb-4 text-center fw-bold">Dashboard</h1>
      <p className="text-center mb-5">
        Bienvenido al panel principal. Selecciona una opción para gestionar tu información.
      </p>

      <div className="row g-4">
        <div className="col-md-4">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body text-center">
              <h4 className="card-title mb-3">Viajes</h4>
              <p className="card-text">Consulta, crea, edita o elimina tus viajes registrados.</p>
              <Link to="/viajes" className="btn btn-primary w-100">Administrar Viajes</Link>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body text-center">
              <h4 className="card-title mb-3">Choferes</h4>
              <p className="card-text">Gestiona el listado de choferes disponibles.</p>
              <Link to="/choferes" className="btn btn-success w-100">Administrar Choferes</Link>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body text-center">
              <h4 className="card-title mb-3">Perfil</h4>
              <p className="card-text">Edita tus datos personales.</p>
              <Link to="/perfil" className="btn btn-dark w-100">Ver Perfil</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
