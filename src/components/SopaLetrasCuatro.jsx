import { useState, useEffect } from "react";

const PALABRAS_MAPA = {
  EFICIENCIA:    ["4,1","4,2","4,3","4,4","4,5","4,6","4,7","4,8","4,9","4,10"],
  MOTIVACION:    ["7,14","8,14","9,14","10,14","11,14","12,14","13,14","14,14","15,14","16,14"],
  COORDINACION:  ["1,0","2,0","3,0","4,0","5,0","6,0","7,0","8,0","9,0","10,0","11,0","12,0"],
  COMUNICACION:  ["10,2","10,3","10,4","10,5","10,6","10,7","10,8","10,9","10,10","10,11","10,12","10,13"],
  CALIDAD:       ["8,6","8,7","8,8","8,9","8,10","8,11","8,12"],
  CONTROL:       ["9,6","9,7","9,8","9,9","9,10","9,11","9,12"],
  ESTRATEGIA:    ["8,18","9,18","10,18","11,18","12,18","13,18","14,18","15,18","16,18","17,18"],
  INNOVACION:    ["8,4","9,5","10,6","11,7","12,8","13,9","14,10","15,11","16,12","17,13"],
  PRODUCTIVIDAD: ["7,17","8,17","9,17","10,17","11,17","12,17","13,17","14,17","15,17","16,17","17,17","18,17","19,17"],
};

const PALABRAS = Object.keys(PALABRAS_MAPA);

const TABLERO_DATA = [
  ["K","M","O","Z","O","F","Q","B","B","C","G","B","Y","C","J","U","A","Q","I","I"],
  ["C","E","D","A","A","F","V","G","W","T","Q","E","C","L","J","T","Q","Z","X","A"],
  ["O","M","Q","I","G","K","M","U","R","U","K","I","H","O","J","O","S","L","P","Z"],
  ["O","L","D","O","L","W","C","A","N","T","I","X","L","M","U","M","N","X","I","V"],
  ["R","E","F","I","C","I","E","N","C","I","A","X","O","K","A","C","O","Y","P","C"],
  ["D","O","P","K","E","A","D","F","K","Y","K","Z","S","J","C","G","N","F","S","M"],
  ["I","I","O","F","U","E","F","I","C","I","E","N","C","I","A","D","I","P","V","G"],
  ["N","G","G","B","J","I","X","X","D","Z","F","B","T","Z","M","E","O","P","F","D"],
  ["A","Q","X","G","I","K","C","A","L","I","D","A","D","E","O","X","L","R","E","E"],
  ["C","O","B","P","J","N","C","O","N","T","R","O","L","J","T","D","Y","O","S","L"],
  ["I","O","C","O","M","U","N","I","C","A","C","I","O","N","I","E","S","D","T","K"],
  ["O","C","R","D","I","O","C","O","E","Z","W","I","R","P","V","C","L","U","R","L"],
  ["N","A","A","Q","J","T","S","B","V","K","P","R","G","D","A","I","P","C","A","X"],
  ["L","L","C","T","H","Q","W","J","A","A","L","I","L","V","C","S","D","T","T","C"],
  ["I","I","C","B","A","P","S","G","X","C","C","Q","B","O","I","I","X","I","E","F"],
  ["M","D","B","S","C","I","M","E","A","S","G","I","U","D","O","O","R","V","G","Q"],
  ["N","A","K","F","P","Y","S","R","O","S","P","B","O","E","N","N","H","I","I","S"],
  ["S","D","E","M","V","J","G","X","H","Z","H","P","B","N","S","E","L","D","A","J"],
  ["A","Y","R","O","B","M","P","B","P","T","Q","Z","B","T","A","S","G","A","M","L"],
  ["U","S","M","L","C","V","Y","E","P","E","B","S","I","Y","E","K","B","D","B","A"],
];

const CELDA_A_PALABRA = {};
Object.entries(PALABRAS_MAPA).forEach(([p, coords]) => {
  coords.forEach((coord) => { CELDA_A_PALABRA[coord] = p; });
});

