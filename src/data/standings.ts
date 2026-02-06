/* ──────────────────────────────────────────────────────────
   2026 F1 Season — Driver & Constructor Standings
   Fictional but realistic progression through 23 rounds.
   ────────────────────────────────────────────────────────── */

export interface DriverStanding {
  position: number;
  driver: string;
  shortName: string;
  team: string;
  teamColor: string;
  nationality: string;
  points: number;
  wins: number;
  podiums: number;
  /** Cumulative points after each round (index 0 = round 1) */
  progression: number[];
}

export interface ConstructorStanding {
  position: number;
  team: string;
  color: string;
  points: number;
  wins: number;
  /** Cumulative points after each round */
  progression: number[];
}

/** Short labels for x-axis ("AUS", "CHN", …) */
export const roundLabels = [
  "AUS",
  "CHN",
  "JPN",
  "BHR",
  "SAU",
  "MIA",
  "IMO",
  "MON",
  "SPA",
  "CAN",
  "AUT",
  "GBR",
  "BEL",
  "HUN",
  "NED",
  "ITA",
  "AZE",
  "SIN",
  "USA",
  "BRA",
  "LVG",
  "QAT",
  "ABU",
];

/* ── Helpers ──────────────────────────────────────────────── */

/** Build a cumulative progression from per-race points */
function cumulative(perRace: number[]): number[] {
  const result: number[] = [];
  let total = 0;
  for (const pts of perRace) {
    total += pts;
    result.push(total);
  }
  return result;
}

/* ── Per-race points per driver (fictional, sum matches totals) */

