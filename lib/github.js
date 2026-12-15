const GITHUB_USER = "khamis9";
const REVALIDATE_SECONDS = 6 * 60 * 60; // 6 hours

const QUERY = `
  query ($login: String!) {
    user(login: $login) {
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
              contributionLevel
            }
          }
        }
      }
    }
  }
`;

const LEVELS = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

// Last year of contributions as { total, weeks }, where each week is 7 cells
// (Sunday first) of { date, count, level 0-4 }, or null for days outside the
// range. Returns null on any failure so the page can fall back to an empty grid.
export async function getContributions() {
  const token = process.env.GITHUB_TOKEN;
  if (!token) return null;

  try {
    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        "User-Agent": "portfolio-site",
      },
      body: JSON.stringify({ query: QUERY, variables: { login: GITHUB_USER } }),
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!res.ok) return null;

    const json = await res.json();
    const calendar = json?.data?.user?.contributionsCollection?.contributionCalendar;
    if (json.errors || !calendar || !Array.isArray(calendar.weeks)) return null;

    const weeks = calendar.weeks.slice(-53).map((week) => {
      const days = week.contributionDays.map((d) => ({
        date: d.date,
        count: d.contributionCount,
        level: LEVELS[d.contributionLevel] ?? 0,
      }));
      // The first and last weeks can be partial: pad so every column has 7 rows.
      const lead = days.length ? new Date(`${days[0].date}T00:00:00Z`).getUTCDay() : 0;
      const cells = [...Array(lead).fill(null), ...days];
      while (cells.length < 7) cells.push(null);
      return cells.slice(0, 7);
    });

    return { total: calendar.totalContributions, weeks };
  } catch {
    return null;
  }
}