const COLORES = {
  EFICIENCIA:    { bg: "bg-yellow-400",  ring: "ring-yellow-300",  found: "bg-yellow-100 text-yellow-800" },
  MOTIVACION:    { bg: "bg-rose-500",    ring: "ring-rose-300",    found: "bg-rose-100 text-rose-800" },
  COORDINACION:  { bg: "bg-sky-500",     ring: "ring-sky-300",     found: "bg-sky-100 text-sky-800" },
  COMUNICACION:  { bg: "bg-violet-500",  ring: "ring-violet-300",  found: "bg-violet-100 text-violet-800" },
  CALIDAD:       { bg: "bg-emerald-500", ring: "ring-emerald-300", found: "bg-emerald-100 text-emerald-800" },
  CONTROL:       { bg: "bg-orange-500",  ring: "ring-orange-300",  found: "bg-orange-100 text-orange-800" },
  ESTRATEGIA:    { bg: "bg-teal-500",    ring: "ring-teal-300",    found: "bg-teal-100 text-teal-800" },
  INNOVACION:    { bg: "bg-fuchsia-500", ring: "ring-fuchsia-300", found: "bg-fuchsia-100 text-fuchsia-800" },
  PRODUCTIVIDAD: { bg: "bg-indigo-500",  ring: "ring-indigo-300",  found: "bg-indigo-100 text-indigo-800" },
};

