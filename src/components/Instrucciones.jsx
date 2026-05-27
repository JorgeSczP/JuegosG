import { NavLink } from "react-router-dom";

const instrucciones = [
  {
    id: 1,
    titulo: "Encuentra las palabras",
    descripcion:
      "Busca en la cuadrícula los términos de la lista. Pueden estar en horizontal →, vertical ↓ o cruzándose entre sí.",
    color: "bg-sky-100 text-sky-700",
  },
  {
    id: 2,
    titulo: "Marca sin miedo al cruce",
    descripcion:
      "Cuando encuentres una palabra, selecciónala letra por letra. Las letras se pueden reutilizar para formar palabras distintas en el tablero.",
    color: "bg-green-100 text-green-700",
  },
  {
    id: 3,
    titulo: "Usa la lista de apoyo",
    descripcion:
      "Todos los conceptos requeridos se muestran en la zona inferior. Desplázate horizontalmente si el tablero excede los límites de tu pantalla.",
    color: "bg-yellow-100 text-yellow-700",
  },
  {
    id: 4,
    titulo: "Completa el nivel",
    descripcion:
      "El juego registrará tu progreso automáticamente en tiempo real. Al conseguir tachar el 100% de los términos, saltará la alerta de éxito.",
    color: "bg-red-100 text-red-700",
  },
];

export default function Instrucciones() {
  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap"
        rel="stylesheet"
      />

      <div
        className="min-h-screen bg-[#f5f6fa]"
        style={{
          fontFamily: "'Poppins', sans-serif",
        }}
      >
        {/* HEADER */}
        <header className="sticky top-0 z-10 bg-white border-b border-gray-200 px-5 py-5 flex items-center justify-center relative shadow-sm">
          <NavLink
            to="/"
            className="absolute left-5 w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center text-2xl text-gray-700 active:scale-95 transition-transform"
          >
            ←
          </NavLink>

          <h1 className="text-3xl font-bold text-gray-900">
            Instrucciones
          </h1>
        </header>

        {/* CONTENIDO */}
        <div className="px-5 py-8 max-w-3xl mx-auto">
          {/* SUBTITULO */}
          <div className="text-center mb-10">
            <h2 className="text-gray-500 font-bold tracking-[3px] uppercase text-xl">
              Sopa de Letras de Administración
            </h2>
          </div>

          {/* TARJETAS */}
          <div className="flex flex-col gap-6">
            {instrucciones.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-[2rem] p-7 shadow-md border border-gray-200"
              >
                <div className="flex gap-5">
                  {/* NUMERO */}
                  <div
                    className={`min-w-[58px] h-[58px] rounded-2xl flex items-center justify-center text-2xl font-extrabold ${item.color}`}
                  >
                    {item.id}
                  </div>

                  {/* TEXTO */}
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2 leading-tight">
                      {item.titulo}
                    </h3>

                    <p className="text-gray-600 text-xl leading-relaxed">
                      {item.descripcion}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}