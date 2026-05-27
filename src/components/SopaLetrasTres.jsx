import { useState, useEffect } from "react";

const PALABRAS_MAPA = {
  DINERO: ["0,0", "0,1", "0,2", "0,3", "0,4", "0,5"],
  COSTO: ["2,6", "2,7", "2,8", "2,9", "2,10"],
  AHORRO: ["4,4", "4,5", "4,6", "4,7", "4,8", "4,9"],
  BANCO: ["6,4", "6,5", "6,6", "6,7", "6,8"],
  PAGO: ["7,6", "7,7", "7,8", "7,9"],
};

const PALABRAS = Object.keys(PALABRAS_MAPA);

const TABLERO_DATA = [
  ["D", "I", "N", "E", "R", "O", "X", "Y", "Z", "Q", "W", "E"],
  ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P", "A", "S"],
  ["A", "S", "D", "F", "G", "H", "C", "O", "S", "T", "O", "D"],
  ["Z", "X", "C", "V", "B", "N", "M", "Q", "W", "E", "R", "T"],
  ["Y", "U", "I", "O", "A", "H", "O", "R", "R", "O", "Y", "P"],
  ["Q", "W", "A", "S", "E", "D", "F", "G", "H", "J", "K", "L"],
  ["Z", "X", "C", "V", "B", "A", "N", "C", "O", "N", "M", "Q"],
  ["M", "K", "J", "H", "G", "F", "P", "A", "G", "O", "Z", "X"],
  ["L", "Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P", "A"],
  ["S", "D", "F", "G", "H", "J", "K", "L", "Z", "X", "C", "V"],
];

const COLORES_PALABRAS = {
  DINERO: {
    bg: "bg-yellow-400",
    ring: "ring-yellow-300",
    found: "bg-yellow-100 text-yellow-700",
  },
  COSTO: {
    bg: "bg-yellow-400",
    ring: "ring-yellow-300",
    found: "bg-yellow-100 text-yellow-700",
  },
  AHORRO: {
    bg: "bg-yellow-400",
    ring: "ring-yellow-300",
    found: "bg-yellow-100 text-yellow-700",
  },
  BANCO: {
    bg: "bg-yellow-400",
    ring: "ring-yellow-300",
    found: "bg-yellow-100 text-yellow-700",
  },
  PAGO: {
    bg: "bg-green-500",
    ring: "ring-green-300",
    found: "bg-green-100 text-green-700",
  },
};

const CELDA_A_PALABRA = {};
Object.entries(PALABRAS_MAPA).forEach(([palabra, coords]) => {
  coords.forEach((coord) => {
    CELDA_A_PALABRA[coord] = palabra;
  });
});

