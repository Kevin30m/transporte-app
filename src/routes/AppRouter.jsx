import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "../components/Navbar";

import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import Viajes from "../pages/Viajes";
import ViajeCrear from "../pages/ViajeCrear";
import ViajeEditar from "../pages/ViajeEditar";
import Choferes from "../pages/Choferes";
import ChoferCrear from "../pages/ChoferCrear";
import ChoferEditar from "../pages/ChoferEditar";


export default function AppRouter() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/viajes" element={<Viajes />} />
        <Route path="/viajes/crear" element={<ViajeCrear />} />
        <Route path="/viajes/editar/:id" element={<ViajeEditar />} />
        <Route path="/choferes" element={<Choferes />} />
        <Route path="/choferes/crear" element={<ChoferCrear />} />
        <Route path="/choferes/editar/:id" element={<ChoferEditar />} />

        
      </Routes>
    </BrowserRouter>

  );
}
