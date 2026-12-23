"use client";

import { useState } from "react";
import { motion } from "motion/react";
import type { LenguajeItem } from "@/app/sections/Proyectopage";
import {
  Home2,
  Export5,
  Desktop,
  Mobile,
  Iphone,
  Sticker,
  Github,
  TailwindCss,
  Figma,
  Nextjs,
  Restart,
  InfoCircle,
} from "reicon-react";

const ICONS = [
  { name: "Home2", Icon: Home2 },
  { name: "Export5", Icon: Export5 },
  { name: "Desktop", Icon: Desktop },
  { name: "Mobile", Icon: Mobile },
  { name: "Iphone", Icon: Iphone },
  { name: "Sticker", Icon: Sticker },
  { name: "Github", Icon: Github },
  { name: "Tailwind", Icon: TailwindCss },
  { name: "Figma", Icon: Figma },
  { name: "Nextjs", Icon: Nextjs },
  { name: "Restart", Icon: Restart },
  { name: "InfoCircle", Icon: InfoCircle },
];

const GRID_COLS = 16;
const GRID_ROWS = 9;

export default function Doc({
  lenguajes = [],
}: {
  lenguajes?: LenguajeItem[];
}) {
  const [roundedVal, setRoundedVal] = useState(3.8);
  const [rounded2Val, setRounded2Val] = useState(2.8);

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
                draggable="false"
              />

              <section className="col-end-16 col-span-10 row-end-4 row-span-2 flex justify-end items-end">
                <img
                  src="./docs/Google-flex.svg"
                  alt="texto"
                  draggable="false"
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
              className="flex w-full h-full anim cursor-pointer bg-card border-2 border-border rounded-rounded2 justify-center items-center"
            >
              <img src="./docs/icons-fuente.svg" alt="fuente de iconos" />
            </button>
            <div className="flex flex-wrap w-full justify-center items-center gap-10 ">
              {ICONS.map(({ name, Icon }) => (
                <div
                  key={name}
                  className="flex flex-col bg-card border-2 border-border rounded-4xl justify-center pt-3 gap-1 items-center w-24 h-24"
                >
                  <Icon size={25} color="white" />
                  <h4 className="text-primario text-h4">{name}</h4>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* section 2 - abajo */}
        <div className="flex flex-row gap-screen h-1/3">
          <section className="bg-card border-2 border-border rounded-rounded p-7 flex flex-col gap-4 w-2/5">
            <div className="flex flex-row justify-between items-center">
              <h3 className="text-h3">Border Radius</h3>
              <button
                type="button"
                className="boton anim"
                aria-label="Resetear border radius"
                onClick={() => {
                  setRoundedVal(3.8);
                  setRounded2Val(2.8);
                  document.documentElement.style.setProperty(
                    "--radius-rounded",
                    "3.8rem",
                  );
                  document.documentElement.style.setProperty(
                    "--radius-rounded2",
                    "2.8rem",
                  );
                }}
              >
                <Restart size="20" color="#ffffff" />
              </button>
            </div>

            <div className="flex flex-row gap-4 flex-1">
              {[
                {
                  label: "rounded",
                  cssVar: "--radius-rounded",
                  value: roundedVal,
                  onChange: setRoundedVal,
                },
                {
                  label: "rounded2",
                  cssVar: "--radius-rounded2",
                  value: rounded2Val,
                  onChange: setRounded2Val,
                },
              ].map(({ label, cssVar, value, onChange }) => {
                const curveSize = Math.round((value / 4.5) * 28) + 6;
                return (
                  <div
                    key={label}
                    className="bg-card border-2 border-border rounded-rounded2 flex-1 p-screen flex flex-row justify-between items-center gap-3"
                  >
                    <div className="flex flex-col justify-evenly w-full h-full">
                      <div className="flex flex-col gap-1">
                        <h4 className="text-h4 text-primario">{label}</h4>
                        <h2 className="text-4xl font-bold">
                          {value.toFixed(1)}
                          <span className="text-color text-h2"> rem</span>
                        </h2>
                      </div>

                      <svg
                        viewBox="0 0 120 40"
                        className="w-full h-15 overflow-visible"
                        aria-label={`Curva de ${label}`}
                      >
                        <line
                          x1="0"
                          y1="36"
                          x2="120"
                          y2="36"
                          stroke="#ffffff30"
                          strokeWidth="1"
                        />
                        <line
                          x1={20 + curveSize}
                          y1="4"
                          x2={20 + curveSize}
                          y2="36"
                          stroke="#ffffff30"
                          strokeWidth="1"
                          strokeDasharray="2 3"
                        />
                        <path
                          d={`M 20 36 Q ${20 + curveSize} 36 ${20 + curveSize} ${36 - curveSize}`}
                          fill="none"
                          stroke="#8FFF62"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        />
                        <circle
                          cx={20 + curveSize * 0.55}
                          cy={36 - curveSize * 0.18}
                          r="3"
                          fill="#8FFF62"
                        />
                      </svg>
                    </div>

                    <input
                      type="range"
                      min={0.4}
                      max={4.5}
                      step={0.1}
                      value={value}
                      onChange={(e) => {
                        const next = Number(e.target.value);
                        onChange(next);
                        document.documentElement.style.setProperty(
                          cssVar,
                          `${next}rem`,
                        );
                      }}
                      style={{ writingMode: "vertical-lr", direction: "rtl" }}
                      className="h-28 w-4 accent-color cursor-pointer"
                      aria-label={`Ajustar ${label}`}
                    />
                  </div>
                );
              })}
            </div>
          </section>
          <section className="bg-card border-2 flex flex-col gap-screen border-border rounded-rounded p-7 w-3/5">
            <div className="flex flex-row justify-between items-center">
              <h3 className="text-h3">Lenguajes y api's usados</h3>
              <button className="boton">
                <InfoCircle size="20" color="#ffffff" />
              </button>
            </div>

            <div className="flex flex-row gap-screen flex-1">
              <div className="flex flex-row gap-2 flex-1">
                {lenguajes.map((lenguaje) => {
                  const porcentaje = lenguaje.porcentaje || 0;
                  const color = lenguaje.color || "#ffffff";
                  const isNarrow = porcentaje < 15;

                  return (
                    <div
                      key={lenguaje.name}
                      style={{
                        flex: `${porcentaje} 1 0%`,
                        minWidth: 0,
                        background: color,
                      }}
                      className={`flex flex-col justify-between rounded-rounded2 overflow-hidden ${
                        isNarrow ? "items-center py-6 px-2" : "p-6"
                      }`}
                    >
                      <h2
                        className={`text-4xl font-semibold text-black/60 ${
                          isNarrow ? "[writing-mode:vertical-rl] text-xl" : ""
                        }`}
                      >
                        {porcentaje}%
                      </h2>
                      <h4
                        className={`text-h3 capitalize text-black/60 ${
                          isNarrow ? "[writing-mode:vertical-rl]" : ""
                        }`}
                      >
                        {lenguaje.name}
                      </h4>
                    </div>
                  );
                })}
              </div>
              <div className="flex bg-card rounded-rounded2 border-2 border-border flex-col p-screen w-lg gap-screen">
                <div className="flex flex-row gap-screen justify-center">
                  <div className="flex flex-col bg-card border-2 border-border rounded-4xl justify-center items-center p-screen w-fit">
                    <Nextjs size={25} color="white" />
                  </div>
                  <div className="flex flex-col bg-card border-2 border-border rounded-4xl justify-center items-center p-screen w-fit">
                    <TailwindCss size={25} color="white" />
                  </div>
                  <div className="flex flex-col bg-card border-2 border-border rounded-4xl justify-center items-center p-screen w-fit">
                    <Figma size={25} color="white" />
                  </div>
                </div>

                <h3 className="text-h3">
                  Se uso next js 18, con tailwind para los estilos, Figma para
                  el prototipado y la api de "GitHub Stats API"
                </h3>
              </div>
            </div>
          </section>
        </div>
      </motion.main>
    </main>
  );
}
