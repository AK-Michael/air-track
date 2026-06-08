const cache = new Map();

export async function geocodeLocation(name) {
  const query = name?.trim();
  if (!query || query === "N/A" || query === "Unknown") return null;

  if (cache.has(query)) return cache.get(query);

  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=1`;
  const res = await fetch(url);
  if (!res.ok) return null;

  const data = await res.json();
  const result = data.results?.[0];
  if (!result) return null;

  const coords = {
    latitude: result.latitude,
    longitude: result.longitude,
    name: result.name,
  };
  cache.set(query, coords);
  return coords;
}
