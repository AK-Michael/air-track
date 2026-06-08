const AVIATIONSTACK_API_KEY = process.env.EXPO_PUBLIC_AVIATIONSTACK_API_KEY;

async function getCityCoordinates(city) {
  const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;
  const res = await fetch(geoUrl);
  if (!res.ok) throw new Error("Geocoding request failed");

  const data = await res.json();
  if (data.results?.length > 0) {
    const { latitude, longitude, name, country } = data.results[0];
    return { latitude, longitude, name, country };
  }
  return null;
}

async function getOpenSkyFlights(city) {
  const coords = await getCityCoordinates(city);
  if (!coords) return [];

  const { latitude, longitude, name, country } = coords;
  const range = 2;
  const url = `https://opensky-network.org/api/states/all?lamin=${latitude - range}&lomin=${longitude - range}&lamax=${latitude + range}&lomax=${longitude + range}`;

  const res = await fetch(url);
  if (!res.ok) throw new Error("OpenSky request failed");

  const data = await res.json();
  if (!data.states) return [];

  return data.states
    .filter((flight) => flight[5] != null && flight[6] != null)
    .map((flight) => ({
      flightNumber: flight[1]?.trim() || "N/A",
      airline: "Unknown",
      departure: "Unknown",
      arrival: "Unknown",
      departureCity: name,
      arrivalCity: country || "",
      status: "In Air",
      departureTime: null,
      arrivalTime: null,
      latitude: flight[6],
      longitude: flight[5],
      altitude: flight[7],
      velocity: flight[9],
      isLive: true,
    }));
}

function mapAviationStackFlight(flight) {
  return {
    flightNumber: flight.flight?.iata || flight.flight?.number || "N/A",
    airline: flight.airline?.name || "N/A",
    departure: flight.departure?.airport || "N/A",
    arrival: flight.arrival?.airport || "N/A",
    departureCity: flight.departure?.city || "",
    arrivalCity: flight.arrival?.city || "",
    departureIata: flight.departure?.iata || "",
    arrivalIata: flight.arrival?.iata || "",
    status: flight.flight_status || "N/A",
    departureTime:
      flight.departure?.estimated || flight.departure?.scheduled || null,
    arrivalTime:
      flight.arrival?.estimated || flight.arrival?.scheduled || null,
    gate: flight.departure?.gate || flight.arrival?.gate || null,
    terminal: flight.departure?.terminal || flight.arrival?.terminal || null,
    aircraft: flight.aircraft?.iata || flight.aircraft?.icao24 || null,
    isLive: false,
  };
}

async function fetchAviationStack(params) {
  if (!AVIATIONSTACK_API_KEY) {
    throw new Error(
      "Missing AviationStack API key. Add EXPO_PUBLIC_AVIATIONSTACK_API_KEY to your .env file."
    );
  }

  const query = new URLSearchParams({
    access_key: AVIATIONSTACK_API_KEY,
    limit: "25",
    ...params,
  });

  const res = await fetch(`https://api.aviationstack.com/v1/flights?${query}`);
  const data = await res.json();

  if (data.error) {
    throw new Error(data.error.message || "AviationStack API error");
  }

  return data.data?.map(mapAviationStackFlight) || [];
}

async function getAviationStackFlights(query, type) {
  const trimmed = query.trim();

  if (type === "flight") {
    return fetchAviationStack({ flight_iata: trimmed.toUpperCase() });
  }

  if (type === "airline") {
    return fetchAviationStack({ airline_name: trimmed });
  }

  if (type === "airport") {
    const code = trimmed.toUpperCase();
    const [departures, arrivals] = await Promise.all([
      fetchAviationStack({ dep_iata: code }),
      fetchAviationStack({ arr_iata: code }),
    ]);

    const seen = new Set();
    return [...departures, ...arrivals].filter((flight) => {
      const key = `${flight.flightNumber}-${flight.departureTime}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }

  return fetchAviationStack({ flight_iata: trimmed.toUpperCase() });
}

export async function getFlights(query, type) {
  if (!query?.trim()) return [];

  if (type === "city") {
    return getOpenSkyFlights(query.trim());
  }

  return getAviationStackFlights(query, type);
}
