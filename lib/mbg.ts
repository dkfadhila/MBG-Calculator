const DAILY_BUDGET = 1_200_000_000_000;
const RECIPIENTS = 82_900_000;
const BASELINE_FOOD_PER_PORTION = 10_000;
const MBG_UNIT_RUPIAH = DAILY_BUDGET / RECIPIENTS;

export const MBG_CONSTANTS = {
  dailyBudget: DAILY_BUDGET,
  annualBudgetAllocation: 335_000_000_000_000,
  annualBudgetFullCoverage: DAILY_BUDGET * 365,
  recipients: RECIPIENTS,
  mbgUnitRupiah: MBG_UNIT_RUPIAH,
  foodPerPortionMin: 8_000,
  foodPerPortionMax: 10_000,
  opsPerPortionMin: 3_000,
  opsPerPortionMax: 5_000,
  totalPerPortionMin: 13_000,
  totalPerPortionMax: 15_000,
  baselineFoodPerPortion: BASELINE_FOOD_PER_PORTION,
  baselineOpsPerPortion: MBG_UNIT_RUPIAH - BASELINE_FOOD_PER_PORTION,
  baselineFoodDaily: BASELINE_FOOD_PER_PORTION * RECIPIENTS,
  baselineOpsDaily: DAILY_BUDGET - BASELINE_FOOD_PER_PORTION * RECIPIENTS,
  baselineFoodShare: BASELINE_FOOD_PER_PORTION / MBG_UNIT_RUPIAH,
  baselineOpsShare: (MBG_UNIT_RUPIAH - BASELINE_FOOD_PER_PORTION) / MBG_UNIT_RUPIAH,
  perSecond: DAILY_BUDGET / 86_400,
  perMinute: DAILY_BUDGET / 1_440,
  perHour: DAILY_BUDGET / 24,
  apbn2026: 3_800_000_000_000_000,
  educationBudget: 760_000_000_000_000
} as const;

export type ConversionType = "currency" | "rice" | "transport" | "custom";

export const conversionMeta: Record<
  ConversionType,
  {
    label: string;
    emoji: string;
    primaryLabel: string;
    primaryPlaceholder: string;
    secondaryLabel?: string;
    secondaryDefault?: number;
    secondaryPrefix?: string;
    example: string;
    helperText: string;
  }
> = {
  currency: {
    label: "Currency (Rupiah)",
    emoji: "💰",
    primaryLabel: "Jumlah Rupiah",
    primaryPlaceholder: "Rp10.000 = berapa MBG?",
    example: "Rp10,000 = berapa MBG?",
    helperText: "Konversi langsung dari nilai Rupiah ke unit MBG."
  },
  rice: {
    label: "Commodity (Rice per KG)",
    emoji: "🍚",
    primaryLabel: "Jumlah Beras (KG)",
    primaryPlaceholder: "1kg beras = berapa MBG?",
    secondaryLabel: "Harga Beras / KG",
    secondaryDefault: 15_000,
    secondaryPrefix: "Rp",
    example: "1kg beras = berapa MBG?",
    helperText: "Masukkan jumlah kg dan harga per kg untuk melihat ekuivalen MBG."
  },
  transport: {
    label: "Transportation (Ojek per KM)",
    emoji: "🛵",
    primaryLabel: "Jarak Tempuh (KM)",
    primaryPlaceholder: "10 km ojek setara berapa MBG?",
    secondaryLabel: "Tarif Ojek / KM",
    secondaryDefault: 2_500,
    secondaryPrefix: "Rp",
    example: "Tarif ojek per km = berapa MBG?",
    helperText: "Hitung biaya perjalanan dan konversikan ke unit MBG."
  },
  custom: {
    label: "Custom price input",
    emoji: "📦",
    primaryLabel: "Jumlah Unit",
    primaryPlaceholder: "20 item = berapa MBG?",
    secondaryLabel: "Harga per Unit",
    secondaryDefault: 10_000,
    secondaryPrefix: "Rp",
    example: "Harga custom = berapa MBG?",
    helperText: "Masukkan jumlah dan harga per unit untuk konversi fleksibel."
  }
};

export function parseNumber(value: string): number {
  const normalized = value.replace(/[^0-9.]/g, "");
  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? parsed : 0;
}

export function parseInteger(value: string): number {
  const normalized = value.replace(/[^\d]/g, "");
  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? parsed : 0;
}

export function formatIDR(value: number, withPrefix = true): string {
  const formatted = new Intl.NumberFormat("id-ID", {
    maximumFractionDigits: 0
  }).format(value);
  return withPrefix ? `Rp${formatted}` : formatted;
}

export function formatCompact(value: number): string {
  return new Intl.NumberFormat("id-ID", {
    notation: "compact",
    maximumFractionDigits: 1
  }).format(value);
}

export function formatDecimal(value: number): string {
  return new Intl.NumberFormat("id-ID", {
    maximumFractionDigits: 2
  }).format(value);
}

export function formatPercent(value: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "percent",
    maximumFractionDigits: 2
  }).format(value);
}

export function toInputIDR(value: string): string {
  const parsed = parseInteger(value);
  if (!parsed) {
    return "";
  }
  return formatIDR(parsed);
}

export function calculateMBG(args: {
  type: ConversionType;
  primary: number;
  secondary?: number;
}): { rupiahValue: number; mbgValue: number } {
  const { type, primary, secondary = 0 } = args;
  let rupiahValue = 0;

  if (type === "currency") {
    rupiahValue = primary;
  } else {
    rupiahValue = primary * secondary;
  }

  return {
    rupiahValue,
    mbgValue: rupiahValue / MBG_CONSTANTS.mbgUnitRupiah
  };
}
