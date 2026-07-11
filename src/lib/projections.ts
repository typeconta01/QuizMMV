export type Projection = {
  currentRevenue: number;
  potentialRevenue: number;
  currentVisits: number;
  potentialVisits: number;
};

const PROJECTIONS: Record<string, Projection> = {
  "until-5k": {
    currentRevenue: 5_000,
    potentialRevenue: 10_000,
    currentVisits: 800,
    potentialVisits: 1_600,
  },
  "5k-10k": {
    currentRevenue: 7_500,
    potentialRevenue: 20_000,
    currentVisits: 1_400,
    potentialVisits: 3_700,
  },
  "10k-30k": {
    currentRevenue: 18_500,
    potentialRevenue: 60_000,
    currentVisits: 2_300,
    potentialVisits: 4_600,
  },
  "30k-100k": {
    currentRevenue: 50_000,
    potentialRevenue: 200_000,
    currentVisits: 5_000,
    potentialVisits: 10_000,
  },
  "above-100k": {
    currentRevenue: 150_000,
    potentialRevenue: 300_000,
    currentVisits: 8_000,
    potentialVisits: 16_000,
  },
};

const FALLBACK: Projection = PROJECTIONS["10k-30k"];

export function getProjection(revenueId?: string): Projection {
  if (!revenueId) return FALLBACK;
  return PROJECTIONS[revenueId] ?? FALLBACK;
}

export function formatBRL(value: number): string {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  });
}

export function formatNumber(value: number): string {
  return value.toLocaleString("pt-BR");
}
