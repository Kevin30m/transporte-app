import { useContext, useState, useEffect } from "react";
import { ViajesContext } from "../context/ViajesContext";
import { useNavigate, useParams } from "react-router-dom";

export default function ViajeEditar() {
  const { viajes, editarViaje } = useContext(ViajesContext);
  const navigate = useNavigate();
  const { id } = useParams();

  const viaje = viajes.find((v) => v.id === Number(id));

  const [form, setForm] = useState(
    viaje || { origen: "", destino: "", fecha: "", chofer: "" }
  );

  useEffect(() => {
    if (!viaje) navigate("/viajes");
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    editarViaje(viaje.id, form);
    navigate("/viajes");
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Editar Viaje</h2>

      <div className="card p-4 shadow">
        <div className="mb-3">
          <label>Origen</label>
          <input name="origen" value={form.origen} className="form-control" onChange={handleChange} />
        </div>

        <div className="mb-3">
          <label>Destino</label>
          <input name="destino" value={form.destino} className="form-control" onChange={handleChange} />
        </div>

        <div className="mb-3">
          <label>Fecha</label>
          <input type="date" name="fecha" value={form.fecha} className="form-control" onChange={handleChange} />
        </div>

        <div className="mb-3">
          <label>Chofer</label>
          <input name="chofer" value={form.chofer} className="form-control" onChange={handleChange} />
        </div>

        <button onClick={handleSubmit} className="btn btn-primary">
          Guardar Cambios
        </button>
      </div>
    </div>
  );
}
