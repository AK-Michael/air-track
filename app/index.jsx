import { useState } from "react";
import {
  View,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  Keyboard,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

import SearchBar from "../components/SearchBar";
import FlightCard from "../components/FlightCard";
import FlightMap from "../components/FlightMap";
import { getFlights } from "../api/flights";
import Loader from "../components/Loader";
import { useTheme } from "../hooks/useTheme";
import { getFlightRouteId } from "../utils/format";

export default function HomeScreen() {
  const [query, setQuery] = useState("");
  const [searchType, setSearchType] = useState("flight");
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  const router = useRouter();
  const { colors } = useTheme();

  const handleSearch = async () => {
    const trimmed = query.trim();
    if (!trimmed) return;

    Keyboard.dismiss();
    setLoading(true);
    setError("");
    setFlights([]);
    setHasSearched(true);

    try {
      const data = await getFlights(trimmed, searchType);
      if (data.length === 0) {
        setError("No flights found. Try another search.");
      }
      setFlights(data);
    } catch (err) {
      setError(err.message || "Failed to fetch flight data. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const openFlightDetails = (flight, index) => {
    router.push({
      pathname: `/details/${getFlightRouteId(flight, index)}`,
      params: { flight: JSON.stringify(flight) },
    });
  };

  const hasMapData = flights.some(
    (flight) =>
      typeof flight.latitude === "number" && typeof flight.longitude === "number"
  );

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={[styles.headerTitle, { color: colors.title }]}>
            Air Track
          </Text>
        </View>

        <SearchBar
          value={query}
          onChangeText={setQuery}
          onSearch={handleSearch}
          searchType={searchType}
          onSearchTypeChange={setSearchType}
        />

        {loading ? (
          <Loader />
        ) : error ? (
          <Text style={[styles.message, { color: colors.text }]}>{error}</Text>
        ) : (
          <FlatList
            data={flights}
            keyExtractor={(item, index) =>
              `${getFlightRouteId(item, index)}-${item.departureTime || item.latitude || index}`
            }
            renderItem={({ item, index }) => (
              <TouchableOpacity
                activeOpacity={0.85}
                onPress={() => openFlightDetails(item, index)}
              >
                <FlightCard flight={item} />
              </TouchableOpacity>
            )}
            contentContainerStyle={styles.listContent}
            keyboardShouldPersistTaps="handled"
            ListHeaderComponent={
              hasMapData ? (
                <View style={styles.mapSection}>
                  <Text style={[styles.mapLabel, { color: colors.title }]}>
                    Live aircraft map
                  </Text>
                  <FlightMap flights={flights} height={200} />
                </View>
              ) : null
            }
            ListEmptyComponent={
              hasSearched ? null : (
                <Text style={[styles.message, { color: colors.text }]}>
                  Search by flight number, airline, airport code, or city to get started.
                </Text>
              )
            }
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  container: { flex: 1, paddingHorizontal: 16 },
  header: {
    alignItems: "center",
    paddingVertical: 16,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "700",
  },
  listContent: {
    paddingBottom: 24,
  },
  mapSection: {
    marginBottom: 8,
  },
  mapLabel: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
  },
  message: {
    textAlign: "center",
    marginTop: 24,
    lineHeight: 22,
    paddingHorizontal: 12,
  },
});