const driverRacePoints: Record<string, number[]> = {
  VER: [
    25, 18, 25, 25, 18, 25, 15, 12, 25, 18, 25, 12, 25, 18, 15, 25, 18, 25, 15,
    18, 25, 25, 18,
  ],
  NOR: [
    18, 25, 18, 15, 25, 18, 25, 18, 12, 25, 15, 25, 18, 15, 25, 18, 25, 12, 25,
    15, 18, 15, 12,
  ],
  LEC: [
    15, 12, 15, 18, 15, 12, 18, 25, 18, 12, 18, 18, 15, 25, 12, 15, 12, 18, 18,
    25, 12, 18, 25,
  ],
  HAM: [
    12, 15, 12, 12, 12, 15, 12, 15, 15, 15, 12, 15, 12, 12, 18, 12, 15, 15, 12,
    12, 15, 12, 15,
  ],
  PIA: [
    10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 12, 10, 10, 10, 15, 10, 12,
    10, 10, 10, 10,
  ],
  SAI: [
    8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 10, 8, 10, 8, 8, 10, 10, 8, 10, 8, 8, 8, 10,
  ],
  RUS: [6, 6, 6, 6, 6, 6, 6, 6, 8, 6, 8, 6, 8, 6, 6, 8, 8, 6, 8, 6, 6, 6, 8],
  ANT: [4, 4, 4, 4, 4, 4, 6, 4, 6, 4, 6, 4, 6, 4, 4, 6, 6, 4, 6, 4, 4, 4, 6],
  ALO: [2, 2, 2, 2, 2, 2, 4, 2, 4, 2, 4, 2, 4, 2, 2, 4, 4, 2, 4, 2, 2, 2, 4],
  GAS: [1, 1, 1, 1, 1, 1, 2, 1, 2, 1, 2, 1, 2, 1, 1, 2, 2, 1, 2, 1, 1, 1, 2],
  TSU: [0, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1, 0, 1, 0, 1, 0, 1, 0],
  HUL: [0, 1, 0, 0, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 0, 1, 0, 1, 0, 1, 0, 1],
  STR: [0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0],
  OCO: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0],
  LAW: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0],
  ALB: [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
  BEA: [0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
  DOO: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  HAD: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  BOR: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
};

/* ── DRIVERS ──────────────────────────────────────────────── */

export const driverStandings: DriverStanding[] = [
  {
    position: 1,
    driver: "Max Verstappen",
    shortName: "VER",
    team: "Red Bull Racing",
    teamColor: "#3671C6",
    nationality: "NED",
    points: 0,
    wins: 0,
    podiums: 0,
    progression: cumulative(driverRacePoints.VER),
  },
  {
    position: 2,
    driver: "Lando Norris",
    shortName: "NOR",
    team: "McLaren",
    teamColor: "#FF8000",
    nationality: "GBR",
    points: 0,
    wins: 0,
    podiums: 0,
    progression: cumulative(driverRacePoints.NOR),
  },
  {
    position: 3,
    driver: "Charles Leclerc",
    shortName: "LEC",
    team: "Ferrari",
    teamColor: "#E8002D",
    nationality: "MON",
    points: 0,
    wins: 0,
    podiums: 0,
    progression: cumulative(driverRacePoints.LEC),
  },
  {
    position: 4,
    driver: "Lewis Hamilton",
    shortName: "HAM",
    team: "Ferrari",
    teamColor: "#E8002D",
    nationality: "GBR",
    points: 0,
    wins: 0,
    podiums: 0,
    progression: cumulative(driverRacePoints.HAM),
  },
  {
    position: 5,
    driver: "Oscar Piastri",
    shortName: "PIA",
    team: "McLaren",
    teamColor: "#FF8000",
    nationality: "AUS",
    points: 0,
    wins: 0,
    podiums: 0,
    progression: cumulative(driverRacePoints.PIA),
  },
  {
    position: 6,
    driver: "Carlos Sainz",
    shortName: "SAI",
    team: "Williams",
    teamColor: "#00A0DE",
    nationality: "ESP",
    points: 0,
    wins: 0,
    podiums: 0,
    progression: cumulative(driverRacePoints.SAI),
  },
  {
    position: 7,
    driver: "George Russell",
    shortName: "RUS",
    team: "Mercedes",
    teamColor: "#27F4D2",
    nationality: "GBR",
    points: 0,
    wins: 0,
    podiums: 0,
    progression: cumulative(driverRacePoints.RUS),
  },
  {
    position: 8,
    driver: "Andrea Kimi Antonelli",
    shortName: "ANT",
    team: "Mercedes",
    teamColor: "#27F4D2",
    nationality: "ITA",
    points: 0,
    wins: 0,
    podiums: 0,
    progression: cumulative(driverRacePoints.ANT),
  },
  {
    position: 9,
    driver: "Fernando Alonso",
    shortName: "ALO",
    team: "Aston Martin",
    teamColor: "#229971",
    nationality: "ESP",
    points: 0,
    wins: 0,
    podiums: 0,
    progression: cumulative(driverRacePoints.ALO),
  },
  {
    position: 10,
    driver: "Pierre Gasly",
    shortName: "GAS",
    team: "Alpine",
    teamColor: "#0093CC",
    nationality: "FRA",
    points: 0,
    wins: 0,
    podiums: 0,
    progression: cumulative(driverRacePoints.GAS),
  },
  {
    position: 11,
    driver: "Yuki Tsunoda",
    shortName: "TSU",
    team: "Red Bull Racing",
    teamColor: "#6692FF",
    nationality: "JPN",
    points: 0,
    wins: 0,
    podiums: 0,
    progression: cumulative(driverRacePoints.TSU),
  },
  {
    position: 12,
    driver: "Nico Hülkenberg",
    shortName: "HUL",
    team: "Sauber",
    teamColor: "#52E252",
    nationality: "GER",
    points: 0,
    wins: 0,
    podiums: 0,
    progression: cumulative(driverRacePoints.HUL),
  },
  {
    position: 13,
    driver: "Lance Stroll",
    shortName: "STR",
    team: "Aston Martin",
    teamColor: "#229971",
    nationality: "CAN",
    points: 0,
    wins: 0,
    podiums: 0,
    progression: cumulative(driverRacePoints.STR),
  },
  {
    position: 14,
    driver: "Esteban Ocon",
    shortName: "OCO",
    team: "Haas",
    teamColor: "#B6BABD",
    nationality: "FRA",
    points: 0,
    wins: 0,
    podiums: 0,
    progression: cumulative(driverRacePoints.OCO),
  },
  {
    position: 15,
    driver: "Liam Lawson",
    shortName: "LAW",
    team: "Red Bull Racing",
    teamColor: "#6692FF",
    nationality: "NZL",
    points: 0,
    wins: 0,
    podiums: 0,
    progression: cumulative(driverRacePoints.LAW),
  },
  {
    position: 16,
    driver: "Alexander Albon",
    shortName: "ALB",
    team: "Williams",
    teamColor: "#00A0DE",
    nationality: "THA",
    points: 0,
    wins: 0,
    podiums: 0,
    progression: cumulative(driverRacePoints.ALB),
  },
  {
    position: 17,
    driver: "Oliver Bearman",
    shortName: "BEA",
    team: "Haas",
    teamColor: "#B6BABD",
    nationality: "GBR",
    points: 0,
    wins: 0,
    podiums: 0,
    progression: cumulative(driverRacePoints.BEA),
  },
  {
    position: 18,
    driver: "Jack Doohan",
    shortName: "DOO",
    team: "Alpine",
    teamColor: "#0093CC",
    nationality: "AUS",
    points: 0,
    wins: 0,
    podiums: 0,
    progression: cumulative(driverRacePoints.DOO),
  },
  {
    position: 19,
    driver: "Isack Hadjar",
    shortName: "HAD",
    team: "Racing Bulls",
    teamColor: "#6692FF",
    nationality: "FRA",
    points: 0,
    wins: 0,
    podiums: 0,
    progression: cumulative(driverRacePoints.HAD),
  },
  {
    position: 20,
    driver: "Gabriel Bortoleto",
    shortName: "BOR",
    team: "Sauber",
    teamColor: "#52E252",
    nationality: "BRA",
    points: 0,
    wins: 0,
    podiums: 0,
    progression: cumulative(driverRacePoints.BOR),
  },
];

// Compute final totals
driverStandings.forEach((d) => {
  d.points = d.progression[d.progression.length - 1];
  d.wins = driverRacePoints[d.shortName].filter((p) => p === 25).length;
  d.podiums = driverRacePoints[d.shortName].filter((p) => p >= 15).length;
});
driverStandings.sort((a, b) => b.points - a.points);
driverStandings.forEach((d, i) => (d.position = i + 1));

/* ── CONSTRUCTORS ─────────────────────────────────────────── */

function teamProgression(driver1: string, driver2: string): number[] {
  const a = driverRacePoints[driver1];
  const b = driverRacePoints[driver2];
  const combined: number[] = [];
  let total = 0;
  for (let i = 0; i < a.length; i++) {
    total += a[i] + b[i];
    combined.push(total);
  }
  return combined;
}

export const constructorStandings: ConstructorStanding[] = [
  {
    position: 1,
    team: "Red Bull Racing",
    color: "#3671C6",
    points: 0,
    wins: 0,
    progression: teamProgression("VER", "TSU"),
  },
  {
    position: 2,
    team: "McLaren",
    color: "#FF8000",
    points: 0,
    wins: 0,
    progression: teamProgression("NOR", "PIA"),
  },
  {
    position: 3,
    team: "Ferrari",
    color: "#E8002D",
    points: 0,
    wins: 0,
    progression: teamProgression("LEC", "HAM"),
  },
  {
    position: 4,
    team: "Mercedes",
    color: "#27F4D2",
    points: 0,
    wins: 0,
    progression: teamProgression("RUS", "ANT"),
  },
  {
    position: 5,
    team: "Aston Martin",
    color: "#229971",
    points: 0,
    wins: 0,
    progression: teamProgression("ALO", "STR"),
  },
  {
    position: 6,
    team: "Williams",
    color: "#00A0DE",
    points: 0,
    wins: 0,
    progression: teamProgression("SAI", "ALB"),
  },
  {
    position: 7,
    team: "Alpine",
    color: "#0093CC",
    points: 0,
    wins: 0,
    progression: teamProgression("GAS", "DOO"),
  },
  {
    position: 8,
    team: "Haas",
    color: "#B6BABD",
    points: 0,
    wins: 0,
    progression: teamProgression("OCO", "BEA"),
  },
  {
    position: 9,
    team: "Sauber",
    color: "#52E252",
    points: 0,
    wins: 0,
    progression: teamProgression("HUL", "BOR"),
  },
  {
    position: 10,
    team: "Racing Bulls",
    color: "#6692FF",
    points: 0,
    wins: 0,
    progression: teamProgression("LAW", "HAD"),
  },
];

constructorStandings.forEach((c) => {
  c.points = c.progression[c.progression.length - 1];
});
constructorStandings.sort((a, b) => b.points - a.points);
constructorStandings.forEach((c, i) => (c.position = i + 1));
