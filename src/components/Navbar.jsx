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
    <header className="sticky top-0 z-30 bg-forest-dark/90 backdrop-blur-md border-b border-xmas-gold/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Izquierda: Pino + Título */}
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            onScrollTo("inicio");
          }}
          className="flex items-center gap-2.5 group shrink-0"
        >
          <span className="w-9 h-9 rounded-lg bg-forest border border-xmas-gold/40 flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
              <polygon points="12,2 6,10 18,10" fill="#34A08C" />
              <polygon points="12,7 4.5,16 19.5,16" fill="#34A08C" />
              <polygon points="12,12 3.5,20 20.5,20" fill="#E5B85C" fillOpacity="0.9" />
              <rect x="10.5" y="20" width="3" height="2.5" fill="#7F1D1D" />
              <circle cx="12" cy="2" r="1.4" fill="#FACC15" />
            </svg>
          </span>
          <span className="font-condensed font-bold tracking-wider text-lg sm:text-xl text-cream">
            MERRY CALENDAR
          </span>
        </a>

        {/* Centro: Enlaces */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-cream/85">
          <button onClick={() => onScrollTo("inicio")} className="hover:text-xmas-mustard transition-colors">
            Inicio
          </button>
          <button onClick={() => onScrollTo("calendario")} className="hover:text-xmas-mustard transition-colors">
            El Calendario
          </button>
          <button onClick={onOpenRewards} className="hover:text-xmas-mustard transition-colors">
            Premios Diarios
          </button>
          <button onClick={onOpenHowTo} className="hover:text-xmas-mustard transition-colors">
            Cómo Jugar
          </button>
        </nav>

        {/* Derecha: Efectos + Puntos + Sesión */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleSnow}
            title={snowEnabled ? "Desactivar nevada" : "Activar nevada"}
            className={`px-2.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
              snowEnabled
                ? "bg-xmas-mint/25 border-xmas-mint text-cream"
                : "bg-forest/70 border-cream/15 text-cream/70 hover:text-cream"
            }`}
          >
            ❄️ <span className="hidden sm:inline">Nieve</span>
          </button>

          <button
            type="button"
            onClick={onToggleSound}
            title={soundEnabled ? "Silenciar efectos" : "Activar sonidos festivos"}
            className={`px-2.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
              soundEnabled
                ? "bg-xmas-mustard/20 border-xmas-mustard/60 text-xmas-mustard"
                : "bg-forest/70 border-cream/15 text-cream/70 hover:text-cream"
            }`}
          >
            {soundEnabled ? "🔔" : "🔕"}
          </button>

          <div
            title="Puntos acumulados por tus regalos abiertos"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-xmas-mustard/15 border border-xmas-mustard/60 text-xmas-mustard text-xs sm:text-sm font-bold"
          >
            <svg viewBox="0 0 20 20" className="w-4 h-4 fill-current">
              <path d="M10 1.5l2.47 5.01 5.53.8-4 3.9.94 5.51L10 14.12l-4.94 2.6.94-5.51-4-3.9 5.53-.8L10 1.5z" />
            </svg>
            <span>{totalPoints} Puntos</span>
          </div>

          {userName ? (
            <button
              onClick={onLogout}
              title="Clic para cerrar sesión"
              className="px-3.5 py-1.5 rounded-full bg-cream text-forest font-bold text-xs sm:text-sm hover:bg-xmas-mustard transition-colors"
            >
              Hola, {userName}
            </button>
          ) : (
            <button
              onClick={onOpenLogin}
              className="px-3.5 sm:px-4 py-1.5 rounded-full bg-xmas-red hover:bg-red-600 text-cream font-semibold text-xs sm:text-sm shadow-sm transition-colors border border-cream/15"
            >
              Iniciar Sesión
            </button>
          )}
        </div>
      </div>

      {/* Sub-barra móvil/tablet */}
      <div className="lg:hidden flex items-center justify-center gap-5 py-2 border-t border-xmas-gold/15 text-xs font-medium text-cream/85">
        <button onClick={() => onScrollTo("inicio")} className="hover:text-xmas-mustard">
          Inicio
        </button>
        <button onClick={() => onScrollTo("calendario")} className="hover:text-xmas-mustard">
          El Calendario
        </button>
        <button onClick={onOpenRewards} className="hover:text-xmas-mustard">
          Premios Diarios
        </button>
        <button onClick={onOpenHowTo} className="hover:text-xmas-mustard">
          Cómo Jugar
        </button>
      </div>
    </header>
  );
}
