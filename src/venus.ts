// ARA 1449 — Venus Explorer core.
// Rounded reference atmosphere (VIRA-style averages), fixed data, offline.

export const VERSION = "1.0.0";
export const PORT = 14490;
export const REFERENCE_DATE = "2026-12-18";

export type ProfilePoint = { altitude_km: number; temp_c: number; pressure_bar: number };
export type Mission = { name: string; year: number; agency: string; type: string; note: string };

export const PROFILE: ProfilePoint[] = [
  { altitude_km: 0, temp_c: 464, pressure_bar: 92 },
  { altitude_km: 10, temp_c: 385, pressure_bar: 47 },
  { altitude_km: 20, temp_c: 306, pressure_bar: 22 },
  { altitude_km: 30, temp_c: 220, pressure_bar: 9.4 },
  { altitude_km: 40, temp_c: 143, pressure_bar: 3.7 },
  { altitude_km: 45, temp_c: 110, pressure_bar: 2.0 },
  { altitude_km: 50, temp_c: 75, pressure_bar: 1.07 },
  { altitude_km: 55, temp_c: 47, pressure_bar: 0.53 },
  { altitude_km: 60, temp_c: 20, pressure_bar: 0.24 },
  { altitude_km: 65, temp_c: -10, pressure_bar: 0.10 },
  { altitude_km: 70, temp_c: -43, pressure_bar: 0.04 },
  { altitude_km: 80, temp_c: -80, pressure_bar: 0.005 },
  { altitude_km: 90, temp_c: -95, pressure_bar: 0.0004 },
  { altitude_km: 100, temp_c: -110, pressure_bar: 0.00003 },
];

export const LAYERS = [
  { name: "surface", from_km: 0, to_km: 0, note: "basalt plains, 464°C, 92 bar — lead melts here" },
  { name: "lower atmosphere", from_km: 0, to_km: 47, note: "dense CO2 haze, almost no wind at the ground" },
  { name: "lower cloud deck", from_km: 47, to_km: 50.5, note: "sulfuric-acid droplets begin" },
  { name: "middle cloud deck", from_km: 50.5, to_km: 56.5, note: "acid clouds; near-Earth temperature and pressure" },
  { name: "upper cloud deck", from_km: 56.5, to_km: 70, note: "acid cloud tops, super-rotation winds ~360 km/h" },
  { name: "mesosphere", from_km: 70, to_km: 100, note: "thin, cold, fading into space" },
];

export const MISSIONS: Mission[] = [
  { name: "Mariner 2", year: 1962, agency: "NASA", type: "flyby", note: "first successful planetary flyby" },
  { name: "Venera 7", year: 1970, agency: "USSR", type: "lander", note: "first soft landing on another planet" },
  { name: "Venera 9", year: 1975, agency: "USSR", type: "lander", note: "first photos from the surface" },
  { name: "Pioneer Venus", year: 1978, agency: "NASA", type: "orbiter", note: "radar altimetry and probes" },
  { name: "Venera 13", year: 1982, agency: "USSR", type: "lander", note: "colour surface panoramas, survived 127 min" },
  { name: "Vega 1", year: 1985, agency: "USSR", type: "balloon", note: "balloon drifted in the cloud deck" },
  { name: "Magellan", year: 1990, agency: "NASA", type: "orbiter", note: "radar-mapped 98% of the surface" },
  { name: "Venus Express", year: 2006, agency: "ESA", type: "orbiter", note: "atmosphere and plasma studies" },
  { name: "Akatsuki", year: 2015, agency: "JAXA", type: "orbiter", note: "cloud dynamics and super-rotation" },
  { name: "Parker Solar Probe", year: 2018, agency: "NASA", type: "flyby", note: "gravity assists skimmed the upper atmosphere" },
];

export function layerAt(altitudeKm: number): string {
  if (altitudeKm <= 0) return "surface";
  for (const l of LAYERS.slice(1)) {
    if (altitudeKm >= l.from_km && altitudeKm < l.to_km) return l.name;
  }
  return "mesosphere";
}

