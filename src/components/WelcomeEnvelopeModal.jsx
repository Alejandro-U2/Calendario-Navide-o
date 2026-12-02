import React, { useEffect, useState } from "react";

export function WelcomeEnvelopeModal({ isOpen, userName, onComplete, onSkip }) {
  // isEnvelopeOpen: false = sobre cerrado con sello de lacre; true = sobre abierto mostrando cartas
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  // letterStep: 1 = Carta de amor, 2 = Carta de instrucciones
  const [letterStep, setLetterStep] = useState(1);

  useEffect(() => {
    if (isOpen) {
      setIsEnvelopeOpen(false);
      setLetterStep(1);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const recipientLabel = userName ? `Para ${userName}` : "Para ti";

  const handleOpenEnvelope = () => {
    setIsEnvelopeOpen(true);
    setLetterStep(1);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Sobre navideño de bienvenida"
      className="fixed inset-0 z-50 bg-forest/50 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
    >
      {/* Halo verde suave detrás del sobre */}
      <div
        className="pointer-events-none fixed w-[460px] h-[460px] rounded-full bg-xmas-mint/20 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-lg my-auto">
        {/* Botón cerrar discreto en esquina superior */}
        <button
          type="button"
          onClick={onSkip}
          aria-label="Cerrar sobre"
          className="absolute -top-3 -right-1 sm:-right-3 z-40 w-9 h-9 rounded-full bg-forest-dark border border-xmas-gold/60 text-cream hover:bg-xmas-red flex items-center justify-center text-sm font-bold shadow-lg transition-colors"
        >
          ✕
        </button>

        {/* =================================================================
            ESTADO 1: SOBRE CERRADO CON SELLO DE LACRE
        ================================================================= */}
        {!isEnvelopeOpen ? (
          <div className="envelope-perspective animate-toast-in">
            <button
              type="button"
              onClick={handleOpenEnvelope}
              className="group relative w-full text-left focus:outline-none"
            >
              {/* Cuerpo del sobre */}
              <div className="relative rounded-2xl bg-[#EFE4CA] border-2 border-xmas-gold shadow-[0_25px_60px_rgba(0,0,0,0.55)] overflow-hidden pt-10 pb-8 px-6 sm:px-8 transition-transform duration-300 group-hover:-translate-y-1">
                {/* Borde festivo tipo postal aérea */}
                <div
                  className="absolute inset-x-0 top-0 h-2"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(135deg, #C82828 0px, #C82828 12px, #F7F1E1 12px, #F7F1E1 20px, #1A4332 20px, #1A4332 32px, #F7F1E1 32px, #F7F1E1 40px)",
                  }}
                />

                {/* Solapa triangular cerrada superior (SVG) */}
                <svg
                  viewBox="0 0 400 130"
                  preserveAspectRatio="none"
                  className="absolute top-2 inset-x-0 w-full h-28 sm:h-32 pointer-events-none drop-shadow-md"
                  aria-hidden="true"
                >
                  <polygon points="0,0 400,0 200,122" fill="#E6D7B5" stroke="#C7B284" strokeWidth="1.5" />
                </svg>

                {/* Sello de lacre rojo con corazón dorado */}
                <div className="relative z-10 flex flex-col items-center justify-center mt-10 sm:mt-12">
                  <div className="w-16 h-16 rounded-full bg-xmas-red border-4 border-[#991B1B] shadow-[0_6px_18px_rgba(127,29,29,0.55)] flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                    <span className="text-2xl text-xmas-mustard drop-shadow" aria-hidden="true">
                      ♥
                    </span>
                  </div>

                  <span className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-forest text-cream text-[11px] font-bold uppercase tracking-widest shadow-sm">
                    {recipientLabel} • Navidad 2026
                  </span>

                  <h2 className="mt-3 font-display text-2xl sm:text-3xl text-xmas-wine text-center leading-tight">
                    Tienes una carta especial
                  </h2>

                  <p className="mt-1.5 text-xs sm:text-sm text-forest/80 text-center">
                    Toca el sello de lacre para abrir el sobre y sacar tus cartas
                  </p>

                  <span className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-xmas-red group-hover:bg-red-700 text-cream font-bold text-sm shadow-md transition-colors">
                    Abrir sobre 💌
                  </span>
                </div>
              </div>
            </button>
          </div>
        ) : (
          /* =================================================================
             ESTADO 2: SOBRE ABIERTO CON CARTA EMERGIENDO
          ================================================================= */
          <div className="relative envelope-perspective pt-6">
            {/* Solapa trasera abierta hacia arriba */}
            <div
              className="mx-auto w-[92%] h-10 bg-xmas-wine rounded-t-2xl border-x-2 border-t-2 border-xmas-gold/70 shadow-inner flex items-center justify-center"
              aria-hidden="true"
            >
              <span className="text-[11px] font-bold tracking-widest uppercase text-xmas-mustard/90">
                {letterStep === 1 ? "Carta 1 de 2 • Con amor" : "Carta 2 de 2 • Instrucciones"}
              </span>
            </div>

            {/* Carta que sale del sobre (key fuerza la animación de salida en cada carta) */}
            <div
              key={letterStep}
              className="relative z-20 mx-auto w-[96%] bg-cream text-forest-dark rounded-t-2xl rounded-b-xl border-2 border-xmas-gold shadow-2xl px-6 pt-6 pb-8 -mt-2 animate-letter-emerge"
            >
              {letterStep === 1 ? (
                /* -------------------------------------------------------------
                   CARTA 1: MENSAJE BONITO DE AMOR
                ------------------------------------------------------------- */
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-xmas-red/20 pb-3">
                    <div className="flex items-center gap-2">
                      <span className="w-8 h-8 rounded-full bg-xmas-red/10 text-xmas-red flex items-center justify-center text-base">
                        ❤️
                      </span>
                      <div>
                        <span className="block text-[10px] font-bold uppercase tracking-widest text-xmas-wine/75">
                          Carta de Amor Navideña
                        </span>
                        <h2 className="font-display text-xl sm:text-2xl text-xmas-red leading-none">
                          {recipientLabel}, con todo mi cariño
                        </h2>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 text-sm sm:text-base text-forest/90 leading-relaxed italic bg-white/60 rounded-xl p-4 border border-xmas-mustard/40">
                    <p>
                      “En esta Navidad quiero recordarte lo increíblemente especial que eres para mí. Cada día a tu lado es un regalo que atesoro con el corazón.”
                    </p>
                    <p>
                      “Por eso preparé estas 24 pequeñas sorpresas: para que cada mañana al abrir una casilla sientas cuánto te quiero y tengas un motivo más para sonreír.”
                    </p>
                    <p className="not-italic font-bold text-right text-xmas-red text-sm pt-1">
                      Con todo mi amor 🎄✨
                    </p>
                  </div>

                  <div className="pt-2 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setIsEnvelopeOpen(false)}
                      className="px-3 py-2 rounded-xl text-xs font-semibold text-forest/70 hover:text-forest-dark transition-colors"
                    >
                      ← Cerrar sobre
                    </button>
                    <button
                      type="button"
                      onClick={() => setLetterStep(2)}
                      className="px-5 py-2.5 rounded-xl bg-xmas-red hover:bg-red-700 text-cream font-bold text-sm shadow-md transition-colors"
                    >
                      Sacar carta de instrucciones →
                    </button>
                  </div>
                </div>
              ) : (
                /* -------------------------------------------------------------
                   CARTA 2: CARTA DE INSTRUCCIONES
                ------------------------------------------------------------- */
                <div className="space-y-4">
                  <div className="flex items-center gap-2.5 border-b border-forest/15 pb-3">
                    <span className="w-8 h-8 rounded-full bg-forest text-xmas-mustard flex items-center justify-center text-sm font-bold">
                      ★
                    </span>
                    <div>
                      <span className="block text-[10px] font-bold uppercase tracking-widest text-forest/65">
                        Segunda Carta • Guía
                      </span>
                      <h2 className="font-display text-xl sm:text-2xl text-forest-dark leading-none">
                        ¿Cómo funciona tu calendario?
                      </h2>
                    </div>
                  </div>

                  <div className="space-y-3 text-sm text-forest/90">
                    <div className="flex items-start gap-3">
                      <span className="w-7 h-7 rounded-full bg-xmas-red text-cream font-bold flex items-center justify-center shrink-0 mt-0.5">
                        1
                      </span>
                      <p>
                        <strong className="text-forest-dark">Abre la casilla de cada día:</strong> Del 1 al 24 de diciembre verás un brillo dorado con la etiqueta <em>¡Abrir!</em> en los días disponibles.
                      </p>
                    </div>

                    <div className="flex items-start gap-3">
                      <span className="w-7 h-7 rounded-full bg-xmas-mint text-cream font-bold flex items-center justify-center shrink-0 mt-0.5">
                        2
                      </span>
                      <p>
                        <strong className="text-forest-dark">Guarda tus sorpresas y suma puntos:</strong> Copia tu código, marca favoritos con ❤️ y completa el reto diario para sumar <strong>+3 Puntos</strong> extra.
                      </p>
                    </div>

                    <div className="flex items-start gap-3">
                      <span className="w-7 h-7 rounded-full bg-xmas-mustard text-forest-dark font-bold flex items-center justify-center shrink-0 mt-0.5">
                        3
                      </span>
                      <p>
                        <strong className="text-forest-dark">Descubre el Día 24:</strong> Completa el recorrido hasta Nochebuena para abrir la <strong>¡GRAN SORPRESA DE NAVIDAD!</strong>
                      </p>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-forest/5 border border-forest/15 text-xs text-forest/80 flex items-start gap-2">
                    <span className="shrink-0">💾</span>
                    <span>
                      <strong>Tip:</strong> Tu progreso se guarda automáticamente en este navegador; entra siempre desde el mismo dispositivo para conservarlo.
                    </span>
                  </div>

                  <div className="pt-2 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setLetterStep(1)}
                      className="px-3.5 py-2 rounded-xl text-xs font-bold text-forest hover:bg-forest/10 transition-colors"
                    >
                      ← Carta de amor
                    </button>
                    <button
                      type="button"
                      onClick={onComplete}
                      className="px-5 py-2.5 rounded-xl bg-forest hover:bg-xmas-mint text-cream font-bold text-sm shadow-md transition-colors"
                    >
                      ¡Ir a mi Calendario! 🎄
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Bolsillo frontal inferior del sobre (las cartas emergen desde detrás de este borde) */}
            <div
              className="relative z-30 -mt-5 mx-auto w-full h-11 rounded-b-2xl bg-[#E6D7B5] border-2 border-xmas-gold shadow-xl overflow-hidden flex items-center justify-center pointer-events-none"
              aria-hidden="true"
            >
              <svg viewBox="0 0 400 44" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
                <polygon points="0,0 200,26 400,0 400,44 0,44" fill="#EFE4CA" />
                <polyline points="0,0 200,26 400,0" fill="none" stroke="#C7B284" strokeWidth="1.5" />
              </svg>
              <span className="relative z-10 text-[10px] font-bold uppercase tracking-widest text-xmas-wine/75 mt-2">
                Merry Calendar • Postal Navideña
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
