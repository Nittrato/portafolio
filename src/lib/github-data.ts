export interface GithubHistoryItem {
  id: string;
  tiempo: string;
  titulo: string;
  commit: string;
}

export interface GithubRepo {
  title: string;
  description: string | null;
  live_website_url: string | null;
  languages: string[];
  topics: string[];
  num_commits: number;
  stars: number;
  readme: string;
}

export const proyecto = [
  {
    id: "1",
    name: "",
    lenguajes: [] as { name: string; porcentaje?: number; color?: string }[],
    estilos: {
      titulo: "Inter - 12rem",
      cuerpo: "Jetbrains - 2rem, 3rem, 4rem",
      colores: ["#456779", "#789673", "#896874"],
    },
    datos: {
      version: "1.0243",
      situacion:
        "lorem ipsum dolor sit amet consectetur adipiscing elit lorem ipsum dolor sit amet consectetur adipiscing elit",
      uso: ["4", "50", "48"] /* memoria, espacio, descarga, todfo en MB */,
    },
  },
  {
    id: "2",
    name: "",
    lenguajes: [] as { name: string; porcentaje?: number; color?: string }[],
    estilos: {
      titulo: "Inter - 12rem",
      cuerpo: "Jetbrains - 2rem, 3rem, 4rem",
      colores: ["#ffff22", "#078753", "#845455"],
    },
    datos: {
      version: "1.0243",
      situacion:
        "lorem ipsum dolor sit amet consectetur adipiscing elit lorem ipsum dolor sit amet consectetur adipiscing elit",
      uso: ["24", "60", "148"] /* memoria, espacio, descarga, todfo en MB */,
    },
  },
  {
    id: "3",
    name: "",
    lenguajes: [] as { name: string; porcentaje?: number; color?: string }[],
    estilos: {
      titulo: "Inter - 12rem",
      cuerpo: "Jetbrains - 2rem, 3rem, 4rem",
      colores: ["#956779", "#289673", "#296874"],
    },
    datos: {
      version: "1.0243",
      situacion:
        "lorem ipsum dolor sit amet consectetur adipiscing elit lorem ipsum dolor sit amet consectetur adipiscing elit",
      uso: ["224", "20", "1748"] /* memoria, espacio, descarga, todfo en MB */,
    },
  },
];

const LANGUAGE_COLOR_MAP: Record<string, string> = {
  css: "#9243FE",
  typescript: "#5DAEFF",
  javascript: "#F7DF1E",
  "next js": "#53FF6D",
  html: "#E34F26",
  python: "#3776AB",
};

function getLanguageColor(lang: string) {
  return LANGUAGE_COLOR_MAP[lang.toLowerCase()] ?? "#888888";
}

export async function getRepoLanguages(
  username: string,
  repoName: string,
  fallbackLanguages: string[],
) {
  try {
    const res = await fetch(
      `https://api.github.com/repos/${username}/${repoName}/languages`,
      { next: { revalidate: 3600 } },
    );
    if (res.ok) {
      const data: Record<string, number> = await res.json();
      const entries = Object.entries(data);
      const total = entries.reduce((sum, [, bytes]) => sum + bytes, 0);

      if (total > 0) {
        return entries.map(([lang, bytes]) => ({
          name: lang.toLowerCase(),
          porcentaje: Number(((bytes / total) * 100).toFixed(1)),
          color: getLanguageColor(lang),
        }));
      }
    }
  } catch {
    // Fallback below
  }

  if (fallbackLanguages.length > 0) {
    return fallbackLanguages.map((lang) => ({
      name: lang.toLowerCase(),
      porcentaje: Number((100 / fallbackLanguages.length).toFixed(1)),
      color: getLanguageColor(lang),
    }));
  }

  return null;
}

export async function getRepoCommits(
  username = "Nittrato",
  repoName: string,
): Promise<GithubHistoryItem[]> {
  try {
    const res = await fetch(
      `https://api.github.com/repos/${username}/${repoName}/commits?per_page=10`,
      { next: { revalidate: 3600 } },
    );
    if (!res.ok) return [];

    const data: {
      sha: string;
      commit: { message: string; author: { date: string } };
    }[] = await res.json();

    if (!Array.isArray(data) || data.length === 0) return [];

    return data.map((item) => ({
      id: item.sha,
      tiempo: item.commit.author.date,
      titulo: repoName,
      commit: item.commit.message.split("\n")[0],
    }));
  } catch {
    return [];
  }
}

export async function getProyectos(username = "Nittrato") {
  try {
    const res = await fetch(
      `https://github-stats.tashif.codes/${username}/repos`,
      { next: { revalidate: 3600 } },
    );
    if (!res.ok) return proyecto;

    const repos: GithubRepo[] = await res.json();
    const filteredRepos = Array.isArray(repos)
      ? repos.filter((repo) => repo.title.toLowerCase() !== "portafolio")
      : [];
    if (filteredRepos.length === 0) return proyecto;

    return await Promise.all(
      filteredRepos.map(async (repo, index) => {
        const base = proyecto[index % proyecto.length];
        const [lenguajes, commits] = await Promise.all([
          getRepoLanguages(username, repo.title, repo.languages ?? []),
          getRepoCommits(username, repo.title),
        ]);

        return {
          ...base,
          id: String(index + 1),
          name: repo.title,
          commitsUrl: `https://github.com/${username}/${repo.title}/commits`,
          lenguajes: lenguajes ?? base.lenguajes,
          commits,
        };
      }),
    );
  } catch {
    return proyecto;
  }
}
