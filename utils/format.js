export function formatDateTime(value) {
  if (!value) return "N/A";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "N/A";
  return date.toLocaleString();
}

export function formatDuration(departureTime, arrivalTime) {
  if (!departureTime || !arrivalTime) return "N/A";

  const diff = new Date(arrivalTime) - new Date(departureTime);
  if (diff <= 0) return "N/A";

  const hours = Math.floor(diff / 1000 / 60 / 60);
  const minutes = Math.floor((diff / 1000 / 60) % 60);
  return `${hours}h ${minutes}m`;
}

export function formatAltitude(meters) {
  if (meters == null) return "N/A";
  const feet = Math.round(meters * 3.28084);
  return `${Math.round(meters)} m (${feet.toLocaleString()} ft)`;
}

export function formatVelocity(mps) {
  if (mps == null) return "N/A";
  const knots = Math.round(mps * 1.94384);
  const mph = Math.round(mps * 2.23694);
  return `${knots} kn (${mph} mph)`;
}

export function getFlightRouteId(flight, index = 0) {
  const callsign = flight.flightNumber?.trim();
  if (callsign && callsign !== "N/A") {
    return callsign.replace(/\s+/g, "-");
  }
  return `flight-${index}`;
}
