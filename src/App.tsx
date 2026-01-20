import { useState, useEffect } from "react";
import { Box } from "@mui/material";
import { searchFlights } from "./lib/flight-api";
import FlightSearchForm from "./components/flight-search-form";
import FlightResults from "./components/flight-results";
import PriceGraph from "./components/PriceGraph";
import FlightFilters from "./components/FlightFilters";

export default function App() {
  const [flights, setFlights] = useState([]);
  const [filteredFlights, setFilteredFlights] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showResults, setShowResults] = useState(false);

  const [filters, setFilters] = useState({
    maxPrice: 1000,
    stops: { 0: true, 1: true, 2: true },
    airlines: {},
    departureTime: {
      morning: true,
      afternoon: true,
      evening: true,
      night: true,
    },
    maxDuration: 24,
  });

  const handleSearch = async (searchData: any) => {
    setLoading(true);
    setError("");
    setFlights([]);
    setShowResults(false);

    try {
      const results = await searchFlights(searchData);
      setFlights(results);
      setFilteredFlights(results);

      const airlineFilters: { [key: string]: boolean } = {};
      results.forEach((flight: any) => {
        const airlineName = flight.legs[0]?.carriers?.marketing[0]?.name;
        if (airlineName && !airlineFilters[airlineName]) {
          airlineFilters[airlineName] = true;
        }
      });

      setFilters((prev) => ({
        ...prev,
        airlines: airlineFilters,
      }));

      setShowResults(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (flights.length === 0) return;

    const filtered = flights.filter((flight: any) => {
      const price = flight.price.raw;
      const leg = flight.legs[0];
      const stops = leg.stopCount;
      const airlineName = leg.carriers.marketing[0]?.name;
      const durationHours = leg.durationInMinutes / 60;
      const departureHour = new Date(leg.departure).getHours();

      if (price > filters.maxPrice) return false;

      const stopKey = stops as keyof typeof filters.stops;
      if (!filters.stops[stopKey]) return false;

      const airlineKey = airlineName as keyof typeof filters.airlines;
      if (airlineName && !filters.airlines[airlineKey]) return false;

      if (durationHours > filters.maxDuration) return false;

      if (
        departureHour >= 6 &&
        departureHour < 12 &&
        !filters.departureTime.morning
      )
        return false;
      if (
        departureHour >= 12 &&
        departureHour < 17 &&
        !filters.departureTime.afternoon
      )
        return false;
      if (
        departureHour >= 17 &&
        departureHour < 21 &&
        !filters.departureTime.evening
      )
        return false;
      if (
        (departureHour >= 21 || departureHour < 6) &&
        !filters.departureTime.night
      )
        return false;

      return true;
    });

    setFilteredFlights(filtered);
  }, [flights, filters]);

  const handleFiltersChange = (newFilters: typeof filters) => {
    setFilters(newFilters);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          top: -50,
          right: -50,
          width: 200,
          height: 200,
          borderRadius: "50%",
          background: "rgba(255, 255, 255, 0.1)",
          zIndex: 0,
        }}
      />
      <Box
        sx={{
          position: "absolute",
          bottom: -100,
          left: -100,
          width: 300,
          height: 300,
          borderRadius: "50%",
          background: "rgba(255, 255, 255, 0.05)",
          zIndex: 0,
        }}
      />

      <FlightSearchForm onSearch={handleSearch} loading={loading} />

      {showResults && (
        <Box sx={{ maxWidth: "1400px", mx: "auto", px: 3, pb: 6 }}>
          <Box
            sx={{
              display: "flex",
              gap: 3,
              flexDirection: { xs: "column", lg: "row" },
            }}
          >
            <Box sx={{ flex: "0 0 auto", width: { xs: "100%", lg: "300px" } }}>
              <FlightFilters
                filters={filters}
                onFiltersChange={handleFiltersChange}
                totalFlights={flights.length}
                filteredCount={filteredFlights.length}
              />
            </Box>

            <Box sx={{ flex: 1, minWidth: 0 }}>
              <PriceGraph flights={filteredFlights} />
              <FlightResults
                flights={filteredFlights}
                loading={loading}
                error={error}
              />
            </Box>
          </Box>
        </Box>
      )}
    </Box>
  );
}
