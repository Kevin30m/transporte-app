import { useContext, useState, useEffect } from "react";
import { ChoferesContext } from "../context/ChoferesContext";
import { useNavigate, useParams } from "react-router-dom";

export default function ChoferEditar() {
  const { choferes, editarChofer } = useContext(ChoferesContext);
  const navigate = useNavigate();
  const { id } = useParams();

  const chofer = choferes.find((c) => c.id === Number(id));

  const [form, setForm] = useState(
    chofer || { nombre: "", telefono: "", vehiculo: "" }
  );

  useEffect(() => {
    if (!chofer) navigate("/choferes");
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    editarChofer(chofer.id, form);
    navigate("/choferes");
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Editar Chofer</h2>

      <div className="card p-4 shadow">
        <div className="mb-3">
          <label>Nombre</label>
          <input
            name="nombre"
            value={form.nombre}
            className="form-control"
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label>Teléfono</label>
          <input
            name="telefono"
            value={form.telefono}
            className="form-control"
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label>Vehículo</label>
          <input
            name="vehiculo"
            value={form.vehiculo}
            className="form-control"
            onChange={handleChange}
          />
        </div>

        <button onClick={handleSubmit} className="btn btn-primary">
          Guardar Cambios
        </button>
      </div>
    </div>
  );
}
