import React from "react";

export function HeroProgress({ currentDay, openedCount, progressPercent }) {
  return (
    <section className="text-center max-w-3xl mx-auto mb-8">
      <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-forest-dark/80 border border-xmas-gold/40 text-xmas-mustard text-xs font-semibold tracking-wide uppercase mb-4">
        <span className="w-2 h-2 rounded-full bg-xmas-gold animate-pulse" />
        Edición Festiva • 24 Días de Sorpresas
      </div>

      <h1 className="leading-none select-none">
        <span className="block font-display text-5xl sm:text-6xl md:text-7xl text-cream drop-shadow-[0_4px_12px_rgba(0,0,0,0.35)]">
          Christmas
        </span>
        <span className="block font-condensed font-bold text-3xl sm:text-4xl md:text-5xl uppercase advent-outline mt-1">
          ADVENT CALENDAR
        </span>
      </h1>

      <p className="mt-4 text-cream/85 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
        Descubre una nueva sorpresa cada día del 1 al 24 de diciembre. Abre las casillas disponibles para desbloquear descuentos exclusivos, retos diarios, curiosidades y puntos festivos.
      </p>

      {/* Indicador y barra de progreso dorada */}
      <div className="mt-7 bg-forest-dark/75 border border-xmas-gold/30 rounded-2xl p-4 sm:p-5 shadow-lg text-left">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-semibold mb-2.5">
          <span className="text-cream">
            Progreso: Día {currentDay} de 24 completado •{" "}
            <span className="text-xmas-mustard">
              {openedCount} {openedCount === 1 ? "Regalo abierto" : "Regalos abiertos"}
            </span>
          </span>
          <span className="text-xmas-mustard font-bold">{progressPercent}%</span>
        </div>
        <div className="w-full h-3.5 bg-forest rounded-full overflow-hidden border border-cream/10 p-0.5">
          <div
            className="h-full rounded-full transition-all duration-500 ease-out"
            style={{
              width: `${Math.max(openedCount > 0 ? 4 : 0, progressPercent)}%`,
              background: "linear-gradient(90deg, #E5B85C 0%, #FACC15 100%)",
            }}
          />
        </div>
      </div>
    </section>
  );
}
