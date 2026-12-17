"use client";

import { motion } from "motion/react";

const GRID_COLS = 16;
const GRID_ROWS = 9;

export default function Doc() {
  return (
    <main
      id="doc"
      className="h-full w-full snap-start snap-always shrink-0 flex"
    >
      <motion.main
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ amount: 0.5 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="flex flex-col flex-1 gap-screen"
      >
        {/* section 1 - arriba */}
        <div className="flex flex-row gap-screen h-2/3">

          {/* tabla de estilos */}
          <section className="relative overflow-hidden bg-fondo border-2 border-border rounded-rounded w-2/3">
            {/* Cuadrícula de fondo (12x6) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 grid grid-cols-16 grid-rows-9"
            >
              {Array.from({ length: GRID_COLS * GRID_ROWS }).map((_, i) => {
                const isLastCol = (i + 1) % GRID_COLS === 0;
                const isLastRow = i >= GRID_COLS * (GRID_ROWS - 1);
                return (
                  <div
                    key={i}
                    className={`${!isLastCol ? "border-r" : ""} ${!isLastRow ? "border-b" : ""} border-border`}
                  />
                );
              })}
            </div>

            {/* Elementos posicionados dentro de la cuadrícula */}
            <main className="relative z-10 h-full w-full grid grid-cols-16 grid-rows-9">

              {/* el logo plano */}
              <img src="/icono-plano.png" className="col-start-2 col-span-3 row-start-2 row-span-3 w-full h-full" />

              <section className="col-end-16 col-span-9 row-end-5 row-span-3 bg-card border border-border rounded-2xl flex items-center justify-center text-base text-segundario">
                tipografia - titulo
              </section>

              {/* paleta 1 */}
              <section className="col-start-2 col-span-4 row-start-6 row-span-3 border overflow-hidden border-border rounded-bl-rounded rounded-br-none rounded-tr-rounded rounded-tl-none flex flex-col">
                <div className="p-screen2 flex flex-col bg-fondo flex-1 justify-between">
                  <h3 className="text-h3 text-segundario">Fondo</h3>
                  <h4 className="text-h4 text-primario">#1a1a1a</h4>
                </div>

                <div className="p-screen2 flex flex-col bg-fondo2 flex-1 justify-between">
                  <h3 className="text-h3 text-segundario">Fondo2</h3>
                  <h4 className="text-h4 text-primario">#222222</h4>
                </div>
              </section>

              {/* paleta 2 */}
              <section className="col-start-7 col-span-4 row-start-6 row-span-3 border overflow-hidden border-border rounded-bl-rounded rounded-br-none rounded-tr-rounded rounded-tl-none flex flex-col">
                <div className="p-screen2 flex flex-col bg-primario flex-1 justify-between">
                  <h3 className="text-h3 text-segundario">Primario</h3>
                  <h4 className="text-h4 text-fondo">#1a1a1a</h4>
                </div>

                <div className="p-screen2 flex flex-col bg-segundario flex-1 justify-between">
                  <h3 className="text-h3 text-segundario">Segundario</h3>
                  <h4 className="text-h4 text-primario">#222222</h4>
                </div>
              </section>

              {/* paleta 3 */}
              <section className="col-start-12 col-span-4 row-start-6 row-span-3 border overflow-hidden border-border rounded-bl-rounded rounded-br-none rounded-tr-rounded rounded-tl-none flex flex-col">
                <div className="p-screen2 flex flex-col bg-color flex-1 justify-between">
                  <h3 className="text-h3 text-segundario">Color</h3>
                  <h4 className="text-h4 text-fondo">#1a1a1a</h4>
                </div>

                <div className="p-screen2 flex flex-col bg-color/20 flex-1 justify-between">
                  <h3 className="text-h3 text-segundario">Color de fondo</h3>
                  <h4 className="text-h4 text-primario">#222222</h4>
                </div>
              </section>
            </main>
          </section>

          {/* tabla de iconos */}
          <section className="bg-card border-2 border-border rounded-rounded flex justify-center items-center w-1/3"><h1>caja 2</h1></section>
        </div>

        {/* section 2 - abajo */}
        <div className="flex flex-row gap-screen h-1/3">
          <section className="bg-card border-2 border-border rounded-rounded flex justify-center items-center w-1/3"><h1>caja 3</h1></section>
          <section className="bg-card border-2 border-border rounded-rounded flex justify-center items-center w-1/3"><h1>caja 4</h1></section>
          <section className="bg-card border-2 border-border rounded-rounded flex justify-center items-center w-1/3"><h1>caja 5</h1></section>
        </div>




      </motion.main>
    </main>
  );
}
