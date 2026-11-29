/**
 * Pure calculation engines for Age & Date Fun apps.
 */

export interface PlanetAgeRow {
  planet: string;
  emoji: string;
  orbitalYears: number;
  ageYears: number;
  nextBirthdayDays: number;
  accent: string;
}

const PLANETS = [
  { planet: "Mercury", emoji: "☿️", orbitalYears: 0.2408467, accent: "from-[#F4F1FF] to-[#E5DEFF]" },
  { planet: "Venus", emoji: "💛", orbitalYears: 0.61519726, accent: "from-[#FFF6DC] to-[#FFE4A0]" },
  { planet: "Earth", emoji: "🌍", orbitalYears: 1, accent: "from-[#E5F3FF] to-[#C2E3FF]" },
  { planet: "Mars", emoji: "🔴", orbitalYears: 1.8808158, accent: "from-[#FFEBE5] to-[#FFC8B8]" },
  { planet: "Jupiter", emoji: "🟠", orbitalYears: 11.862615, accent: "from-[#FFF1E2] to-[#FFD2A6]" },
  { planet: "Saturn", emoji: "🪐", orbitalYears: 29.447498, accent: "from-[#FFF7E6] to-[#FFE2A8]" },
  { planet: "Uranus", emoji: "🩵", orbitalYears: 84.016846, accent: "from-[#E3FAF6] to-[#BCEEE5]" },
  { planet: "Neptune", emoji: "🔵", orbitalYears: 164.79132, accent: "from-[#EAF0FF] to-[#C6D6FF]" },
];

export function parseStrictIsoUtc(iso: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!m) return null;
  const y = Number(m[1]);
  const mo = Number(m[2]) - 1;
  const d = Number(m[3]);
  const dt = new Date(Date.UTC(y, mo, d));
  if (
    dt.getUTCFullYear() !== y ||
    dt.getUTCMonth() !== mo ||
    dt.getUTCDate() !== d
  ) {
    return null;
  }
  return dt;
}

export function calculatePlanetaryAges(
  birthIso: string,
  refDate = new Date()
): { ok: true; earthDays: number; planets: PlanetAgeRow[] } | { ok: false; error: string } {
  const birth = parseStrictIsoUtc(birthIso);
  if (!birth) return { ok: false, error: "Enter a valid birth date (YYYY-MM-DD)." };

  const todayUtc = new Date(
    Date.UTC(refDate.getUTCFullYear(), refDate.getUTCMonth(), refDate.getUTCDate())
  );
  const diffMs = todayUtc.getTime() - birth.getTime();
  if (diffMs < 0) return { ok: false, error: "Birth date cannot be in the future." };

  const earthDays = Math.floor(diffMs / 86400000);
  const earthYearsExact = earthDays / 365.2425;

  const planets = PLANETS.map((p) => {
    const ageYears = earthYearsExact / p.orbitalYears;
    const nextAgeInt = Math.floor(ageYears) + 1;
    const targetEarthDays = nextAgeInt * p.orbitalYears * 365.2425;
    const nextBirthdayDays = Math.max(0, Math.ceil(targetEarthDays - earthDays));
    return {
      planet: p.planet,
      emoji: p.emoji,
      orbitalYears: p.orbitalYears,
      ageYears,
      nextBirthdayDays,
      accent: p.accent,
    };
  });

  return { ok: true, earthDays, planets };
}

export function calculateLifeInNumbers(birthIso: string, now = new Date()) {
  const birth = parseStrictIsoUtc(birthIso);
  if (!birth) return { ok: false as const, error: "Enter a valid birth date." };

  const ms = now.getTime() - birth.getTime();
  if (ms < 0) return { ok: false as const, error: "Birth date cannot be in the future." };

  const days = Math.floor(ms / 86400000);
  const hours = Math.floor(ms / 3600000);
  const minutes = Math.floor(ms / 60000);
  const heartbeats = Math.round(minutes * 72); // Avg ~72 bpm resting/active blend
  const breaths = Math.round(minutes * 16); // Avg ~16 breaths/min
  const sleepHours = Math.round(days * 8);
  const moonCycles = Number((days / 29.53059).toFixed(1));

  return {
    ok: true as const,
    days,
    hours,
    minutes,
    heartbeats,
    breaths,
    sleepHours,
    moonCycles,
  };
}

const WEEKDAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const ZODIAC_RANGES = [
  { name: "Capricorn ♑", endMonth: 1, endDay: 19 },
  { name: "Aquarius ♒", endMonth: 2, endDay: 18 },
  { name: "Pisces ♓", endMonth: 3, endDay: 20 },
  { name: "Aries ♈", endMonth: 4, endDay: 19 },
  { name: "Taurus ♉", endMonth: 5, endDay: 20 },
  { name: "Gemini ♊", endMonth: 6, endDay: 20 },
  { name: "Cancer ♋", endMonth: 7, endDay: 22 },
  { name: "Leo ♌", endMonth: 8, endDay: 22 },
  { name: "Virgo ♍", endMonth: 9, endDay: 22 },
  { name: "Libra ♎", endMonth: 10, endDay: 22 },
  { name: "Scorpio ♏", endMonth: 11, endDay: 21 },
  { name: "Sagittarius ♐", endMonth: 12, endDay: 21 },
  { name: "Capricorn ♑", endMonth: 12, endDay: 31 },
];

