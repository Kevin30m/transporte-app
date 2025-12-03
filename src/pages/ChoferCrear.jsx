import { useState, useContext } from "react";
import { ChoferesContext } from "../context/ChoferesContext";
import { useNavigate } from "react-router-dom";

export default function ChoferCrear() {
  const { crearChofer } = useContext(ChoferesContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nombre: "",
    telefono: "",
    vehiculo: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    crearChofer(form);
    navigate("/choferes");
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Crear Chofer</h2>

      <div className="card p-4 shadow">
        <div className="mb-3">
          <label>Nombre</label>
          <input
            name="nombre"
            className="form-control"
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label>Teléfono</label>
          <input
            name="telefono"
            className="form-control"
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label>Vehículo</label>
          <input
            name="vehiculo"
            className="form-control"
            onChange={handleChange}
          />
        </div>

        <button onClick={handleSubmit} className="btn btn-success">
          Guardar
        </button>
      </div>
    </div>
  );
}