export default function SopaLetrasCuatro() {
  const [seleccionados, setSeleccionados] = useState({});
  const [encontradas, setEncontradas] = useState([]);
  const [showWin, setShowWin] = useState(false);

  const handleCelda = (r, c) => {
    const key = `${r},${c}`;
    const nuevos = { ...seleccionados, [key]: !seleccionados[key] };
    if (!nuevos[key]) delete nuevos[key];
    setSeleccionados(nuevos);
    const found = PALABRAS.filter((p) => PALABRAS_MAPA[p].every((coord) => nuevos[coord] === true));
    setEncontradas(found);
  };

  useEffect(() => {
    if (encontradas.length === PALABRAS.length && PALABRAS.length > 0) {
      setTimeout(() => setShowWin(true), 400);
    }
  }, [encontradas]);

  const reiniciar = () => {
    setSeleccionados({});
    setEncontradas([]);
    setShowWin(false);
  };

  return (
    <>
      <link href="https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&family=IBM+Plex+Mono:wght@600;700&display=swap" rel="stylesheet" />
      <style>{`
        body { margin: 0; }
        @keyframes pop-in { 0%{transform:scale(0.75);opacity:0} 70%{transform:scale(1.05)} 100%{transform:scale(1);opacity:1} }
        @keyframes found-flash { 0%,100%{opacity:1} 50%{opacity:0.4} }
        .win-pop { animation: pop-in 0.35s cubic-bezier(0.34,1.56,0.64,1) forwards; }
        .found-flash { animation: found-flash 0.4s ease; }
        .mono { font-family: 'IBM Plex Mono', monospace; }
        .sora { font-family: 'Sora', sans-serif; }
      `}</style>

      <div className="sora min-h-screen flex flex-col" style={{ background: "linear-gradient(160deg,#fefce8 0%,#fef9c3 40%,#fefce8 100%)" }}>

        {/* Header */}
        <header className="flex items-center gap-3 px-5 py-3 bg-white/80 backdrop-blur border-b border-yellow-100 sticky top-0 z-10 shadow-sm">
          <button onClick={() => window.history.back()} className="px-3 py-1.5 rounded-lg bg-yellow-50 hover:bg-yellow-100 text-yellow-800 font-semibold text-sm border border-yellow-200 transition-colors">
            ← Volver
          </button>
          <h1 className="mono font-bold text-yellow-900 tracking-widest text-sm sm:text-base uppercase">
            🔤 Sopa de Letras
          </h1>
        </header>

        <main className="flex-1 flex flex-col items-center px-3 py-5 gap-5 pb-12">

          {/* Barra de progreso */}
          <div className="w-full max-w-xl bg-white rounded-2xl border border-yellow-100 shadow-sm px-4 py-3">
            <div className="flex justify-between text-xs font-bold text-stone-500 mb-2">
              <span>Progreso</span>
              <span className="text-yellow-700">{encontradas.length} / {PALABRAS.length} palabras</span>
            </div>
            <div className="h-3 bg-stone-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-yellow-400 to-amber-400 rounded-full transition-all duration-500"
                style={{ width: `${(encontradas.length / PALABRAS.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Tablero */}
          <div className="bg-white rounded-2xl shadow-lg border border-yellow-100 p-3 overflow-x-auto w-full max-w-xl">
            <div className="flex flex-col gap-0.5" style={{ minWidth: "max-content" }}>
              {TABLERO_DATA.map((fila, r) => (
                <div key={r} className="flex gap-0.5">
                  {fila.map((letra, c) => {
                    const key = `${r},${c}`;
                    const sel = seleccionados[key];
                    const duena = CELDA_A_PALABRA[key];
                    const encontrada = duena && encontradas.includes(duena);
                    const col = duena ? COLORES[duena] : null;

                    let cls = "w-8 h-8 flex items-center justify-center rounded-md border mono font-bold text-sm cursor-pointer select-none transition-all duration-100 ";
                    if (encontrada)      cls += `${col.bg} border-transparent text-white `;
                    else if (sel && col) cls += `${col.bg} border-transparent text-white ring-2 ${col.ring} `;
                    else if (sel)        cls += "bg-amber-400 border-transparent text-white ring-2 ring-amber-300 ";
                    else                 cls += "bg-white border-yellow-100 text-stone-700 hover:bg-yellow-50 hover:border-yellow-300 active:scale-90 ";

                    return (
                      <div key={key} className={cls} onClick={() => !encontrada && handleCelda(r, c)}>
                        {letra}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          {/* Lista de palabras */}
          <div className="w-full max-w-xl bg-white rounded-2xl shadow-md border border-yellow-100 p-5">
            <h2 className="font-bold text-yellow-800 text-xs uppercase tracking-widest border-b-2 border-yellow-400 pb-2 mb-4">
              Palabras a encontrar
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {PALABRAS.map((p) => {
                const enc = encontradas.includes(p);
                const col = COLORES[p];
                return (
                  <div
                    key={p}
                    className={`flex items-center gap-2 px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all duration-300
                      ${enc ? `${col.found} line-through opacity-60 found-flash` : "bg-stone-50 text-stone-600 border border-stone-200"}`}
                  >
                    <span className={`w-2 h-2 rounded-full flex-shrink-0 ${enc ? col.bg : "bg-stone-300"}`} />
                    {p}
                    {enc && <span className="ml-auto">✓</span>}
                  </div>
                );
              })}
            </div>
          </div>

          <button
            onClick={reiniciar}
            className="px-8 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 active:scale-95 text-white font-bold text-sm uppercase tracking-widest shadow-md transition-all"
          >
            🔄 Reiniciar
          </button>
        </main>
      </div>

      {/* Modal victoria */}
      {showWin && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="win-pop bg-gradient-to-br from-amber-500 to-yellow-600 rounded-3xl p-10 max-w-xs w-11/12 text-center shadow-2xl border border-yellow-300/30">
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="font-bold text-white text-3xl mb-2 sora">¡Felicidades!</h2>
            <p className="text-yellow-100 text-sm mb-8">¡Encontraste las {PALABRAS.length} palabras!</p>
            <button onClick={reiniciar} className="w-full py-3 rounded-2xl bg-white text-amber-700 font-bold text-base hover:bg-yellow-50 active:scale-95 transition-all">
              Jugar de nuevo
            </button>
          </div>
        </div>
      )}
    </>
  );
}
