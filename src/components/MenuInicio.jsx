import { NavLink } from "react-router-dom";

const niveles = [
  {
    id: 1,
    nombre: "Nivel 1",
    descripcion: "Conceptos básicas",
    ruta: "/sopaletrauno",
    color: "from-green-500 to-emerald-400",
  },
  {
    id: 2,
    nombre: "Nivel 2",
    descripcion: "Entorno Comercial",
    ruta: "/sopaletrados",
    color: "from-yellow-500 to-amber-400",
  },
  {
    id: 3,
    nombre: "Nivel 3",
    descripcion: "Gestión Financiera",
    ruta: "/sopaletratres",
    color: "from-sky-500 to-cyan-400",
  },
  {
    id: 4,
    nombre: "Nivel 4",
    descripcion: "Alta Gerencia",
    ruta: "/sopaletracuatro",
    color: "from-rose-500 to-pink-400",
  },
  {
    id: 5,
    nombre: "El Gran Mapa",
    descripcion: "Difícil",
    ruta: "/sopaletracinco",
    color: "from-red-700 to-pink-600",
  },
];

export default function MenuInicio() {
  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&display=swap"
        rel="stylesheet"
      />

      <div
        className="min-h-screen flex w-full flex-col items-center justify-center px-4"
        style={{
          fontFamily: "'Sora', sans-serif",
          background:
            "linear-gradient(160deg, #f0fdf4 0%, #dcfce7 40%, #f0fdf4 100%)",
        }}
      >
        <header className="sticky w-full top-0 z-10 bg-white border-b border-gray-200 px-5 py-5 flex items-center justify-center relative shadow-sm">
          <NavLink
            to="/"
            className="absolute left-5 w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center text-2xl text-gray-700 active:scale-95 transition-transform"
          >
            ←
          </NavLink>

          <h1 className="text-3xl font-bold text-gray-900">Menu Sopa de letras</h1>
        </header>
        <div className="w-full max-w-md">
          {/* TITULO */}
          <div className="text-center mb-8">

            <p className="text-stone-600 text-sm">
              Selecciona un nivel para comenzar
            </p>
          </div>

          {/* NIVELES */}
          <div className="flex flex-col gap-4">
            {niveles.map((nivel) => (
              <NavLink
                key={nivel.id}
                to={nivel.ruta}
                className={({ isActive }) =>
                  `group relative overflow-hidden rounded-3xl p-5 text-left shadow-lg transition-all duration-300 hover:scale-[1.02] active:scale-95
                  bg-gradient-to-r ${nivel.color}
                  ${isActive ? "ring-4 ring-white" : ""}`
                }
              >
                {/* Overlay hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/10" />

                <div className="relative flex items-center gap-4">
                  {/* Texto */}
                  <div className="flex-1">
                    <h2 className="text-white font-extrabold text-xl">
                      {nivel.nombre}
                    </h2>

                    <p className="text-white/80 text-sm mt-1">
                      {nivel.descripcion}
                    </p>
                  </div>

                  {/* Flecha */}
                  <div className="text-white text-2xl transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </div>
                </div>
              </NavLink>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
