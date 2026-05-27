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
        className="min-h-screen flex flex-col"
        style={{
          fontFamily: "'Sora', sans-serif",
          background:
            "linear-gradient(160deg, #f0fdf4 0%, #dcfce7 40%, #f0fdf4 100%)",
        }}
      >
        <header className="flex items-center gap-3 px-5 py-3 bg-white/80 backdrop-blur border-b border-green-100 sticky top-0 z-10">
          <button
            onClick={() => window.history.back()}
            className="px-3 py-1.5 rounded-lg bg-green-50 hover:bg-green-100 text-green-800 font-semibold text-sm transition-colors border border-green-200"
          >
            ← Volver
          </button>
          <h1 className="font-mono-custom font-bold text-green-900 tracking-widest text-base uppercase">
            Menu Sopa de Letras
          </h1>
        </header>
        <div className="flex w-full justify-center">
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
      </div>
    </>
  );
}
