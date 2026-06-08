import { useEffect, useMemo, useState } from "react";
import { View, Text, StyleSheet, ActivityIndicator } from "react-native";
import MapView, { Marker, Polyline } from "react-native-maps";

import { useTheme } from "../hooks/useTheme";
import { geocodeLocation } from "../utils/geocode";

function parseCoord(value) {
  if (value == null || value === "") return null;
  const num = typeof value === "number" ? value : Number(value);
  return Number.isFinite(num) ? num : null;
}

function toLiveMarkers(flights) {
  const list = Array.isArray(flights) ? flights : [flights];

  return list
    .map((flight) => {
      const latitude = parseCoord(flight.latitude);
      const longitude = parseCoord(flight.longitude);
      if (latitude == null || longitude == null) return null;

      return {
        ...flight,
        latitude,
        longitude,
        pinLabel: flight.flightNumber,
      };
    })
    .filter(Boolean);
}

async function toRouteMarkers(flight) {
  const lookups = [
    { key: "departure", label: "Departure", names: [flight.departureCity, flight.departure] },
    { key: "arrival", label: "Arrival", names: [flight.arrivalCity, flight.arrival] },
  ];

  const markers = [];

  for (const point of lookups) {
    for (const name of point.names) {
      const coords = await geocodeLocation(name);
      if (!coords) continue;

      markers.push({
        latitude: coords.latitude,
        longitude: coords.longitude,
        pinLabel: `${point.label}: ${coords.name}`,
        markerType: point.key,
      });
      break;
    }
  }

  return markers;
}

function getRegion(markers) {
  if (markers.length === 1) {
    const { latitude, longitude } = markers[0];
    return {
      latitude,
      longitude,
      latitudeDelta: 2,
      longitudeDelta: 2,
    };
  }

  const lats = markers.map((m) => m.latitude);
  const lngs = markers.map((m) => m.longitude);
  const minLat = Math.min(...lats);
  const maxLat = Math.max(...lats);
  const minLng = Math.min(...lngs);
  const maxLng = Math.max(...lngs);

  return {
    latitude: (minLat + maxLat) / 2,
    longitude: (minLng + maxLng) / 2,
    latitudeDelta: Math.max(1.5, (maxLat - minLat) * 1.8 || 1.5),
    longitudeDelta: Math.max(1.5, (maxLng - minLng) * 1.8 || 1.5),
  };
}

export default function FlightMap({ flights, height = 220 }) {
  const { colors, primary } = useTheme();
  const [markers, setMarkers] = useState([]);
  const [loading, setLoading] = useState(true);

  const flightList = useMemo(
    () => (Array.isArray(flights) ? flights : [flights]),
    [flights]
  );

  useEffect(() => {
    let cancelled = false;

    async function resolveMarkers() {
      setLoading(true);

      const liveMarkers = toLiveMarkers(flightList);
      if (liveMarkers.length > 0) {
        if (!cancelled) {
          setMarkers(liveMarkers);
          setLoading(false);
        }
        return;
      }

      if (flightList.length === 1) {
        const routeMarkers = await toRouteMarkers(flightList[0]);
        if (!cancelled) {
          setMarkers(routeMarkers);
          setLoading(false);
        }
        return;
      }

      if (!cancelled) {
        setMarkers([]);
        setLoading(false);
      }
    }

    resolveMarkers();
    return () => {
      cancelled = true;
    };
  }, [flightList]);

  const routeLine = markers.length === 2
    ? markers.map((m) => ({ latitude: m.latitude, longitude: m.longitude }))
    : [];

  if (loading) {
    return (
      <View style={[styles.empty, { height, backgroundColor: colors.uiBackground }]}>
        <ActivityIndicator color={primary} />
        <Text style={[styles.emptyText, { color: colors.text, marginTop: 8 }]}>
          Loading map...
        </Text>
      </View>
    );
  }

  if (markers.length === 0) {
    return (
      <View style={[styles.empty, { height, backgroundColor: colors.uiBackground }]}>
        <Text style={[styles.emptyText, { color: colors.text }]}>
          Map unavailable — could not find airport locations.
        </Text>
      </View>
    );
  }

  const region = getRegion(markers);

  return (
    <View style={[styles.wrapper, { height }]}>
      <MapView style={styles.map} initialRegion={region} showsUserLocation={false}>
        {routeLine.length === 2 && (
          <Polyline
            coordinates={routeLine}
            strokeColor={primary}
            strokeWidth={3}
            lineDashPattern={[6, 4]}
          />
        )}
        {markers.map((marker, index) => (
          <Marker
            key={`${marker.pinLabel}-${index}`}
            coordinate={{
              latitude: marker.latitude,
              longitude: marker.longitude,
            }}
            title={marker.pinLabel}
            description={marker.airline}
            pinColor={marker.markerType === "arrival" ? "#28a745" : primary}
          />
        ))}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: 12,
    overflow: "hidden",
    marginBottom: 16,
  },
  map: {
    flex: 1,
  },
  empty: {
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
    marginBottom: 16,
  },
  emptyText: {
    textAlign: "center",
    fontSize: 14,
    lineHeight: 20,
  },
});
