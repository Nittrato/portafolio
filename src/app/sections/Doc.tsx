"use client";

import { motion } from "motion/react";
import {
  Home,
  Home2,
  Export5,
  Desktop,
  Mobile,
  Iphone,
  Sticker,
  Github,
  User,
  Search,
  Heart,
  Star,
} from "reicon-react";

const ICONS = [
  { name: "Home2", Icon: Home2 },
  { name: "Export5", Icon: Export5 },
  { name: "Desktop", Icon: Desktop },
  { name: "Mobile", Icon: Mobile },
  { name: "Iphone", Icon: Iphone },
  { name: "Sticker", Icon: Sticker },
  { name: "Github", Icon: Github },
  { name: "User", Icon: User },
  { name: "Search", Icon: Search },
  { name: "Heart", Icon: Heart },
  { name: "Star", Icon: Star },
  { name: "Home", Icon: Home },
];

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
              <img
                src="./docs/icono-plano.png"
                alt="logo model"
                className="col-start-2 col-span-3 row-start-2 row-span-3 w-full h-full"
              />

              <section className="col-end-16 col-span-10 row-end-4 row-span-2 flex justify-end items-end">
                <img
                  src="./docs/Google-flex.svg"
                  alt="texto"
                  className="-mb-7.5 pl-6"
                />
              </section>
              <section className="col-end-16 col-span-9 row-end-5 row-span-1 flex flex-col justify-end items-end">
                <h2 className="text-[3.2rem] leading-none text-color">
                  Jetbrains Mono
                </h2>
              </section>

              {/* paleta 1 */}
              <section className="col-start-2 col-span-4 row-start-6 row-span-3 border overflow-hidden border-border rounded-bl-rounded rounded-br-none rounded-tr-rounded rounded-tl-none flex flex-col">
                <div className="p-screen2 flex flex-col bg-fondo flex-1 justify-between">
                  <h4 className="text-h4 text-segundario">Fondo</h4>
                  <h3 className="text-h3 text-primario font-bold">#1a1a1a</h3>
                </div>

                <div className="p-screen2 flex flex-col bg-fondo2 backdrop-blur-xl flex-1 justify-between">
                  <h4 className="text-h4 text-segundario">Fondo2</h4>
                  <h3 className="text-h3 text-primario font-bold">#222222</h3>
                </div>
              </section>

              {/* paleta 2 */}
              <section className="col-start-7 col-span-4 row-start-6 row-span-3 border overflow-hidden border-border rounded-bl-rounded rounded-br-none rounded-tr-rounded rounded-tl-none flex flex-col">
                <div className="p-screen2 flex flex-col bg-primario flex-1 justify-between">
                  <h4 className="text-h4 text-segundario font-medium">
                    Primario
                  </h4>
                  <h3 className="text-h3 text-fondo font-bold">#1a1a1a</h3>
                </div>

                <div className="p-screen2 flex flex-col bg-segundario flex-1 justify-between">
                  <h4 className="text-h4 text-primario">Segundario</h4>
                  <h3 className="text-h3 text-primario font-bold">#222222</h3>
                </div>
              </section>

              {/* paleta 3 */}
              <section className="col-start-12 col-span-4 row-start-6 row-span-3 border overflow-hidden border-border rounded-bl-rounded rounded-br-none rounded-tr-rounded rounded-tl-none flex flex-col">
                <div className="p-screen2 flex flex-col bg-color flex-1 justify-between">
                  <h4 className="text-h4 text-segundario">Color</h4>
                  <h3 className="text-h3 text-fondo font-bold">#1a1a1a</h3>
                </div>

                <div className="p-screen2 flex flex-col bg-color/20 backdrop-blur-xl flex-1 justify-between">
                  <h4 className="text-h4 text-segundario">Color de fondo</h4>
                  <h3 className="text-h3 text-primario font-bold">#222222</h3>
                </div>
              </section>
            </main>
          </section>

          {/* tabla de iconos */}
          <section className="bg-card border-2 border-border rounded-rounded flex flex-col justify-evenly items-center w-1/3 p-screen2 gap-10">
            <button
              onClick={() => window.open("https://reicon.dev/icons")}
              className="flex w-full h-full anim cursor-pointer bg-card border-2 border-border rounded-rounded justify-center items-center"
            >
              <img src="./docs/icons-fuente.svg" alt="fuente de iconos" />
            </button>
            <div className="flex flex-wrap w-full justify-center items-center gap-10 ">
              {ICONS.map(({ name, Icon }) => (
                <div
                  key={name}
                  className="flex flex-col bg-card border-2 border-border rounded-4xl justify-center pt-3 gap-1 items-center w-24 h-24"
                >
                  <Icon size={28} color="white" />
                  <h4 className="text-primario text-h4">{name}</h4>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* section 2 - abajo */}
        <div className="flex flex-row gap-screen h-1/3">
          <section className="bg-card border-2 border-border rounded-rounded flex justify-center items-center w-2/5">
            <h1>caja de border radius usados</h1>
          </section>
          <section className="bg-card border-2 border-border rounded-rounded flex justify-center items-center w-3/5">
            <h1>caja de actividad</h1>
          </section>
        </div>
      </motion.main>
    </main>
  );
}
