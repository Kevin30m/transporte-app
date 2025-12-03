import { useState, useContext } from "react";
import { ViajesContext } from "../context/ViajesContext";
import { useNavigate } from "react-router-dom";

export default function ViajeCrear() {
  const { crearViaje } = useContext(ViajesContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    origen: "",
    destino: "",
    fecha: "",
    chofer: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    crearViaje(form);
    navigate("/viajes");
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Crear Viaje</h2>

      <div className="card p-4 shadow">
        <div className="mb-3">
          <label>Origen</label>
          <input name="origen" className="form-control" onChange={handleChange} />
        </div>

        <div className="mb-3">
          <label>Destino</label>
          <input name="destino" className="form-control" onChange={handleChange} />
        </div>

        <div className="mb-3">
          <label>Fecha</label>
          <input type="date" name="fecha" className="form-control" onChange={handleChange} />
        </div>

        <div className="mb-3">
          <label>Chofer</label>
          <input name="chofer" className="form-control" onChange={handleChange} />
        </div>

        <button onClick={handleSubmit} className="btn btn-success">
          Guardar
        </button>
      </div>
    </div>
  );
}
