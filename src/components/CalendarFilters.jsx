import React from "react";

const FILTERS = [
  { id: "all", label: "Todos" },
  { id: "available", label: "Disponibles" },
  { id: "opened", label: "Abiertos" },
  { id: "locked", label: "Bloqueados" },
];

export function CalendarFilters({ filter, onChangeFilter }) {
  return (
    <section
      aria-label="Filtros del calendario"
      className="mb-7 bg-forest-dark/80 border border-cream/15 rounded-2xl p-4 shadow-md"
    >
      <div className="flex flex-wrap items-center gap-2">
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
