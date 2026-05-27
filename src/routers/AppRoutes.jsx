import { Route, Routes } from "react-router-dom";
import MenuInicio from "../components/MenuInicio";
import SopaLetras from "../components/SopaLetras";
import Instrucciones from "../components/Instrucciones";
import SopaLetrasUno from "../components/SopaLetrasUno";
import SopaLetrasDos from "../components/SopaLetrasDos";
import SopaLetrasTres from "../components/SopaLetrasTres";
import SopaLetrasCinco from "../components/SopaLetrasCinco";
import SopaLetrasCuatro from "../components/SopaLetrasCuatro";
import Inicio from "../components/Inicio";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Inicio />} />
      <Route path="instrucciones" element={<Instrucciones />} />
      <Route path="menu" element={<MenuInicio />} />
      <Route path="sopaletrauno" element={<SopaLetrasUno />} />
      <Route path="sopaletrados" element={<SopaLetrasDos />} />
      <Route path="sopaletratres" element={<SopaLetrasTres />} />
      <Route path="sopaletracuatro" element={<SopaLetrasCuatro />} />
      <Route path="sopaletracinco" element={<SopaLetrasCinco />} />
      {/* <Route path="sopaletra" element={<SopaLetras />} /> */}
    </Routes>
  );
}
