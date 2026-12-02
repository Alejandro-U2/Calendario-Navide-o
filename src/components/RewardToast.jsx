import React from "react";

export function RewardToast({
  activeReward,
  copiedCode,
  isFavorite,
  isChallengeDone,
  onCopyCode,
  onToggleFavorite,
  onToggleChallenge,
  onClose,
}) {
  if (!activeReward) return null;

  return (
    <aside
      role="dialog"
      aria-label={`Recompensa del día ${activeReward.day}`}
      className="fixed bottom-4 right-4 left-4 sm:left-auto sm:w-[420px] z-40 animate-toast-in"
    >
      <div className="bg-cream text-forest-dark rounded-2xl shadow-2xl border-2 border-xmas-gold overflow-hidden">
        {/* Franja superior */}
        <div
          className="px-4 py-3 flex items-center justify-between"
          style={{
            backgroundColor: activeReward.bgColor,
            color: activeReward.textColor,
          }}
        >
          <div className="flex items-center gap-2">
            <span className="font-slab text-lg">Día {activeReward.day}</span>
            {activeReward.isSpecial && (
              <span className="px-2 py-0.5 rounded-full bg-xmas-gold text-forest-dark text-[10px] font-extrabold uppercase">
                Gran Premio
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onToggleFavorite(activeReward.day)}
              title={isFavorite ? "Quitar de favoritos" : "Guardar en favoritos"}
              className="w-7 h-7 rounded-full bg-black/15 hover:bg-black/25 flex items-center justify-center text-sm transition-colors"
            >
              {isFavorite ? "❤️" : "🤍"}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-7 h-7 rounded-full bg-black/15 hover:bg-black/25 flex items-center justify-center font-bold text-sm transition-colors"
              aria-label="Cerrar recompensa"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Cuerpo de recompensa */}
        <div className="p-5 space-y-3.5">
          <div>
            <h3 className="font-bold text-lg text-xmas-red leading-snug">{activeReward.rewardTitle}</h3>
            <p className="mt-1 text-sm text-forest/90 leading-relaxed">{activeReward.rewardDescription}</p>
          </div>

          {/* Código promocional y botón Copiar */}
          <div className="p-3 rounded-xl bg-forest/5 border border-dashed border-forest/30 flex items-center justify-between gap-3">
            <div>
              <span className="block text-[10px] uppercase tracking-wider font-bold text-forest/65">
                Código de regalo
              </span>
              <span className="font-mono font-extrabold text-base tracking-wider text-forest-dark">
                {activeReward.code}
              </span>
            </div>

            <button
              type="button"
              onClick={() => onCopyCode(activeReward.code)}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 shrink-0 ${
                copiedCode
                  ? "bg-emerald-600 text-white"
                  : "bg-xmas-red hover:bg-red-700 text-cream shadow-sm"
              }`}
            >
              {copiedCode ? (
                <>
                  <svg viewBox="0 0 20 20" className="w-4 h-4 fill-current">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  ¡Copiado!
                </>
              ) : (
                <>
                  <svg viewBox="0 0 20 20" className="w-4 h-4 fill-current">
                    <path d="M8 2a2 2 0 00-2 2v1H5a2 2 0 00-2 2v9a2 2 0 002 2h7a2 2 0 002-2v-1h1a2 2 0 002-2V6.414A2 2 0 0016.414 5L14 2.586A2 2 0 0012.586 2H8zm5 3.414L14.586 7H13V5.414z" />
                  </svg>
                  Copiar Código
                </>
              )}
            </button>
          </div>

          {/* Dato curioso + Mini reto diario (+3 Puntos) */}
          <div className="rounded-xl bg-white/80 border border-forest/10 p-3 space-y-2 text-xs text-forest/90">
            <p>
              <strong className="text-xmas-wine">Dato navideño:</strong> {activeReward.funFact}
            </p>
            <div className="pt-2 border-t border-forest/10 flex items-start justify-between gap-2">
              <p>
                <strong className="text-forest-dark">Reto del día:</strong> {activeReward.challenge}
              </p>
              <button
                type="button"
                onClick={() => onToggleChallenge(activeReward.day)}
                className={`shrink-0 px-2.5 py-1 rounded-lg font-bold transition-colors ${
                  isChallengeDone
                    ? "bg-emerald-600 text-white"
                    : "bg-xmas-mustard text-forest-dark hover:bg-yellow-400"
                }`}
              >
                {isChallengeDone ? "✓ +3 pts" : "Completar (+3)"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
