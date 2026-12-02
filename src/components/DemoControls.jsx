import React from "react";

const FILTERS = [
  { id: "all", label: "Todos" },
  { id: "available", label: "Disponibles" },
  { id: "opened", label: "Abiertos" },
  { id: "locked", label: "Bloqueados" },
];

export function DemoControls({
  demoMode,
  simulatedDay,
  systemDay,
  filter,
  onToggleDemo,
  onChangeSimulatedDay,
  onChangeFilter,
  onUnlockAll,
  onReset,
}) {
  return (
    <section
      aria-label="Controles de simulación y filtros"
      className="mb-7 bg-forest-dark/80 border border-cream/15 rounded-2xl p-4 space-y-3 shadow-md"
    >
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onToggleDemo}
            className={`inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-all ${
              demoMode
                ? "bg-xmas-mustard text-forest-dark border-xmas-mustard shadow"
                : "bg-forest text-cream border-cream/20 hover:border-xmas-mustard/60"
            }`}
          >
            <span className={`w-2.5 h-2.5 rounded-full ${demoMode ? "bg-forest-dark" : "bg-xmas-mint"}`} />
            {demoMode ? "Modo Demo: ACTIVO" : "Modo Demo: DESACTIVADO (Fecha real)"}
          </button>

          <span className="text-xs text-cream/75">
            {demoMode
              ? `Simulando que hoy es ${simulatedDay} de diciembre`
              : systemDay > 0
              ? `Fecha del sistema: ${systemDay} de diciembre`
              : "Fuera de diciembre (activa Modo Demo para probar)"}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {demoMode && (
            <label className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-cream bg-forest/80 px-3 py-1.5 rounded-xl border border-cream/15">
              <span>Día actual:</span>
              <input
                type="range"
                min="0"
                max="24"
                value={simulatedDay}
                onChange={(e) => onChangeSimulatedDay(Number(e.target.value))}
                className="w-28 sm:w-36 accent-xmas-mustard cursor-pointer"
              />
              <span className="inline-block min-w-[2.2rem] text-center px-1.5 py-0.5 rounded bg-xmas-mustard text-forest-dark font-bold">
                {simulatedDay}
              </span>
            </label>
          )}

          <button
            type="button"
            onClick={onUnlockAll}
            className="px-3 py-2 rounded-xl text-xs font-semibold bg-xmas-mint/20 hover:bg-xmas-mint/35 text-cream border border-xmas-mint/50 transition-colors"
          >
            Desbloquear 24 días
          </button>

          <button
            type="button"
            onClick={onReset}
            className="px-3 py-2 rounded-xl text-xs font-semibold bg-cream/10 hover:bg-xmas-red/40 text-cream border border-cream/15 transition-colors"
          >
            Reiniciar regalos
          </button>
        </div>
      </div>

      {/* Filtros rápidos de estado */}
      <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-cream/10">
        <span className="text-xs font-semibold text-cream/70 mr-1">Filtrar vista:</span>
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => onChangeFilter(f.id)}
            className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
              filter === f.id
                ? "bg-cream text-forest-dark"
                : "bg-forest/70 text-cream/80 hover:text-cream border border-cream/15"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>
    </section>
  );
}
