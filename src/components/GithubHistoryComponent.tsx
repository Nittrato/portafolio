"use client";

import { useEffect, useState } from "react";
import type { GithubHistoryItem } from "@/lib/github-data";

function formatRelativeTime(dateString: string, now: number | null) {
  if (now === null) return dateString.slice(0, 10);
  const timestamp = new Date(dateString).getTime();
  if (Number.isNaN(timestamp)) return dateString;
  const diffDays = Math.floor((now - timestamp) / (1000 * 60 * 60 * 24));
  if (diffDays <= 0) return "hoy";
  if (diffDays === 1) return "ayer";
  return `hace ${diffDays} días`;
}

export function GithubHistoryComponent({
  items = [],
}: {
  items?: GithubHistoryItem[];
}) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
  }, []);
  return (
    <div className="relative w-120 overflow-hidden rounded-2xl">
      {/* Contenedor scrolleable */}
      <div
        data-scrollable
        onWheel={(e) => e.stopPropagation()}
        className="max-h-80 p-3 flex flex-col py-8 overscroll-contain overflow-y-auto scrollbar-none scroll-smooth"
      >
        {items.map((history, index) => {
          const isFirst = index === 0;
          const isLast = index === items.length - 1;

          return (
            <div className="flex flex-row gap-screen" key={history.id}>
              {/* Columna de la línea de tiempo */}
              <div className="flex flex-col items-center">
                {/* Nodo / Círculo */}
                {isFirst ? (
                  <span className="w-3.5 h-3.5 rounded-full bg-color shadow-[0_0_10px_rgba(143,255,98,0.6)] my-1" />
                ) : (
                  <span className="w-3.5 h-3.5 rounded-full border-2 border-segundario/50 bg-transparent my-1" />
                )}

                {/* Línea conectora hacia el siguiente */}
                {!isLast && (
                  <span className="w-0.5 flex-1 min-h-14 bg-segundario/50" />
                )}
              </div>

              {/* Contenido */}
              <div className="flex flex-col pb-5">
                <h4 className="text-h4 font-medium text-primario leading-tight">
                  {formatRelativeTime(history.tiempo, now)}{" "}
                  <span className="text-segundario">-</span> {history.titulo}
                </h4>
                <p className="text-base text-segundario mt-1 leading-snug">
                  {history.commit}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Gradiente para desvanecer hacia el fondo abajo - fijo sobre el scroll */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-32 bg-linear-to-t from-[#1f1f1f] to-transparent" />
    </div>
  );
}
