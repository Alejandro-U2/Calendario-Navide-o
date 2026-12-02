import React from "react";
import { PatternBackground, TileIllustration } from "./PatternArt";

export function AdventTile({ item, isOpened, isAvailable, isLocked, isShaking, isPopping, onClick }) {
  return (
    <button
      type="button"
      onClick={() => onClick(item)}
      style={{
        backgroundColor: item.bgColor,
        color: item.textColor,
      }}
      className={[
        "group relative rounded-xl p-3.5 min-h-[155px] sm:min-h-[172px] flex flex-col justify-between overflow-hidden text-left transition-all duration-200 select-none focus:outline-none focus:ring-2 focus:ring-xmas-gold",
        item.isSpecial ? "ring-2 ring-xmas-gold shadow-xl" : "shadow-lg",
        isLocked ? "opacity-80 hover:opacity-95 cursor-not-allowed" : "hover:-translate-y-1 hover:shadow-2xl cursor-pointer",
        isAvailable && !isOpened ? "available-card-glow" : "",
        isShaking ? "animate-shake" : "",
        isPopping ? "animate-pop-open" : "",
      ].join(" ")}
    >
      <PatternBackground day={item.day} pattern={item.pattern} color={item.textColor} isSpecial={item.isSpecial} />

      {isLocked && <div className="absolute inset-0 bg-black/15 pointer-events-none" />}

      {/* Número del día + Badge de estado */}
      <div className="relative z-10 flex items-start justify-between w-full">
        <div className="flex items-center gap-1.5">
          <span className="font-slab text-2xl sm:text-3xl leading-none tracking-tight drop-shadow-sm">
            {item.day}
          </span>
        </div>

        {isOpened ? (
          <span
            title="Día abierto"
            className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-emerald-500 text-white shadow-md ring-2 ring-white/75"
          >
            <svg viewBox="0 0 20 20" className="w-4 h-4 fill-current">
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
          </span>
        ) : isLocked ? (
          <span
            title="Bloqueado"
            className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-black/35 text-cream/95 backdrop-blur-sm"
          >
            <svg viewBox="0 0 20 20" className="w-3.5 h-3.5 fill-current">
              <path
                fillRule="evenodd"
                d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                clipRule="evenodd"
              />
            </svg>
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-xmas-gold text-forest-dark text-[10px] font-extrabold uppercase tracking-wide shadow">
            ¡Abrir!
          </span>
        )}
      </div>

      {/* Ilustración temática central */}
      <div className="relative z-10 flex-1 flex items-center justify-center my-1">
        <span
          aria-hidden="true"
          className="absolute w-[78px] h-[78px] sm:w-[88px] sm:h-[88px] rounded-full border border-white/30 bg-[radial-gradient(circle_at_35%_28%,rgba(255,255,255,0.32),rgba(255,255,255,0.08)_58%,rgba(0,0,0,0.08))] shadow-[inset_0_2px_8px_rgba(255,255,255,0.18),0_5px_12px_rgba(0,0,0,0.12)]"
        />
        <span aria-hidden="true" className="absolute top-2 right-[calc(50%-40px)] text-xmas-gold text-sm drop-shadow">
          ✦
        </span>
        <span aria-hidden="true" className="absolute bottom-2 left-[calc(50%-43px)] text-cream/75 text-[10px] drop-shadow">
          ✧
        </span>
        <div className="relative transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
          <TileIllustration icon={item.icon} color={item.textColor} isSpecial={item.isSpecial} />
        </div>
      </div>

      {/* Pie de tarjeta / Insignia especial día 24 */}
      <div className="relative z-10 w-full">
        {item.isSpecial ? (
          <div className="w-full text-center px-1.5 py-1 rounded-md bg-xmas-gold text-forest-dark text-[10px] font-extrabold tracking-tight uppercase shadow">
            ¡GRAN SORPRESA DE NAVIDAD!
          </div>
        ) : (
          <div className="flex items-center justify-between text-[11px] font-bold opacity-85">
            <span>{isOpened ? "Ver regalo" : isLocked ? "Próximamente" : "Disponible"}</span>
            {isOpened && <span className="underline">Abrir</span>}
          </div>
        )}
      </div>
    </button>
  );
}
