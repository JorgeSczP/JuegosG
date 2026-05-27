import { useState, useEffect } from "react";

const PALABRAS_MAPA = {
  LOGISTICA:   ["0,11","0,12","0,13","0,14","0,15","0,16","0,17","0,18","0,19"],
  DECISION:    ["2,6","2,7","2,8","2,9","2,10","2,11","2,12","2,13"],
  MERCADO:     ["5,9","5,10","5,11","5,12","5,13","5,14","5,15"],
  PROCESO:     ["6,9","6,10","6,11","6,12","6,13","6,14","6,15"],
  RESULTADOS:  ["7,2","7,3","7,4","7,5","7,6","7,7","7,8","7,9","7,10","7,11"],
  PRESUPUESTO: ["9,8","9,9","9,10","9,11","9,12","9,13","9,14","9,15","9,16","9,17","9,18"],
  FINANZAS:    ["11,3","11,4","11,5","11,6","11,7","11,8","11,9","11,10"],
  MISION:      ["11,15","11,16","11,17","11,18","11,19","11,20"],
  EQUIPO:      ["12,4","12,5","12,6","12,7","12,8","12,9"],
  OBJETIVOS:   ["15,3","15,4","15,5","15,6","15,7","15,8","15,9","15,10","15,11"],
  MOTIVACION:  ["21,4","21,5","21,6","21,7","21,8","21,9","21,10","21,11","21,12","21,13"],
  CAPITAL:     ["0,21","1,21","2,21","3,21","4,21","5,21","6,21"],
  RECURSO:     ["0,3","1,3","2,3","3,3","4,3","5,3","6,3"],
  VISION:      ["4,20","5,20","6,20","7,20","8,20","9,20"],
  GESTION:     ["11,2","12,2","13,2","14,2","15,2","16,2","17,2"],
  MARKETING:   ["13,0","14,0","15,0","16,0","17,0","18,0","19,0","20,0","21,0"],
  INVERSION:   ["11,21","12,21","13,21","14,21","15,21","16,21","17,21","18,21","19,21"],
  CALIDAD:     ["15,17","16,17","17,17","18,17","19,17","20,17","21,17"],
};

const PALABRAS = Object.keys(PALABRAS_MAPA);

const TABLERO_DATA = [
  ["U","D","A","R","X","I","H","H","E","X","D","L","O","G","I","S","T","I","C","A","V","C"],
  ["X","R","C","E","S","N","B","A","C","G","H","Q","T","A","R","G","W","U","W","R","N","A"],
  ["H","O","S","C","I","Z","D","E","C","I","S","I","O","N","A","Y","Z","F","W","N","K","P"],
  ["I","E","G","U","Y","K","D","C","M","D","L","L","T","I","Z","B","X","O","R","D","M","I"],
  ["C","R","J","R","U","T","L","S","G","W","C","B","V","H","Y","J","C","H","D","M","V","T"],
  ["I","O","U","S","L","F","L","L","G","M","E","R","C","A","D","O","V","I","W","V","I","A"],
  ["U","C","T","O","U","F","R","X","H","P","R","O","C","E","S","O","F","O","M","I","S","L"],
  ["U","W","R","E","S","U","L","T","A","D","O","S","R","H","V","K","Y","Y","B","H","I","B"],
  ["Z","K","M","I","C","G","S","W","K","G","U","P","M","U","O","E","I","E","H","X","O","R"],
  ["R","I","X","S","N","S","M","L","P","R","E","S","U","P","U","E","S","T","O","H","N","E"],
  ["Q","P","C","Y","B","D","E","U","F","Z","V","N","T","C","M","M","T","O","Q","I","R","A"],
  ["V","X","G","F","I","N","A","N","Z","A","S","D","V","R","Y","M","I","S","I","O","N","I"],
  ["I","Y","E","U","E","Q","U","I","P","O","K","D","J","N","F","O","A","X","X","I","Q","N"],
  ["M","Y","S","F","Q","D","U","J","U","Q","T","G","E","L","Y","F","R","Y","Q","A","T","V"],
  ["A","K","T","P","A","D","L","Z","J","H","B","H","S","C","C","X","P","C","Y","R","Y","E"],
  ["R","E","I","O","B","J","E","T","I","V","O","S","E","V","P","R","F","C","I","Q","T","R"],
  ["K","N","O","G","R","Y","X","W","G","W","J","M","V","U","L","O","Q","A","O","D","H","S"],
  ["E","H","N","C","K","A","S","R","H","S","H","A","C","W","U","B","H","L","C","B","K","I"],
  ["T","C","Q","H","I","V","P","G","R","E","X","S","S","P","H","Z","P","I","Z","N","G","O"],
  ["I","D","D","V","N","L","N","N","O","X","B","V","U","U","D","B","M","D","X","K","Z","N"],
  ["N","D","H","G","G","R","O","E","N","F","I","O","H","C","O","Z","R","A","D","B","U","R"],
  ["G","A","C","Y","M","O","T","I","V","A","C","I","O","N","H","F","N","D","P","P","G","M"],
];

