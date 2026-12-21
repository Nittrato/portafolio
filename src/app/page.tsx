import { Home, Doc, Contacto, ProyectoSection } from "@/app/sections";
import { getProyectos } from "@/lib/github-data";
import { getPortafolioCommits, getPortafolioLanguages } from "@/lib/data";

export default async function Page() {
  const [proyectos, portafolioCommits, portafolioLanguages] = await Promise.all([
    getProyectos(),
    getPortafolioCommits(),
    getPortafolioLanguages(),
  ]);

  return (
    <main
      id="scroll-container"
      className="flex flex-col flex-1 h-full overflow-y-auto snap-y snap-mandatory scroll-smooth no-scrollbar"
    >
      <Home commits={portafolioCommits} />

      {proyectos.map((item) => (
        <ProyectoSection
          key={item.id}
          project={item}
          total={proyectos.length}
        />
      ))}
      <Doc lenguajes={portafolioLanguages} />
      <Contacto />
    </main>
  );
}
