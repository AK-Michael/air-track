import { View, Text, StyleSheet } from "react-native";

import Icon from "./Icon";
import { useTheme } from "../hooks/useTheme";
import { formatDateTime } from "../utils/format";

const STATUS_STYLES = {
  scheduled: { color: "#6c757d", label: "Scheduled" },
  active: { color: "#28a745", label: "In Air" },
  "en-route": { color: "#28a745", label: "In Air" },
  "in air": { color: "#28a745", label: "In Air" },
  landed: { color: "#007bff", label: "Landed" },
  cancelled: { color: "#dc3545", label: "Cancelled" },
  delayed: { color: "#ffc107", label: "Delayed" },
};

function getStatusStyle(status) {
  const key = status?.toLowerCase();
  return STATUS_STYLES[key] || { color: "#6c757d", label: status || "Unknown" };
}

export default function FlightCard({ flight }) {
  const { colors, primary } = useTheme();
  const { color, label } = getStatusStyle(flight.status);

  return (
    <View style={[styles.card, { backgroundColor: colors.uiBackground }]}>
      <Text style={[styles.title, { color: colors.title }]}>
        {flight.flightNumber}
      </Text>
      <Text style={[styles.subtitle, { color: colors.text }]}>{flight.airline}</Text>

      <View style={styles.routeContainer}>
        <View style={styles.routeItem}>
          <Icon name="flight-takeoff" size={20} color={primary} />
          <Text style={[styles.routeText, { color: colors.title }]}>
            {flight.departure}
            {flight.departureCity ? ` (${flight.departureCity})` : ""}
          </Text>
        </View>

        <Icon name="arrow-forward" size={22} color={colors.iconColor} />

        <View style={styles.routeItem}>
          <Icon name="flight-land" size={20} color="#28a745" />
          <Text style={[styles.routeText, { color: colors.title }]}>
            {flight.arrival}
            {flight.arrivalCity ? ` (${flight.arrivalCity})` : ""}
          </Text>
        </View>
      </View>

      <View style={styles.statusContainer}>
        <View style={[styles.statusDot, { backgroundColor: color }]} />
        <Text style={[styles.statusText, { color }]}>{label}</Text>
        {flight.isLive && (
          <View style={styles.liveBadge}>
            <Text style={styles.liveBadgeText}>LIVE</Text>
          </View>
        )}
      </View>

      {flight.isLive ? (
        <View style={styles.timeContainer}>
          <View style={styles.timeRow}>
            <Icon name="height" size={18} color={primary} />
            <Text style={[styles.timeText, { color: colors.text }]}>
              Altitude: {flight.altitude != null ? `${Math.round(flight.altitude)} m` : "N/A"}
            </Text>
          </View>
          <View style={styles.timeRow}>
            <Icon name="speed" size={18} color={primary} />
            <Text style={[styles.timeText, { color: colors.text }]}>
              Speed: {flight.velocity != null ? `${Math.round(flight.velocity * 1.94384)} kn` : "N/A"}
            </Text>
          </View>
        </View>
      ) : (
        <View style={styles.timeContainer}>
          <View style={styles.timeRow}>
            <Icon name="schedule" size={18} color={primary} />
            <Text style={[styles.timeText, { color: colors.text }]}>
              Departure: {formatDateTime(flight.departureTime)}
            </Text>
          </View>
          <View style={styles.timeRow}>
            <Icon name="access-time" size={18} color="#28a745" />
            <Text style={[styles.timeText, { color: colors.text }]}>
              Arrival: {formatDateTime(flight.arrivalTime)}
            </Text>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 10,
    padding: 16,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  title: { fontSize: 18, fontWeight: "bold" },
  subtitle: { fontSize: 14, marginBottom: 8 },
  routeContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginVertical: 8,
    gap: 8,
  },
  routeItem: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  routeText: { fontSize: 14, marginLeft: 6, flexShrink: 1 },
  statusContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 6,
    gap: 8,
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  statusText: {
    fontWeight: "600",
    fontSize: 15,
  },
  liveBadge: {
    backgroundColor: "#dc3545",
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  liveBadgeText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "700",
  },
  timeContainer: { marginTop: 8 },
  timeRow: { flexDirection: "row", alignItems: "center", marginVertical: 2 },
  timeText: { fontSize: 13, marginLeft: 6 },
});
