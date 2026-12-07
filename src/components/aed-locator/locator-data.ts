export type Country = "be" | "ch";
export type Language = "fr" | "nl" | "de";
export type Coordinates = [lat: number, lon: number];
export type Locality = [name: string, postalCode: string, lat: number, lon: number];

export type Device = {
  id: string;
  lat: number;
  lon: number;
  access: "public" | "permissive" | "unknown";
  name?: string;
  location?: string;
  address?: string;
  hours?: string;
};

export type DeviceSnapshot = { date: string; points: Device[] };
export type Center = { label: string; coords: Coordinates };

export const countries = {
  be: {
    bounds: [[49.48, 2.53], [51.51, 6.41]] as [Coordinates, Coordinates],
    source: "OpenAEDMap",
    sourceUrl: "https://openaedmap.org/",
  },
  ch: {
    bounds: [[45.82, 5.95], [47.81, 10.50]] as [Coordinates, Coordinates],
    source: "Defikarte",
    sourceUrl: "https://github.com/defikarte/defi_data",
  },
};

export function normalize(text: string) {
  return text.toLowerCase().normalize("NFKD").replace(/\p{M}/gu, "")
    .replace(/ß/g, "ss").replace(/[^a-z0-9]+/g, " ").trim();
}

const aliases: Record<Country, Record<string, string>> = {
  be: {
    brussel: "1000", bruxelles: "1000", brussels: "1000",
    gand: "9000", ghent: "9000", anvers: "2000", antwerp: "2000",
    luik: "4000", leuven: "3000", louvain: "3000",
    namen: "5000", bergen: "7000", bruges: "8000", oostende: "8400", ostende: "8400",
  },
  ch: {
    geneve: "1201", genf: "1201", geneva: "1201", zurich: "8001",
    bern: "3011", berne: "3011", basel: "4051", bale: "4051",
    lausanne: "1003", luzern: "6003", lucerne: "6003",
    fribourg: "1700", freiburg: "1700", sion: "1950", sitten: "1950",
    biel: "2502", bienne: "2502", lugano: "6900", lugan: "6900",
    neuchatel: "2000", neuenburg: "2000", "st gallen": "9000", "saint gall": "9000",
  },
};

export function findLocality(input: string, localities: Locality[], country: Country): Center | null {
  const query = normalize(input);
  if (!query) return null;
  const alias = Object.hasOwn(aliases[country], query) ? aliases[country][query] : undefined;
  const matches = localities.filter(([name, postalCode]) => {
    const city = normalize(name);
    return postalCode === (alias ?? query) || city === query || `${city} ${postalCode}` === query;
  });
  // Some postal codes name several bureaux or villages. Use the distinct coordinates.
  const coords = new Map<string, Coordinates>();
  const candidates = alias ? matches.filter((row) => row[1] === alias) : matches;
  for (const [, , lat, lon] of candidates) coords.set(`${lat},${lon}`, [lat, lon]);
  if (!coords.size) return null;
  const positions = [...coords.values()];
  const [lat, lon] = positions.reduce(([x, y], [a, b]) => [x + a, y + b], [0, 0]);
  const label = /^\d+$/.test(query) ? `${candidates[0][0]} (${query})` : input.trim();
  return { label, coords: [lat / positions.length, lon / positions.length] };
}

export function distanceKm([lat, lon]: Coordinates, point: Device) {
  const rad = Math.PI / 180;
  const h = Math.sin(((point.lat - lat) * rad) / 2) ** 2
    + Math.cos(lat * rad) * Math.cos(point.lat * rad) * Math.sin(((point.lon - lon) * rad) / 2) ** 2;
  return 12742 * Math.asin(Math.min(1, Math.sqrt(h)));
}
