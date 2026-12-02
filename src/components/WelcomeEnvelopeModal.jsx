import React, { useEffect, useState } from "react";

export function WelcomeEnvelopeModal({ isOpen, userName, onComplete, onSkip }) {
  const [step, setStep] = useState(1);

  useEffect(() => {
    if (isOpen) {
      setStep(1);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const greeting = userName
    ? `¡Feliz Adviento, ${userName}!`
    : "¡Bienvenido a tu Calendario de Adviento!";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Bienvenida al Calendario de Adviento"
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div className="relative bg-cream text-forest-dark rounded-3xl max-w-lg w-full shadow-2xl border-2 border-xmas-gold overflow-hidden animate-toast-in">
        {/* Solapa superior estilo sobre navideño */}
        <div className="relative bg-forest-dark text-cream px-6 pt-6 pb-8 text-center overflow-hidden">
          {/* Patrón sutil de estrellas */}
          <div className="absolute inset-0 opacity-15 pointer-events-none" aria-hidden="true">
            <svg className="w-full h-full">
              <defs>
                <pattern id="welcome-stars" width="36" height="36" patternUnits="userSpaceOnUse">
                  <path d="M18 4 L19.5 16.5 L32 18 L19.5 19.5 L18 32 L16.5 19.5 L4 18 L16.5 16.5 Z" fill="#EAB308" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#welcome-stars)" />
            </svg>
          </div>

          <button
            type="button"
            onClick={onSkip}
            aria-label="Cerrar bienvenida"
            className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-cream/10 hover:bg-cream/20 flex items-center justify-center text-sm font-bold transition-colors"
          >
            ✕
          </button>

          {/* Sello / Ícono del sobre */}
          <div className="relative z-10 mx-auto w-14 h-14 rounded-2xl bg-xmas-red border-2 border-xmas-gold shadow-lg flex items-center justify-center mb-3">
            {step === 1 ? (
              <svg viewBox="0 0 24 24" className="w-7 h-7 text-cream" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M3 7l9 6 9-6" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="w-7 h-7 text-xmas-gold" fill="currentColor">
                <path d="M12 2l2.4 5.2L20 8l-4 3.9.9 5.6L12 14.8l-4.9 2.7.9-5.6L4 8l5.6-.8L12 2z" />
              </svg>
            )}
          </div>

          <span className="relative z-10 inline-block text-[11px] font-bold uppercase tracking-widest text-xmas-mustard">
            {step === 1 ? "Postal de Navidad • Paso 1 de 2" : "Guía rápida • Paso 2 de 2"}
          </span>

          <h2 className="relative z-10 font-display text-2xl sm:text-3xl text-cream mt-1 leading-tight">
            {step === 1 ? greeting : "¿Cómo funciona?"}
          </h2>
        </div>

        {/* Contenido dinámico según el paso */}
        <div className="p-6 sm:p-7">
          {step === 1 ? (
            <div className="space-y-4 text-center">
              <p className="text-base sm:text-lg font-semibold text-xmas-red leading-snug">
                24 días, 24 pequeños destellos de magia ✨
              </p>
              <p className="text-sm sm:text-base text-forest/90 leading-relaxed">
                La Navidad no es solo un día, sino la ilusión de cada pequeño momento que nos lleva hasta ella. Preparamos este calendario para acompañarte durante todo diciembre con una sorpresa diaria, retos bonitos y un motivo para sonreír cada mañana.
              </p>
              <div className="pt-1 flex items-center justify-center gap-2 text-xs text-forest/70">
                <span>🎄 Sorpresas diarias</span>
                <span>•</span>
                <span>🎁 Códigos y regalos</span>
                <span>•</span>
                <span>❄️ Ambiente festivo</span>
              </div>
            </div>
          ) : (
            <div className="space-y-3.5 text-sm text-forest/90">
              <div className="flex items-start gap-3">
                <span className="w-7 h-7 rounded-full bg-xmas-red text-cream font-bold flex items-center justify-center shrink-0 mt-0.5">
                  1
                </span>
                <p>
                  <strong className="text-forest-dark">Abre la casilla del día:</strong> Del 1 al 24 de diciembre verás un brillo dorado con la etiqueta <em>¡Abrir!</em> en los días disponibles.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-7 h-7 rounded-full bg-xmas-mint text-cream font-bold flex items-center justify-center shrink-0 mt-0.5">
                  2
                </span>
                <p>
                  <strong className="text-forest-dark">Descubre tu premio y reto:</strong> Copia tu código de regalo, guarda favoritos con ❤️ y completa el reto diario para sumar <strong>+3 Puntos</strong> extra.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-7 h-7 rounded-full bg-xmas-mustard text-forest-dark font-bold flex items-center justify-center shrink-0 mt-0.5">
                  3
                </span>
                <p>
                  <strong className="text-forest-dark">Llega al 24 de diciembre:</strong> Completa el recorrido para desbloquear la <strong>¡GRAN SORPRESA DE NAVIDAD!</strong> (o usa el Modo Demo para probar antes).
                </p>
              </div>

              <div className="mt-3 p-3 rounded-xl bg-forest/5 border border-forest/15 text-xs text-forest/80 flex items-start gap-2">
                <span className="shrink-0">💾</span>
                <span>
                  <strong>Tip:</strong> Tu progreso, favoritos y puntos se guardan automáticamente en este navegador. Entra desde el mismo dispositivo para conservarlos.
                </span>
              </div>
            </div>
          )}

          {/* Indicadores de paso y botones de navegación */}
          <div className="mt-6 pt-4 border-t border-forest/15 flex items-center justify-between gap-3">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span
                className={`h-2 rounded-full transition-all ${
                  step === 1 ? "w-6 bg-xmas-red" : "w-2 bg-forest/25"
                }`}
              />
              <span
                className={`h-2 rounded-full transition-all ${
                  step === 2 ? "w-6 bg-xmas-red" : "w-2 bg-forest/25"
                }`}
              />
            </div>

            {step === 1 ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onSkip}
                  className="px-3.5 py-2 rounded-xl text-xs font-semibold text-forest/70 hover:text-forest-dark transition-colors"
                >
                  Saltar
                </button>
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-5 py-2.5 rounded-xl bg-xmas-red hover:bg-red-700 text-cream font-bold text-sm shadow-md transition-colors"
                >
                  Descubrir cómo funciona →
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-3.5 py-2 rounded-xl text-xs font-bold text-forest hover:bg-forest/10 transition-colors"
                >
                  ← Atrás
                </button>
                <button
                  type="button"
                  onClick={onComplete}
                  className="px-5 py-2.5 rounded-xl bg-forest hover:bg-xmas-mint text-cream font-bold text-sm shadow-md transition-colors"
                >
                  ¡Empezar ahora! 🎄
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
