import { NavLink } from "react-router-dom";

export default function Inicio() {
  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;800&display=swap"
        rel="stylesheet"
      />

      <div
        className="min-h-screen flex flex-col justify-between"
        style={{
          fontFamily: "'Poppins', sans-serif",
          backgroundImage:
            "url('https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1200&auto=format&fit=crop')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-black/40" />

        {/* CONTENIDO */}
        <div className="relative flex-1 flex flex-col justify-center items-center px-6">
          {/* TITULO */}
          <div className="text-center mb-14">
            <h1
              className="text-white text-6xl font-extrabold leading-tight drop-shadow-2xl"
              style={{
                textShadow: "0px 4px 12px rgba(0,0,0,0.5)",
              }}
            >
              SOPA DE
              <br />
              LETRAS
            </h1>
          </div>

          {/* BOTONES */}
          <div className="w-full max-w-md flex flex-col gap-6">
            <NavLink
              to="/menu"
              className="bg-slate-500/90 hover:bg-slate-500 transition-all duration-300 rounded-3xl py-6 px-8 shadow-2xl backdrop-blur-md active:scale-95"
            >
              <div className="flex items-center justify-center gap-4">
                <span className="text-4xl">🔠</span>

                <span className="text-white text-3xl font-bold">
                  Sopa de letras
                </span>
              </div>
            </NavLink>

            <NavLink
              to="/instrucciones"
              className="bg-purple-500/80 hover:bg-purple-500 transition-all duration-300 rounded-3xl py-6 px-8 shadow-2xl backdrop-blur-md active:scale-95"
            >
              <div className="flex items-center justify-center gap-4">
                <span className="text-4xl">📋</span>

                <span className="text-white text-3xl font-bold">
                  Instrucciones
                </span>
              </div>
            </NavLink>
          </div>
        </div>
      </div>
    </>
  );
}