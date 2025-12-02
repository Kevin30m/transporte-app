import { useContext } from "react";
import { ViajesContext } from "../context/ViajesContext";
import { Link } from "react-router-dom";

export default function Viajes() {
  const { viajes, eliminarViaje } = useContext(ViajesContext);

  const confirmarEliminar = (id) => {
    if (confirm("¿Seguro que desea eliminar este viaje?")) {
      eliminarViaje(id);
    }
  };

  return (
    <div className="container mt-5">
      <h1 className="fw-bold text-center mb-4">Viajes</h1>

      <div className="text-end mb-3">
        <Link to="/viajes/crear" className="btn btn-primary">
          Crear Viaje
        </Link>
      </div>

      <table className="table table-striped table-bordered">
        <thead>
          <tr>
            <th>Fecha</th>
            <th>Origen</th>
            <th>Destino</th>
            <th>Chofer</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {viajes.length === 0 ? (
            <tr>
              <td colSpan="5" className="text-center">
                No hay viajes registrados
              </td>
            </tr>
          ) : (
            viajes.map((v) => (
              <tr key={v.id}>
                <td>{v.fecha}</td>
                <td>{v.origen}</td>
                <td>{v.destino}</td>
                <td>{v.chofer}</td>
                <td>
                  <Link
                    to={`/viajes/editar/${v.id}`}
                    className="btn btn-warning btn-sm me-2"
                  >
                    Editar
                  </Link>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => confirmarEliminar(v.id)}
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
