# Air Track

A React Native flight tracking app built with Expo. Search flights by number, airline, airport code, or city, view live aircraft positions, and explore route maps.

## Features

- Search by flight number, airline, airport code, or city
- Live aircraft tracking via OpenSky (city search)
- Scheduled flight data via AviationStack
- Interactive maps with live positions or departure/arrival routes
- Light and dark mode support

## Prerequisites

- [Node.js](https://nodejs.org/) 18+
- [Expo Go](https://expo.dev/go) on your phone, or an iOS/Android simulator
- Free [AviationStack](https://aviationstack.com/) API key (for flight, airline, and airport searches)

## Setup

1. Clone the repository:

   ```bash
   git clone <your-repo-url>
   cd air-track
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create your environment file:

   ```bash
   cp .env.example .env
   ```

4. Add your AviationStack API key to `.env`:

   ```
   EXPO_PUBLIC_AVIATIONSTACK_API_KEY=your_key_here
   ```

## Run

```bash
npm start
```

Then scan the QR code with Expo Go, or press `i` for iOS simulator / `a` for Android emulator.

> **Note:** The project uses `--offline` mode by default to avoid Expo CLI network issues. Use `npm run start:online` if you prefer the full online dependency check.

## Project structure

```
app/           # Expo Router screens
api/           # Flight data fetching
components/    # UI components
constants/     # Theme colors
hooks/         # Shared hooks
utils/         # Formatting and geocoding helpers
```

## APIs used

| API | Purpose | Key required |
|-----|---------|--------------|
| [AviationStack](https://aviationstack.com/) | Flight, airline, airport searches | Yes |
| [OpenSky Network](https://opensky-network.org/) | Live aircraft near a city | No |
| [Open-Meteo Geocoding](https://open-meteo.com/) | City/airport coordinates for maps | No |

## License

Private portfolio project.
