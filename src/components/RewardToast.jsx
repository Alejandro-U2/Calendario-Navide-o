import React, { useEffect, useState } from "react";
import matchaCouponImage from "../assets/matcha-coupon.jpeg?no-inline";

const printableDrawingImage = `${import.meta.env.BASE_URL}img/mickey-navidad.jfif`;

export function RewardToast({
  activeReward,
  onClose,
}) {
  const [isCouponRevealed, setIsCouponRevealed] = useState(false);

  useEffect(() => {
    setIsCouponRevealed(false);
  }, [activeReward?.day]);

  if (!activeReward) return null;

  return (
    <aside
      role="dialog"
      aria-modal="true"
      aria-label={`Recompensa del día ${activeReward.day}`}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/65 p-4 backdrop-blur-sm animate-toast-in"
    >
      <div className="w-full max-w-2xl max-h-[calc(100vh-2rem)] overflow-y-auto bg-cream text-forest-dark rounded-2xl shadow-2xl border-2 border-xmas-gold">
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

          <button
            type="button"
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-black/15 hover:bg-black/25 flex items-center justify-center font-bold text-sm transition-colors"
            aria-label="Cerrar recompensa"
          >
            ✕
          </button>
        </div>

        {/* Cuerpo de recompensa */}
        <div className="p-5 space-y-3.5">
          <div>
            <h3 className="font-bold text-lg text-xmas-red leading-snug">{activeReward.rewardTitle}</h3>
            <p className="mt-1 text-sm text-forest/90 leading-relaxed">{activeReward.rewardDescription}</p>
          </div>

          {activeReward.day === 1 && (
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => setIsCouponRevealed(true)}
                aria-label={isCouponRevealed ? "Cupón de matcha revelado" : "Presiona para revelar el cupón de matcha"}
                aria-pressed={isCouponRevealed}
                className="group relative block w-full overflow-hidden rounded-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-xmas-gold"
              >
                <img
                  src={matchaCouponImage}
                  alt="Cupón navideño válido para canjear un matcha el 1 de diciembre"
                  className={`w-full transition-all duration-700 ${
                    isCouponRevealed ? "blur-0" : "blur-sm scale-[1.02]"
                  }`}
                />
                {!isCouponRevealed && (
                  <span className="absolute inset-0 flex items-center justify-center bg-forest-dark/25 text-cream font-bold text-sm sm:text-base">
                    Toca para revelar tu cupón ✨
                  </span>
                )}
              </button>
              {isCouponRevealed && (
                <>
                  <a
                    href={matchaCouponImage}
                    download="cupon-matcha.jpg"
                    className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl bg-forest text-cream text-sm font-bold hover:bg-xmas-mint transition-colors"
                  >
                    <svg viewBox="0 0 20 20" className="w-5 h-5 fill-current" aria-hidden="true">
                      <path d="M10 2a1 1 0 011 1v7.586l2.293-2.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 10.586V3a1 1 0 011-1zM4 14a1 1 0 011 1v1h10v-1a1 1 0 112 0v2a1 1 0 01-1 1H4a1 1 0 01-1-1v-2a1 1 0 011-1z" />
                    </svg>
                    Descargar cupón
                  </a>
                  <p className="text-center text-xs text-forest/70">
                    Si la descarga no inicia, mantén presionada la imagen para guardarla.
                  </p>
                </>
              )}
            </div>
          )}

          {activeReward.day === 2 && (
            <div className="space-y-3">
              <img
                src={printableDrawingImage}
                alt="Dibujo navideño para colorear"
                className="max-h-96 w-full rounded-xl border border-forest/10 bg-white object-contain"
              />
              <p className="text-center text-sm text-forest/90">
                Presiona Descargar para guardar el dibujo e imprimirlo. ¡Qué emoción compartir esta tarde contigo!
              </p>
              <a
                href={printableDrawingImage}
                download="dibujo-navideno-para-colorear.jfif"
                className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl bg-forest text-cream text-sm font-bold hover:bg-xmas-mint transition-colors"
              >
                <svg viewBox="0 0 20 20" className="w-5 h-5 fill-current" aria-hidden="true">
                  <path d="M10 2a1 1 0 011 1v7.586l2.293-2.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 10.586V3a1 1 0 011-1zM4 14a1 1 0 011 1v1h10v-1a1 1 0 112 0v2a1 1 0 01-1 1H4a1 1 0 01-1-1v-2a1 1 0 011-1z" />
                </svg>
                Descargar dibujo
              </a>
            </div>
          )}

          {/* Datos y reto como contenido de texto */}
          {(activeReward.funFact || activeReward.challenge) && (
            <div className="rounded-xl bg-white/80 border border-forest/10 p-3 space-y-2 text-xs text-forest/90">
              {activeReward.funFact && (
                <p>
                  <strong className="text-xmas-wine">Dato navideño:</strong> {activeReward.funFact}
                </p>
              )}
              {activeReward.challenge && (
                <p className={activeReward.funFact ? "pt-2 border-t border-forest/10" : ""}>
                  <strong className="text-forest-dark">Reto del día:</strong> {activeReward.challenge}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