const CELDA_A_PALABRA = {};
Object.entries(PALABRAS_MAPA).forEach(([palabra, coords]) => {
  coords.forEach((coord) => { CELDA_A_PALABRA[coord] = palabra; });
});

const COLORES = {
  LOGISTICA:   { bg: "bg-yellow-400",   ring: "ring-yellow-300",   found: "bg-yellow-100 text-yellow-800" },
  DECISION:    { bg: "bg-sky-500",      ring: "ring-sky-300",      found: "bg-sky-100 text-sky-800" },
  MERCADO:     { bg: "bg-emerald-500",  ring: "ring-emerald-300",  found: "bg-emerald-100 text-emerald-800" },
  PROCESO:     { bg: "bg-orange-500",   ring: "ring-orange-300",   found: "bg-orange-100 text-orange-800" },
  RESULTADOS:  { bg: "bg-pink-500",     ring: "ring-pink-300",     found: "bg-pink-100 text-pink-800" },
  PRESUPUESTO: { bg: "bg-violet-500",   ring: "ring-violet-300",   found: "bg-violet-100 text-violet-800" },
  FINANZAS:    { bg: "bg-teal-500",     ring: "ring-teal-300",     found: "bg-teal-100 text-teal-800" },
  MISION:      { bg: "bg-rose-500",     ring: "ring-rose-300",     found: "bg-rose-100 text-rose-800" },
  EQUIPO:      { bg: "bg-cyan-500",     ring: "ring-cyan-300",     found: "bg-cyan-100 text-cyan-800" },
  OBJETIVOS:   { bg: "bg-lime-500",     ring: "ring-lime-300",     found: "bg-lime-100 text-lime-800" },
  MOTIVACION:  { bg: "bg-amber-500",    ring: "ring-amber-300",    found: "bg-amber-100 text-amber-800" },
  CAPITAL:     { bg: "bg-indigo-500",   ring: "ring-indigo-300",   found: "bg-indigo-100 text-indigo-800" },
  RECURSO:     { bg: "bg-green-600",    ring: "ring-green-300",    found: "bg-green-100 text-green-800" },
  VISION:      { bg: "bg-purple-500",   ring: "ring-purple-300",   found: "bg-purple-100 text-purple-800" },
  GESTION:     { bg: "bg-blue-500",     ring: "ring-blue-300",     found: "bg-blue-100 text-blue-800" },
  MARKETING:   { bg: "bg-red-500",      ring: "ring-red-300",      found: "bg-red-100 text-red-800" },
  INVERSION:   { bg: "bg-fuchsia-500",  ring: "ring-fuchsia-300",  found: "bg-fuchsia-100 text-fuchsia-800" },
  CALIDAD:     { bg: "bg-stone-600",    ring: "ring-stone-300",    found: "bg-stone-100 text-stone-800" },
};

