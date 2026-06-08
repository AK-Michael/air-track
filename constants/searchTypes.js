export const SEARCH_TYPES = [
  { label: "Flight Number", value: "flight", placeholder: "e.g. AA100" },
  { label: "Airline", value: "airline", placeholder: "e.g. American Airlines" },
  { label: "Airport Code", value: "airport", placeholder: "e.g. JFK" },
  { label: "City", value: "city", placeholder: "e.g. London" },
];

export function getSearchPlaceholder(type) {
  return SEARCH_TYPES.find((item) => item.value === type)?.placeholder ?? "Search";
}