export function conditionsAt(altitudeKm: number) {
  if (!(altitudeKm >= 0 && altitudeKm <= 100)) {
    throw new Error("altitude_km must be between 0 and 100");
  }
  let a = PROFILE[0], b = PROFILE[PROFILE.length - 1];
  for (let i = 0; i < PROFILE.length - 1; i++) {
    if (altitudeKm >= PROFILE[i].altitude_km && altitudeKm <= PROFILE[i + 1].altitude_km) {
      a = PROFILE[i]; b = PROFILE[i + 1]; break;
    }
  }
  const span = b.altitude_km - a.altitude_km;
  const f = span === 0 ? 0 : (altitudeKm - a.altitude_km) / span;
  const temp = a.temp_c + f * (b.temp_c - a.temp_c);
  const pressure = Math.exp(Math.log(a.pressure_bar) + f * (Math.log(b.pressure_bar) - Math.log(a.pressure_bar)));
  const layer = LAYERS.find((l) => l.name === layerAt(altitudeKm));
  return {
    altitude_km: altitudeKm,
    temp_c: Math.round(temp * 10) / 10,
    pressure_bar: Math.round(pressure * 10000) / 10000,
    layer: layerAt(altitudeKm),
    layer_note: layer ? layer.note : "",
    earthlike: temp >= 0 && temp <= 60 && pressure >= 0.3 && pressure <= 1.5,
    acid_clouds: altitudeKm >= 47 && altitudeKm <= 70,
  };
}

export function missionsByType(type: string): Mission[] {
  if (type === "all") return [...MISSIONS];
  const rows = MISSIONS.filter((m) => m.type === type);
  if (rows.length === 0) throw new Error(`unknown mission type: ${type}`);
  return rows;
}

export function explore(altitudeKm: number, missionType = "all") {
  return {
    reference_date: REFERENCE_DATE,
    conditions: conditionsAt(altitudeKm),
    profile: PROFILE,
    layers: LAYERS,
    missions: missionsByType(missionType),
    summary: {
      surface_temp_c: PROFILE[0].temp_c,
      surface_pressure_bar: PROFILE[0].pressure_bar,
      cloud_deck_km: [47, 70],
      earthlike_band_km: [50, 60],
      missions_total: MISSIONS.length,
      first_landing: "Venera 7 (1970)",
    },
  };
}

export function demoData() {
  return explore(55, "all");
}

export function chartSvg(): string {
  const width = 960, height = 540, left = 110, top = 60, plotW = 760, plotH = 390;
  const x = (temp: number) => left + ((temp + 150) / 650) * plotW;
  const y = (alt: number) => top + plotH - (alt / 100) * plotH;
  const pts = PROFILE.map((p) => `${x(p.temp_c).toFixed(1)},${y(p.altitude_km).toFixed(1)}`).join(" ");
  const parts = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" font-family="sans-serif">`,
    `<rect width="${width}" height="${height}" fill="#170f02"/>`,
    `<text x="60" y="38" font-size="22" fill="#fef3c7">Venus temperature by altitude — ARA 1449</text>`,
    `<rect x="${left}" y="${y(70).toFixed(1)}" width="${plotW}" height="${(y(47) - y(70)).toFixed(1)}" fill="#f59e0b" opacity="0.16"/>`,
    `<text x="${left + plotW - 8}" y="${(y(58)).toFixed(1)}" font-size="14" text-anchor="end" fill="#fcd34d">acid cloud deck 47–70 km</text>`,
    `<polyline points="${pts}" fill="none" stroke="#f59e0b" stroke-width="4" stroke-linejoin="round"/>`,
  ];
  for (const p of PROFILE) {
    parts.push(`<circle cx="${x(p.temp_c).toFixed(1)}" cy="${y(p.altitude_km).toFixed(1)}" r="5" fill="#fde68a"/>`);
    parts.push(`<text x="${left - 14}" y="${(y(p.altitude_km) + 5).toFixed(1)}" font-size="14" text-anchor="end" fill="#d6c49a">${p.altitude_km} km</text>`);
  }
  parts.push(`<text x="${x(464).toFixed(1)}" y="${(y(0) - 14).toFixed(1)}" font-size="16" text-anchor="end" fill="#fef3c7">surface 464°C · 92 bar</text>`);
  parts.push(`<text x="60" y="${height - 18}" font-size="13" fill="#a88d55">Rounded reference atmosphere · reference ${REFERENCE_DATE} · generated by ARA 1449</text></svg>`);
  return parts.join("\n") + "\n";
}