export default function SopaLetrasCinco() {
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

  const col1 = PALABRAS.slice(0, 9);
  const col2 = PALABRAS.slice(9);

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

      <div className="sora min-h-screen flex flex-col" style={{ background: "linear-gradient(160deg,#f0fdf4 0%,#dcfce7 40%,#f0fdf4 100%)" }}>

        {/* Header */}
        <header className="flex items-center gap-3 px-5 py-3 bg-white/80 backdrop-blur border-b border-green-100 sticky top-0 z-10">
          <button onClick={() => window.history.back()} className="px-3 py-1.5 rounded-lg bg-green-50 hover:bg-green-100 text-green-800 font-semibold text-sm border border-green-200 transition-colors">
            ← Volver
          </button>
          <h1 className="mono font-bold text-green-900 tracking-widest text-sm sm:text-base uppercase">
            🔤 Sopa de Letras
          </h1>
        </header>

        <main className="flex-1 flex flex-col items-center px-3 py-5 gap-5 pb-12">

          {/* Barra de progreso */}
          <div className="w-full max-w-2xl bg-white rounded-2xl border border-green-100 shadow-sm px-4 py-3">
            <div className="flex justify-between text-xs font-bold text-stone-500 mb-2">
              <span>Progreso</span>
              <span className="text-green-700">{encontradas.length} / {PALABRAS.length} palabras</span>
            </div>
            <div className="h-3 bg-stone-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-green-500 to-emerald-400 rounded-full transition-all duration-500"
                style={{ width: `${(encontradas.length / PALABRAS.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Tablero */}
          <div className="bg-white rounded-2xl shadow-lg border border-green-100 p-3 overflow-x-auto w-full max-w-2xl">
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
                    if (encontrada)       cls += `${col.bg} border-transparent text-white `;
                    else if (sel && col)  cls += `${col.bg} border-transparent text-white ring-2 ${col.ring} `;
                    else if (sel)         cls += "bg-green-600 border-transparent text-white ring-2 ring-green-400 ";
                    else                  cls += "bg-white border-green-100 text-stone-700 hover:bg-green-50 hover:border-green-300 active:scale-90 ";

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

          {/* Lista de palabras en 2 columnas */}
          <div className="w-full max-w-2xl bg-white rounded-2xl shadow-md border border-green-100 p-5">
            <h2 className="font-bold text-green-800 text-xs uppercase tracking-widest border-b-2 border-green-700 pb-2 mb-4">
              Palabras a encontrar
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {PALABRAS.map((p) => {
                const enc = encontradas.includes(p);
                const col = COLORES[p];
                return (
                  <div
                    key={p}
                    className={`flex items-center gap-2 px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all duration-300 ${enc ? `${col.found} line-through opacity-60 found-flash` : "bg-stone-50 text-stone-600 border border-stone-200"}`}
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
            className="px-8 py-3 rounded-xl bg-green-700 hover:bg-green-600 active:scale-95 text-white font-bold text-sm uppercase tracking-widest shadow-md transition-all"
          >
            🔄 Reiniciar
          </button>
        </main>
      </div>

      {/* Modal victoria */}
      {showWin && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="win-pop bg-gradient-to-br from-green-800 to-emerald-900 rounded-3xl p-10 max-w-xs w-11/12 text-center shadow-2xl border border-emerald-500/30">
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="font-bold text-white text-3xl mb-2 sora">¡Felicidades!</h2>
            <p className="text-emerald-200 text-sm mb-8">¡Encontraste las {PALABRAS.length} palabras!</p>
            <button onClick={reiniciar} className="w-full py-3 rounded-2xl bg-white text-green-800 font-bold text-base hover:bg-green-50 active:scale-95 transition-all">
              Jugar de nuevo
            </button>
          </div>
        </div>
      )}
    </>
  );
}