export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface ContributionData {
  total: number;
  yearRange: string;
  weeks: ContributionDay[][];
}

export function extractRepoFullName(url: string): string {
  const parts = url
    .trim()
    .replace(/\/+$/, "")
    .replace(/\.git$/i, "")
    .split("/")
    .filter(Boolean);
  if (parts.length < 2) return "";
  return `${parts[parts.length - 2]}/${parts[parts.length - 1]}`.toLowerCase();
}

export function extractRepoName(url: string): string {
  const parts = url
    .trim()
    .replace(/\/+$/, "")
    .replace(/\.git$/i, "")
    .split("/");
  return (parts[parts.length - 1] || "").toLowerCase();
}

export function normalizeContributions(raw: {
  contributions?: Array<{ date?: string; count?: number; level?: number }>;
  total?: number | { lastYear?: number };
  yearRange?: string;
}): ContributionData {
  const days: ContributionDay[] = Array.isArray(raw.contributions)
    ? raw.contributions.map((d) => {
        const lvl = Number(d.level);
        return {
          date: String(d.date || ""),
          count: Math.max(0, Number(d.count) || 0),
          level: lvl >= 4 ? 4 : lvl >= 3 ? 3 : lvl >= 2 ? 2 : lvl >= 1 ? 1 : 0,
        };
      })
    : [];

  if (days.length === 0) {
    return buildFallbackContributions();
  }

  const padded: ContributionDay[] = [];
  const firstDate = days[0]?.date;
  if (firstDate) {
    const startDay = new Date(`${firstDate}T00:00:00Z`).getUTCDay();
    for (let i = 0; i < startDay; i++) {
      padded.push({ date: "", count: 0, level: 0 });
    }
  }
  padded.push(...days);

  const weeks: ContributionDay[][] = [];
  for (let i = 0; i < padded.length; i += 7) {
    weeks.push(padded.slice(i, i + 7));
  }

  const last52 = weeks.slice(-52);
  let total = 0;
  if (typeof raw.total === "number" && Number.isFinite(raw.total)) {
    total = raw.total;
  } else if (raw.total && typeof raw.total === "object" && typeof raw.total.lastYear === "number") {
    total = raw.total.lastYear;
  } else {
    total = days.reduce((sum, d) => sum + d.count, 0);
  }

  const validDates = days.filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d.date));
  const startYear = validDates[0]?.date.slice(0, 4) || "2025";
  const endYear = validDates[validDates.length - 1]?.date.slice(0, 4) || "2026";

  return {
    total,
    yearRange: raw.yearRange || (startYear === endYear ? startYear : `${startYear}-${endYear}`),
    weeks: last52,
  };
}

/** Deterministic tasteful heatmap fallback while offline or before username is customized */
export function buildFallbackContributions(): ContributionData {
  const weeks: ContributionDay[][] = [];
  let total = 0;
  let seed = 4219;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (let w = 0; w < 52; w++) {
    const week: ContributionDay[] = [];
    for (let d = 0; d < 7; d++) {
      const r = rand();
      const wave = 0.25 * Math.sin(w * 0.4) + 0.15 * Math.cos(d * 0.9);
      const val = r + wave;
      const level: 0 | 1 | 2 | 3 | 4 =
        val > 0.96 ? 4 : val > 0.84 ? 3 : val > 0.66 ? 2 : val > 0.46 ? 1 : 0;
      const count = level === 0 ? 0 : level * 2 + Math.floor(rand() * 3);
      total += count;
      week.push({ date: `2026-W${String(w + 1).padStart(2, "0")}-${d + 1}`, count, level });
    }
    weeks.push(week);
  }
  return { total, yearRange: "2025-2026", weeks };
}
