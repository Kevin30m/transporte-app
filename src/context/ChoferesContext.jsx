import { createContext, useState } from "react";

export const ChoferesContext = createContext();

export function ChoferesProvider({ children }) {
  const [choferes, setChoferes] = useState([]);

  const crearChofer = (nuevo) => {
    setChoferes([...choferes, { ...nuevo, id: Date.now() }]);
  };

  const editarChofer = (id, datos) => {
    setChoferes(choferes.map((c) => (c.id === id ? { ...c, ...datos } : c)));
  };

  const eliminarChofer = (id) => {
    setChoferes(choferes.filter((c) => c.id !== id));
  };

  return (
    <ChoferesContext.Provider
      value={{ choferes, crearChofer, editarChofer, eliminarChofer }}
    >
      {children}
    </ChoferesContext.Provider>
  );
}
