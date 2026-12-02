import React from "react";

export function Navbar({
  totalPoints,
  userName,
  snowEnabled,
  soundEnabled,
  onToggleSnow,
  onToggleSound,
  onScrollTo,
  onOpenRewards,
  onOpenHowTo,
  onOpenLogin,
  onLogout,
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-xmas-gold/25 bg-gradient-to-r from-forest-dark via-forest-dark/95 to-forest-dark shadow-lg shadow-black/10 backdrop-blur-xl">
      <div aria-hidden="true" className="h-px bg-gradient-to-r from-transparent via-xmas-gold/70 to-transparent" />
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 min-h-[68px] flex items-center justify-between gap-2 sm:gap-5">
        {/* Izquierda: Pino + Título */}
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            onScrollTo("inicio");
          }}
          className="flex items-center gap-2.5 group shrink-0"
        >
          <span className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-xmas-mint/30 via-forest to-forest-dark border border-xmas-gold/45 flex items-center justify-center shadow-[0_4px_14px_rgba(0,0,0,0.22)] group-hover:-rotate-3 group-hover:scale-105 transition-transform">
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
              <polygon points="12,2 6,10 18,10" fill="#34A08C" />
              <polygon points="12,7 4.5,16 19.5,16" fill="#34A08C" />
              <polygon points="12,12 3.5,20 20.5,20" fill="#E5B85C" fillOpacity="0.9" />
              <rect x="10.5" y="20" width="3" height="2.5" fill="#7F1D1D" />
              <circle cx="12" cy="2" r="1.4" fill="#FACC15" />
            </svg>
            <span className="absolute -right-1 -top-1 text-[9px] text-xmas-gold" aria-hidden="true">✦</span>
          </span>
          <span className="flex flex-col gap-0.5">
            <span className="font-condensed font-bold tracking-[0.04em] sm:tracking-[0.08em] text-[13px] sm:text-lg text-cream leading-none whitespace-nowrap">
              MERRY CALENDAR
            </span>
            <span className="hidden sm:block text-[9px] font-semibold tracking-[0.2em] text-xmas-mustard/85 uppercase">
              24 días de magia
            </span>
          </span>
        </a>

        {/* Centro: Enlaces */}
        <nav aria-label="Navegación principal" className="hidden xl:flex items-center gap-1 rounded-full border border-cream/10 bg-black/10 p-1 text-[13px] font-semibold text-cream/80">
          <button onClick={() => onScrollTo("inicio")} className="rounded-full px-3.5 py-2 hover:bg-cream/10 hover:text-xmas-mustard transition-colors">
            Inicio
          </button>
          <button onClick={() => onScrollTo("calendario")} className="rounded-full px-3.5 py-2 hover:bg-cream/10 hover:text-xmas-mustard transition-colors">
            El Calendario
          </button>
          <button onClick={onOpenRewards} className="rounded-full px-3.5 py-2 hover:bg-cream/10 hover:text-xmas-mustard transition-colors">
            Premios Diarios
          </button>
          <button onClick={onOpenHowTo} className="rounded-full px-3.5 py-2 hover:bg-cream/10 hover:text-xmas-mustard transition-colors">
            Cómo Jugar
          </button>
        </nav>

        {/* Derecha: Efectos + Puntos + Sesión */}
        <div className="flex items-center gap-1 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleSnow}
            title={snowEnabled ? "Desactivar nevada" : "Activar nevada"}
            aria-label={snowEnabled ? "Desactivar nevada" : "Activar nevada"}
            aria-pressed={snowEnabled}
            className={`px-1.5 sm:px-3 py-2 rounded-full text-xs font-semibold border transition-all hover:-translate-y-0.5 ${
              snowEnabled
                ? "bg-xmas-mint/20 border-xmas-mint/70 text-cream shadow-[0_0_14px_rgba(52,160,140,0.16)]"
                : "bg-forest/70 border-cream/15 text-cream/70 hover:text-cream hover:border-cream/35"
            }`}
          >
            ❄️ <span className="hidden sm:inline">Nieve</span>
          </button>

          <button
            type="button"
            onClick={onToggleSound}
            title={soundEnabled ? "Silenciar efectos" : "Activar sonidos festivos"}
            aria-label={soundEnabled ? "Silenciar efectos" : "Activar sonidos festivos"}
            aria-pressed={soundEnabled}
            className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full text-sm border transition-all hover:-translate-y-0.5 ${
              soundEnabled
                ? "bg-xmas-mustard/15 border-xmas-mustard/50 text-xmas-mustard"
                : "bg-forest/70 border-cream/15 text-cream/70 hover:text-cream hover:border-cream/35"
            }`}
          >
            {soundEnabled ? "🔔" : "🔕"}
          </button>

          <div
            aria-label={`${totalPoints} puntos acumulados por tus regalos abiertos`}
            title="Puntos acumulados por tus regalos abiertos"
            className="inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-2 rounded-full bg-gradient-to-r from-xmas-mustard/20 to-xmas-mustard/10 border border-xmas-mustard/60 text-xmas-mustard text-xs sm:text-sm font-bold shadow-[0_3px_12px_rgba(229,184,92,0.1)]"
          >
            <svg viewBox="0 0 20 20" className="w-4 h-4 fill-current drop-shadow-sm">
              <path d="M10 1.5l2.47 5.01 5.53.8-4 3.9.94 5.51L10 14.12l-4.94 2.6.94-5.51-4-3.9 5.53-.8L10 1.5z" />
            </svg>
            <span className="hidden sm:inline">{totalPoints} Puntos</span>
            <span className="sm:hidden">{totalPoints}</span>
          </div>

          {userName ? (
            <button
              onClick={onLogout}
              title="Clic para cerrar sesión"
              className="max-w-16 sm:max-w-none truncate px-2 sm:px-3.5 py-2 rounded-full bg-cream text-forest font-bold text-xs sm:text-sm hover:bg-xmas-mustard transition-all hover:-translate-y-0.5"
            >
              Hola, {userName}
            </button>
          ) : (
            <button
              onClick={onOpenLogin}
              className="px-2.5 sm:px-4 py-2 rounded-full bg-gradient-to-r from-xmas-red to-[#A91F27] hover:brightness-110 text-cream font-bold text-xs sm:text-sm shadow-[0_4px_14px_rgba(200,40,40,0.25)] transition-all hover:-translate-y-0.5 border border-cream/20 whitespace-nowrap"
            >
              <span className="sm:hidden">Entrar</span>
              <span className="hidden sm:inline">Iniciar Sesión</span>
            </button>
          )}
        </div>
      </div>

      {/* Sub-barra móvil/tablet */}
      <nav aria-label="Navegación del calendario" className="xl:hidden flex items-center gap-1 overflow-x-auto px-3 py-2 border-t border-cream/10 bg-black/10 text-xs font-semibold text-cream/80 whitespace-nowrap sm:justify-center">
        <button onClick={() => onScrollTo("inicio")} className="shrink-0 rounded-full px-3 py-1.5 hover:bg-cream/10 hover:text-xmas-mustard transition-colors">
          Inicio
        </button>
        <button onClick={() => onScrollTo("calendario")} className="shrink-0 rounded-full px-3 py-1.5 hover:bg-cream/10 hover:text-xmas-mustard transition-colors">
          El Calendario
        </button>
        <button onClick={onOpenRewards} className="shrink-0 rounded-full px-3 py-1.5 hover:bg-cream/10 hover:text-xmas-mustard transition-colors">
          Premios Diarios
        </button>
        <button onClick={onOpenHowTo} className="shrink-0 rounded-full px-3 py-1.5 hover:bg-cream/10 hover:text-xmas-mustard transition-colors">
          Cómo Jugar
        </button>
      </nav>
    </header>
  );
}
