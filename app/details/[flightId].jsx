import { ScrollView, Text, StyleSheet, View, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams, useRouter } from "expo-router";

import Icon from "../../components/Icon";
import FlightMap from "../../components/FlightMap";
import { useTheme } from "../../hooks/useTheme";
import {
  formatDateTime,
  formatDuration,
  formatAltitude,
  formatVelocity,
} from "../../utils/format";

function DetailRow({ label, value, colors }) {
  return (
    <View style={styles.row}>
      <Text style={[styles.label, { color: colors.title }]}>{label}</Text>
      <Text style={[styles.value, { color: colors.text }]}>{value}</Text>
    </View>
  );
}

export default function FlightDetailScreen() {
  const { flight: flightParam } = useLocalSearchParams();
  const router = useRouter();
  const { colors, primary } = useTheme();

  let flightData = null;
  try {
    flightData = flightParam ? JSON.parse(flightParam) : null;
  } catch {
    flightData = null;
  }

  if (!flightData) {
    return (
      <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
        <View style={styles.centered}>
          <Text style={[styles.errorText, { color: colors.text }]}>
            No flight data available.
          </Text>
          <TouchableOpacity onPress={() => router.back()} style={[styles.backButton, { backgroundColor: primary }]}>
            <Text style={styles.backButtonText}>Go Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const duration = formatDuration(flightData.departureTime, flightData.arrivalTime);

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backIcon}>
          <Icon name="arrow-back" size={24} color={colors.title} />
        </TouchableOpacity>
        <Text style={[styles.topBarTitle, { color: colors.title }]}>Flight Details</Text>
        <View style={styles.backIcon} />
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        <FlightMap flights={flightData} height={240} />

        <View style={[styles.card, { backgroundColor: colors.uiBackground }]}>
          <Text style={[styles.title, { color: colors.title }]}>
            {flightData.flightNumber}
          </Text>
          <Text style={[styles.subtitle, { color: colors.text }]}>
            {flightData.airline}
          </Text>

          <DetailRow
            label="Status"
            value={flightData.status}
            colors={colors}
          />

          {!flightData.isLive && (
            <>
              <DetailRow
                label="Departure"
                value={`${flightData.departure}${flightData.departureCity ? ` (${flightData.departureCity})` : ""}${flightData.departureIata ? ` [${flightData.departureIata}]` : ""}`}
                colors={colors}
              />
              <DetailRow
                label="Arrival"
                value={`${flightData.arrival}${flightData.arrivalCity ? ` (${flightData.arrivalCity})` : ""}${flightData.arrivalIata ? ` [${flightData.arrivalIata}]` : ""}`}
                colors={colors}
              />
              <DetailRow
                label="Departure Time"
                value={formatDateTime(flightData.departureTime)}
                colors={colors}
              />
              <DetailRow
                label="Arrival Time"
                value={formatDateTime(flightData.arrivalTime)}
                colors={colors}
              />
              <DetailRow label="Duration" value={duration} colors={colors} />
              <DetailRow label="Gate" value={flightData.gate || "N/A"} colors={colors} />
              <DetailRow label="Terminal" value={flightData.terminal || "N/A"} colors={colors} />
              <DetailRow label="Aircraft" value={flightData.aircraft || "N/A"} colors={colors} />
            </>
          )}

          {flightData.isLive && (
            <>
              <DetailRow
                label="Near"
                value={`${flightData.departureCity || "Unknown"}${flightData.arrivalCity ? `, ${flightData.arrivalCity}` : ""}`}
                colors={colors}
              />
              <DetailRow
                label="Position"
                value={
                  flightData.latitude != null && flightData.longitude != null
                    ? `${flightData.latitude.toFixed(4)}, ${flightData.longitude.toFixed(4)}`
                    : "N/A"
                }
                colors={colors}
              />
              <DetailRow
                label="Altitude"
                value={formatAltitude(flightData.altitude)}
                colors={colors}
              />
              <DetailRow
                label="Speed"
                value={formatVelocity(flightData.velocity)}
                colors={colors}
              />
            </>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 8,
    paddingVertical: 8,
  },
  backIcon: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  topBarTitle: {
    fontSize: 18,
    fontWeight: "600",
  },
  container: {
    padding: 16,
    paddingBottom: 32,
  },
  card: {
    borderRadius: 12,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 16,
  },
  row: {
    marginTop: 12,
  },
  label: {
    fontWeight: "600",
    fontSize: 14,
    marginBottom: 4,
  },
  value: {
    fontSize: 15,
    lineHeight: 22,
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
    gap: 16,
  },
  errorText: {
    fontSize: 16,
    textAlign: "center",
  },
  backButton: {
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  backButtonText: {
    color: "#fff",
    fontWeight: "600",
  },
});
