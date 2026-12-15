import { Portfolio } from "@/components/Portfolio";

export const revalidate = 3600;

type GitHubRepository = {
  language?: string | null;
  stargazers_count?: number;
};

async function getGitHubStats() {
  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": "keerthana-portfolio",
  };

  try {
    const [profileResponse, repositoriesResponse] = await Promise.all([
      fetch("https://api.github.com/users/Keerthana463", { headers, next: { revalidate } }),
      fetch("https://api.github.com/users/Keerthana463/repos?per_page=100", {
        headers,
        next: { revalidate },
      }),
    ]);
    if (!profileResponse.ok || !repositoriesResponse.ok) {
      return { stats: null, error: "GitHub stats are temporarily unavailable." };
    }

    const [profile, repositories] = await Promise.all([
      profileResponse.json(),
      repositoriesResponse.json(),
    ]);
    const languageCounts = (repositories as GitHubRepository[]).reduce<Record<string, number>>(
      (counts, repository) => {
        if (repository.language) {
          counts[repository.language] = (counts[repository.language] ?? 0) + 1;
        }
        return counts;
      },
      {},
    );

    return {
      stats: {
        repositories: profile.public_repos,
        stars: (repositories as GitHubRepository[]).reduce(
          (total, repository) => total + (repository.stargazers_count ?? 0),
          0,
        ),
        followers: profile.followers,
        languages: Object.entries(languageCounts)
          .sort(([, a], [, b]) => b - a)
          .slice(0, 4)
          .map(([language]) => language),
      },
      error: "",
    };
  } catch (error) {
    console.error("Unable to load GitHub profile statistics.", error);
    return { stats: null, error: "GitHub stats are temporarily unavailable." };
  }
}

export default async function Home() {
  const { stats, error } = await getGitHubStats();
  return <Portfolio githubStats={stats} githubError={error} />;
}
