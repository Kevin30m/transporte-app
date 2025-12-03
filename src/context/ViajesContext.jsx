import { createContext, useState } from "react";

export const ViajesContext = createContext();

export function ViajesProvider({ children }) {
  // Lista de viajes VACÍA al inicio
  const [viajes, setViajes] = useState([]);

  // Crear viaje
  const crearViaje = (nuevo) => {
    setViajes([...viajes, { ...nuevo, id: Date.now() }]);
  };

  // Editar viaje
  const editarViaje = (id, datos) => {
    setViajes(viajes.map((v) => (v.id === id ? { ...v, ...datos } : v)));
  };

  // Eliminar viaje
  const eliminarViaje = (id) => {
    setViajes(viajes.filter((v) => v.id !== id));
  };

  return (
    <ViajesContext.Provider
      value={{ viajes, crearViaje, editarViaje, eliminarViaje }}
    >
      {children}
    </ViajesContext.Provider>
  );
}