export default function SopaLetrasTres() {
  const [seleccionados, setSeleccionados] = useState({});
  const [palabrasEncontradas, setPalabrasEncontradas] = useState([]);
  const [showWin, setShowWin] = useState(false);
  const [showProgreso, setShowProgreso] = useState(false);

  const handleSeleccionarCelda = (r, c) => {
    const key = `${r},${c}`;
    const nuevos = { ...seleccionados, [key]: !seleccionados[key] };
    if (!nuevos[key]) delete nuevos[key];
    setSeleccionados(nuevos);
    verificarPalabras(nuevos);
  };

  const verificarPalabras = (actuales) => {
    const encontradas = PALABRAS.filter((palabra) =>
      PALABRAS_MAPA[palabra].every((coord) => actuales[coord] === true),
    );
    setPalabrasEncontradas(encontradas);
  };

  useEffect(() => {
    if (palabrasEncontradas.length === PALABRAS.length && PALABRAS.length > 0) {
      setTimeout(() => setShowWin(true), 300);
    }
  }, [palabrasEncontradas]);

  const reiniciar = () => {
    setSeleccionados({});
    setPalabrasEncontradas([]);
    setShowWin(false);
  };

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&family=IBM+Plex+Mono:wght@600;700&display=swap"
        rel="stylesheet"
      />
      <style>{`
        body { margin: 0; }
        @keyframes pop-in { 0%{transform:scale(0.75);opacity:0} 70%{transform:scale(1.05)} 100%{transform:scale(1);opacity:1} }
        @keyframes found-flash { 0%,100%{opacity:1} 50%{opacity:0.5} }
        .win-pop { animation: pop-in 0.35s cubic-bezier(0.34,1.56,0.64,1) forwards; }
        .found-flash { animation: found-flash 0.4s ease; }
        .font-mono-custom { font-family: 'IBM Plex Mono', monospace; }
      `}</style>

      <div
        className="min-h-screen flex flex-col"
        style={{
          fontFamily: "'Sora', sans-serif",
          background:
            "linear-gradient(160deg, #f0fdf4 0%, #dcfce7 40%, #f0fdf4 100%)",
        }}
      >
        {/* Header */}
        <header className="flex items-center gap-3 px-5 py-3 bg-white/80 backdrop-blur border-b border-green-100 sticky top-0 z-10">
          <button
            onClick={() => window.history.back()}
            className="px-3 py-1.5 rounded-lg bg-green-50 hover:bg-green-100 text-green-800 font-semibold text-sm transition-colors border border-green-200"
          >
            ← Volver
          </button>
          <h1 className="font-mono-custom font-bold text-green-900 tracking-widest text-base uppercase">
            🔤 Sopa de Letras
          </h1>
        </header>

        <main className="flex-1 flex flex-col justify-center items-center px-4 py-6 gap-6 pb-12">
          {/* Tablero con scroll horizontal en móvil */}
          <div className="sm:w-full max-w-sm bg-white rounded-2xl shadow-lg border border-green-100 p-4 overflow-x-auto">
            <div
              className="flex flex-col gap-0.5 w-full max-w-sm sm:w-full"
            >
              {TABLERO_DATA.map((fila, r) => (
                <div key={r} className="flex gap-0.5">
                  {fila.map((letra, c) => {
                    const key = `${r},${c}`;
                    const estaSeleccionado = seleccionados[key];
                    const palabraDuena = CELDA_A_PALABRA[key];
                    const estaEncontrada =
                      palabraDuena &&
                      palabrasEncontradas.includes(palabraDuena);
                    const colores = palabraDuena
                      ? COLORES_PALABRAS[palabraDuena]
                      : null;

                    let celdaClass =
                      "w-9 h-9 flex items-center justify-center rounded-lg border font-mono-custom font-bold text-base cursor-pointer select-none transition-all duration-150 ";

                    if (estaEncontrada) {
                      celdaClass += `${colores.bg} border-transparent text-white scale-95 `;
                    } else if (estaSeleccionado && colores) {
                      celdaClass += `${colores.bg} border-transparent text-white ring-2 ${colores.ring} `;
                    } else if (estaSeleccionado) {
                      celdaClass +=
                        "bg-green-600 border-transparent text-white ring-2 ring-green-400 ";
                    } else {
                      celdaClass +=
                        "bg-white border-green-100 text-stone-700 hover:bg-green-50 hover:border-green-300 active:scale-90 ";
                    }

                    return (
                      <div
                        key={key}
                        className={celdaClass}
                        onClick={() =>
                          !estaEncontrada && handleSeleccionarCelda(r, c)
                        }
                      >
                        {letra}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          {/* Lista de palabras */}
          <div className="w-full max-w-sm bg-white rounded-2xl shadow-md border border-green-100 p-5">
            <h2 className="font-bold text-green-800 text-sm uppercase tracking-widest border-b-2 border-green-700 pb-2 mb-4">
              Palabras a buscar
            </h2>
            <div className="grid grid-cols-2 gap-2">
              {PALABRAS.map((palabra) => {
                const encontrada = palabrasEncontradas.includes(palabra);
                const colores = COLORES_PALABRAS[palabra];
                return (
                  <div
                    key={palabra}
                    className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-bold transition-all duration-300
                      ${
                        encontrada
                          ? `${colores.found} line-through opacity-70 found-flash`
                          : "bg-stone-50 text-stone-600 border border-stone-200"
                      }`}
                  >
                    <span
                      className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${encontrada ? colores.bg : "bg-stone-300"}`}
                    />
                    {palabra}
                    {encontrada && <span className="ml-auto">✓</span>}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Barra de progreso + botón */}
          <div className="w-full max-w-sm flex flex-col gap-3">
            <div className="bg-white rounded-xl border border-green-100 shadow-sm px-4 py-3">
              <div className="flex justify-between text-xs font-semibold text-stone-500 mb-2">
                <span>Progreso</span>
                <span>
                  {palabrasEncontradas.length} / {PALABRAS.length}
                </span>
              </div>
              <div className="h-2.5 bg-stone-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-green-500 to-emerald-400 rounded-full transition-all duration-500"
                  style={{
                    width: `${(palabrasEncontradas.length / PALABRAS.length) * 100}%`,
                  }}
                />
              </div>
            </div>

            <button
              onClick={() => setShowProgreso(true)}
              className="w-full py-3.5 rounded-xl bg-green-700 hover:bg-green-600 active:scale-95 text-white font-bold text-sm uppercase tracking-widest shadow-md shadow-green-900/20 transition-all"
            >
              Verificar Progreso
            </button>
          </div>
        </main>
      </div>

      {/* Modal progreso */}
      {showProgreso && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
          onClick={() => setShowProgreso(false)}
        >
          <div
            className="win-pop bg-white rounded-2xl p-8 max-w-xs w-11/12 text-center shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-4xl mb-3">📊</div>
            <h2 className="font-bold text-green-900 text-xl mb-2">
              Tu progreso
            </h2>
            <p className="text-stone-500 mb-6">
              Has encontrado{" "}
              <span className="font-bold text-green-700">
                {palabrasEncontradas.length}
              </span>{" "}
              de{" "}
              <span className="font-bold text-green-700">
                {PALABRAS.length}
              </span>{" "}
              palabras.
            </p>
            <button
              onClick={() => setShowProgreso(false)}
              className="w-full py-2.5 rounded-xl bg-green-700 hover:bg-green-600 text-white font-bold text-sm transition-colors"
            >
              Cerrar
            </button>
          </div>
        </div>
      )}

      {/* Modal victoria */}
      {showWin && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="win-pop bg-gradient-to-br from-green-800 to-emerald-900 rounded-3xl p-10 max-w-xs w-11/12 text-center shadow-2xl border border-emerald-500/30">
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="font-bold text-white text-3xl mb-2">
              ¡Felicidades!
            </h2>
            <p className="text-emerald-200 text-sm mb-8">
              ¡Encontraste todas las palabras!
            </p>
            <button
              onClick={reiniciar}
              className="w-full py-3 rounded-2xl bg-white text-green-800 font-bold text-base hover:bg-green-50 active:scale-95 transition-all"
            >
              Jugar de nuevo
            </button>
          </div>
        </div>
      )}
    </>
  );
}
