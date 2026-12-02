import React from "react";
import { ADVENT_DAYS } from "../data/adventDays";

export function RewardsModal({ isOpen, openedDays, favoriteDays, onClose, onSelectAndCopy }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-cream text-forest-dark rounded-2xl max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl border-2 border-xmas-gold overflow-hidden">
        <div className="px-6 py-4 bg-forest-dark text-cream flex items-center justify-between">
          <h2 className="font-display text-2xl">Tus Premios Diarios</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-cream/10 hover:bg-cream/20 flex items-center justify-center font-bold"
          >
            ✕
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-3">
          {openedDays.length === 0 ? (
            <p className="text-center py-8 text-forest/75 text-sm">
              Aún no has abierto ningún regalo. ¡Haz clic en un día disponible del calendario para reclamar tu primera sorpresa!
            </p>
          ) : (
            openedDays.map((d) => {
              const reward = ADVENT_DAYS.find((x) => x.day === d);
              if (!reward) return null;
              const isFav = favoriteDays.includes(d);
              return (
                <div
                  key={d}
                  className="p-4 rounded-xl border border-forest/15 bg-white/75 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-xmas-red text-cream text-xs font-bold">
                        Día {reward.day}
                      </span>
                      <h3 className="font-bold text-sm text-forest-dark">{reward.rewardTitle}</h3>
                      {isFav && <span title="Favorito">❤️</span>}
                    </div>
                    <p className="text-xs text-forest/80 mt-1">{reward.rewardDescription}</p>
                  </div>
                  <button
                    onClick={() => onSelectAndCopy(reward)}
                    className="shrink-0 px-3 py-1.5 rounded-lg bg-forest text-cream text-xs font-mono font-bold hover:bg-xmas-mint transition-colors"
                  >
                    {reward.code} • Copiar
                  </button>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

export function HowToModal({ isOpen, onClose, onReplayWelcome }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-cream text-forest-dark rounded-2xl max-w-lg w-full shadow-2xl border-2 border-xmas-gold overflow-hidden">
        <div className="px-6 py-4 bg-forest-dark text-cream flex items-center justify-between">
          <h2 className="font-display text-2xl">Cómo Jugar</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-cream/10 hover:bg-cream/20 flex items-center justify-center font-bold"
          >
            ✕
          </button>
        </div>
        <div className="p-6 space-y-4 text-sm text-forest/90">
          <div className="flex gap-3">
            <span className="w-7 h-7 rounded-full bg-xmas-red text-cream font-bold flex items-center justify-center shrink-0">
              1
            </span>
            <p>
              <strong>Abre un día disponible:</strong> Cada día de diciembre desbloquea una casilla nueva con borde dorado brillante.
            </p>
          </div>
          <div className="flex gap-3">
            <span className="w-7 h-7 rounded-full bg-xmas-mint text-cream font-bold flex items-center justify-center shrink-0">
              2
            </span>
            <p>
              <strong>Suma puntos y completa retos:</strong> Al abrir cada regalo sumas puntos base y puedes completar el reto diario para ganar <strong>+3 Puntos extra</strong>.
            </p>
          </div>
          <div className="flex gap-3">
            <span className="w-7 h-7 rounded-full bg-xmas-mustard text-forest-dark font-bold flex items-center justify-center shrink-0">
              3
            </span>
            <p>
              <strong>Modo Demo y Efectos:</strong> Usa el interruptor de Modo Demo para probar días bloqueados o el Día 24, y activa la nieve o los sonidos festivos en la barra superior.
            </p>
          </div>
          <div className="pt-2 border-t border-forest/15 flex justify-end">
            <button
              type="button"
              onClick={() => {
                onClose();
                onReplayWelcome();
              }}
              className="px-4 py-2 rounded-xl bg-forest text-cream text-xs font-bold hover:bg-xmas-mint transition-colors"
            >
              ✉️ Ver postal de bienvenida
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function LoginModal({ isOpen, loginInput, onChangeInput, onSubmit, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-cream text-forest-dark rounded-2xl max-w-sm w-full shadow-2xl border-2 border-xmas-gold overflow-hidden">
        <div className="px-6 py-4 bg-forest-dark text-cream flex items-center justify-between">
          <h2 className="font-display text-2xl">Iniciar Sesión</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-cream/10 hover:bg-cream/20 flex items-center justify-center font-bold"
          >
            ✕
          </button>
        </div>
        <form onSubmit={onSubmit} className="p-6 space-y-4">
          <p className="text-xs text-forest/80">
            Ingresa tu nombre para personalizar tu calendario y guardar tus puntos y retos en este navegador.
          </p>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wide mb-1.5">Tu Nombre</label>
            <input
              type="text"
              required
              placeholder="Ej. Sofía"
              value={loginInput}
              onChange={(e) => onChangeInput(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-forest/25 bg-white text-forest-dark focus:outline-none focus:ring-2 focus:ring-xmas-red text-sm"
            />
          </div>
          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-xmas-red hover:bg-red-700 text-cream font-bold text-sm transition-colors"
          >
            Entrar al Calendario
          </button>
        </form>
      </div>
    </div>
  );
}
