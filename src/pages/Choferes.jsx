import { useContext } from "react";
import { ChoferesContext } from "../context/ChoferesContext";
import { Link } from "react-router-dom";

export default function Choferes() {
  const { choferes, eliminarChofer } = useContext(ChoferesContext);

  const confirmarEliminar = (id) => {
    if (confirm("¿Seguro que desea eliminar este chofer?")) {
      eliminarChofer(id);
    }
  };

  return (
    <div className="container mt-5">
      <h1 className="fw-bold text-center mb-4">Choferes</h1>

      <div className="text-end mb-3">
        <Link to="/choferes/crear" className="btn btn-primary">
          Crear Chofer
        </Link>
      </div>

      <table className="table table-striped table-bordered">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Teléfono</th>
            <th>Vehículo</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {choferes.length === 0 ? (
            <tr>
              <td colSpan="4" className="text-center">
                No hay choferes registrados
              </td>
            </tr>
          ) : (
            choferes.map((c) => (
              <tr key={c.id}>
                <td>{c.nombre}</td>
                <td>{c.telefono}</td>
                <td>{c.vehiculo}</td>
                <td>
                  <Link
                    to={`/choferes/editar/${c.id}`}
                    className="btn btn-warning btn-sm me-2"
                  >
                    Editar
                  </Link>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => confirmarEliminar(c.id)}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
