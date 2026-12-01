import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const USERNAME = "a-abuzar";
const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT_PATH = resolve(__dirname, "..", "data", "activity.json");

const GH_LEVEL_MAP = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4
};

function getGitHubToken() {
  if (process.env.GITHUB_TOKEN) return process.env.GITHUB_TOKEN.trim();
  return execFileSync("gh", ["auth", "token"], { encoding: "utf8" }).trim();
}

async function fetchGitHubCalendar(token) {
  const query = `
    query($login: String!) {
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

  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "User-Agent": "a-abuzar-portfolio-sync"
    },
    body: JSON.stringify({ query, variables: { login: USERNAME } })
  });

  if (!res.ok) {
    throw new Error(`GitHub GraphQL error: ${res.status} ${res.statusText}`);
  }

  const json = await res.json();
  if (json.errors?.length) {
    throw new Error(`GitHub GraphQL errors: ${JSON.stringify(json.errors)}`);
  }

  const cal = json.data.user.contributionsCollection.contributionCalendar;
  const weeks = cal.weeks.map((week) =>
    week.contributionDays.map((day) => ({
      date: day.date,
      count: day.contributionCount,
      level: GH_LEVEL_MAP[day.contributionLevel] ?? 0
    }))
  );

  return {
    totalContributions: cal.totalContributions,
    weeks
  };
}

function lcLevel(count) {
  if (!count) return 0;
  if (count <= 2) return 1;
  if (count <= 5) return 2;
  if (count <= 9) return 3;
  return 4;
}

async function fetchLeetCodeActivity(referenceWeeks) {
  const query = `
    query userProfileCalendar($username: String!) {
      matchedUser(username: $username) {
        userCalendar {
          streak
          totalActiveDays
          submissionCalendar
        }
        submitStatsGlobal {
          acSubmissionNum {
            difficulty
            count
          }
        }
      }
    }
  `;

  const res = await fetch("https://leetcode.com/graphql", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Referer: `https://leetcode.com/u/${USERNAME}/`,
      "User-Agent": "a-abuzar-portfolio-sync"
    },
    body: JSON.stringify({ query, variables: { username: USERNAME } })
  });

  if (!res.ok) {
    throw new Error(`LeetCode GraphQL error: ${res.status} ${res.statusText}`);
  }

  const json = await res.json();
  const user = json.data?.matchedUser;
  if (!user) {
    throw new Error("LeetCode user not found");
  }

  const rawCal = JSON.parse(user.userCalendar.submissionCalendar || "{}");
  const byDate = {};
  let totalSubmissions = 0;

  for (const [ts, count] of Object.entries(rawCal)) {
    const date = new Date(Number(ts) * 1000).toISOString().slice(0, 10);
    byDate[date] = (byDate[date] || 0) + Number(count);
    totalSubmissions += Number(count);
  }

  const solved = {};
  for (const item of user.submitStatsGlobal?.acSubmissionNum || []) {
    solved[item.difficulty.toLowerCase()] = item.count;
  }

  const weeks = referenceWeeks.map((week) =>
    week.map((day) => {
      const count = byDate[day.date] || 0;
      return {
        date: day.date,
        count,
        level: lcLevel(count)
      };
    })
  );

  return {
    totalSolved: solved.all ?? 0,
    easy: solved.easy ?? 0,
    medium: solved.medium ?? 0,
    hard: solved.hard ?? 0,
    streak: user.userCalendar.streak ?? 0,
    totalActiveDays: user.userCalendar.totalActiveDays ?? 0,
    totalSubmissions,
    weeks
  };
}

async function main() {
  const token = getGitHubToken();
  const github = await fetchGitHubCalendar(token);
  const leetcode = await fetchLeetCodeActivity(github.weeks);

  const payload = {
    updatedAt: new Date().toISOString(),
    github,
    leetcode
  };

  mkdirSync(dirname(OUT_PATH), { recursive: true });
  writeFileSync(OUT_PATH, JSON.stringify(payload, null, 2) + "\n", "utf8");
  console.log(
    `Synced activity: GitHub=${github.totalContributions}, LeetCode=${leetcode.totalSolved} solved (${leetcode.totalActiveDays} active days)`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