const BIRTHSTONES = [
  "Garnet",
  "Amethyst",
  "Aquamarine",
  "Diamond",
  "Emerald",
  "Pearl / Alexandrite",
  "Ruby",
  "Peridot",
  "Sapphire",
  "Opal / Tourmaline",
  "Topaz / Citrine",
  "Turquoise / Tanzanite",
];

const CHINESE_ZODIAC = [
  "Monkey 🐒",
  "Rooster 🐓",
  "Dog 🐕",
  "Pig 🐖",
  "Rat 🐀",
  "Ox 🐂",
  "Tiger 🐅",
  "Rabbit 🐇",
  "Dragon 🐉",
  "Snake 🐍",
  "Horse 🐎",
  "Goat 🐐",
];

export function getBirthdayFunFacts(birthIso: string, now = new Date()) {
  const birth = parseStrictIsoUtc(birthIso);
  if (!birth) return { ok: false as const, error: "Enter a valid birth date." };

  const y = birth.getUTCFullYear();
  const m = birth.getUTCMonth() + 1;
  const d = birth.getUTCDate();
  const weekday = WEEKDAY_NAMES[birth.getUTCDay()];
  const zodiac =
    ZODIAC_RANGES.find((z) => m < z.endMonth || (m === z.endMonth && d <= z.endDay))
      ?.name ?? "Capricorn ♑";
  const birthstone = BIRTHSTONES[m - 1];
  const chineseSign = CHINESE_ZODIAC[((y % 12) + 12) % 12];
  const isLeapYearBorn = (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;

  const daysAlive = Math.max(0, Math.floor((now.getTime() - birth.getTime()) / 86400000));
  const nextMilestone = [1000, 5000, 10000, 15000, 20000, 25000, 30000, 36500].find(
    (ms) => ms > daysAlive
  );
  const season =
    m >= 3 && m <= 5
      ? "Spring 🌸"
      : m >= 6 && m <= 8
        ? "Summer ☀️"
        : m >= 9 && m <= 11
          ? "Autumn 🍂"
          : "Winter ❄️";

  return {
    ok: true as const,
    weekday,
    zodiac,
    birthstone,
    chineseSign,
    isLeapYearBorn,
    season,
    daysAlive,
    nextMilestoneDays: nextMilestone ?? 40000,
    daysToMilestone: (nextMilestone ?? 40000) - daysAlive,
  };
}

export function getTimeUntilWeekend(now = new Date(), fridayHour = 17) {
  const day = now.getDay(); // 0=Sun, 5=Fri, 6=Sat
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const targetMinutes = fridayHour * 60;

  const isWeekendNow =
    day === 6 ||
    day === 0 ||
    (day === 5 && currentMinutes >= targetMinutes);

  if (isWeekendNow) {
    return {
      isWeekend: true,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      progressPercent: 100,
    };
  }

  // Target upcoming Friday at fridayHour:00:00 local
  const target = new Date(now);
  const daysToFri = (5 - day + 7) % 7;
  target.setDate(now.getDate() + daysToFri);
  target.setHours(fridayHour, 0, 0, 0);

  const diffMs = Math.max(0, target.getTime() - now.getTime());
  const totalSec = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;

  // Mon 09:00 -> Fri 17:00 = 104h workweek progress estimate
  const workHoursTotal = 104 * 3600;
  const remainingClamped = Math.min(workHoursTotal, totalSec);
  const progressPercent = Math.round(((workHoursTotal - remainingClamped) / workHoursTotal) * 100);

  return {
    isWeekend: false,
    days,
    hours,
    minutes,
    seconds,
    progressPercent,
  };
}

export interface FestivalDateEntry {
  id: string;
  name: string;
  emoji: string;
  upcomingDatesIso: string[];
  note: string;
}

export const FESTIVALS: FestivalDateEntry[] = [
  {
    id: "new-year",
    name: "New Year's Day",
    emoji: "🎆",
    upcomingDatesIso: ["2027-01-01", "2028-01-01", "2029-01-01", "2030-01-01"],
    note: "Celebrated globally on January 1st.",
  },
  {
    id: "holi",
    name: "Holi (Festival of Colors)",
    emoji: "🎨",
    upcomingDatesIso: ["2027-03-22", "2028-03-11", "2029-02-28", "2030-03-19"],
    note: "Lunar Phalguna Purnima date may vary by 1 day regionally.",
  },
  {
    id: "diwali",
    name: "Diwali (Festival of Lights)",
    emoji: "🪔",
    upcomingDatesIso: ["2027-10-29", "2028-10-17", "2029-11-05", "2030-10-26"],
    note: "Kartika Amavasya date observed across India.",
  },
  {
    id: "christmas",
    name: "Christmas Day",
    emoji: "🎄",
    upcomingDatesIso: ["2026-12-25", "2027-12-25", "2028-12-25", "2029-12-25"],
    note: "Celebrated annually on December 25th.",
  },
];

export function getNextFestivalDate(festival: FestivalDateEntry, now = new Date()): string {
  const todayIso = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  return (
    festival.upcomingDatesIso.find((iso) => iso >= todayIso) ??
    festival.upcomingDatesIso[festival.upcomingDatesIso.length - 1]
  );
}
