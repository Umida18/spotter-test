import {
  Box,
  Paper,
  Typography,
  Container,
  Avatar,
  CircularProgress,
  Alert,
  Chip,
  Button,
  Divider,
} from "@mui/material";
import {
  Warning,
  FlightTakeoff,
  FlightLand,
  TrendingDown,
  Star,
} from "@mui/icons-material";
import type { Itinerary } from "../type/type";

interface FlightResultsProps {
  flights: Itinerary[];
  loading: boolean;
  error?: string;
}

export default function FlightResults({
  flights,
  loading,
  error,
}: FlightResultsProps) {
  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            py: 12,
            gap: 3,
          }}
        >
          <Box sx={{ position: "relative" }}>
            <CircularProgress
              size={80}
              thickness={4}
              sx={{
                color: "white",
                opacity: 0.3,
              }}
            />
            <CircularProgress
              size={80}
              thickness={4}
              sx={{
                color: "white",
                position: "absolute",
                left: 0,
                top: 0,
              }}
              variant="indeterminate"
            />
          </Box>
          <Typography
            variant="h5"
            sx={{
              color: "white",
              fontWeight: 600,
              textAlign: "center",
            }}
          >
            Searching for the best flights...
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: "rgba(255, 255, 255, 0.8)",
              textAlign: "center",
            }}
          >
            Comparing prices from multiple airlines
          </Typography>
        </Box>
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert
          severity="error"
          sx={{
            mb: 4,
            borderRadius: 3,
            fontSize: "1rem",
            "& .MuiAlert-icon": {
              fontSize: 28,
            },
          }}
        >
          {error}
        </Alert>
      </Container>
    );
  }

  if (!flights.length) {
    return (
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Paper
          elevation={0}
          sx={{
            p: 8,
            borderRadius: 4,
            background: "rgba(255, 255, 255, 0.95)",
            backdropFilter: "blur(20px)",
            textAlign: "center",
          }}
        >
          <Box
            sx={{
              fontSize: "5rem",
              mb: 2,
              opacity: 0.3,
            }}
          >
            ✈️
          </Box>
          <Typography
            variant="h5"
            sx={{
              color: "text.secondary",
              mb: 1,
              fontWeight: 600,
            }}
          >
            No flights found
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Try adjusting your search criteria or filters
          </Typography>
        </Paper>
      </Container>
    );
  }

  const cheapestPrice = Math.min(...flights.map((f) => f.price.raw));

  return (
    <Box sx={{ py: 4 }}>
      <Box
        sx={{
          mb: 4,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        <Box>
          <Typography
            variant="h4"
            sx={{
              color: "white",
              fontWeight: 700,
              mb: 1,
              textShadow: "0 2px 10px rgba(0,0,0,0.2)",
            }}
          >
            {flights.length} Flights Available
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: "rgba(255, 255, 255, 0.9)",
            }}
          >
            Best prices from top airlines
          </Typography>
        </Box>

        <Box sx={{ display: "flex", gap: 1 }}>
          <Chip
            icon={<TrendingDown />}
            label={`From $${cheapestPrice}`}
            sx={{
              bgcolor: "rgba(255, 255, 255, 0.95)",
              color: "primary.main",
              fontWeight: 700,
              fontSize: "1rem",
              px: 2,
              py: 3,
            }}
          />
        </Box>
      </Box>

      <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
        {flights.map((flight: Itinerary) => {
          const leg = flight.legs[0];
          const airline = leg.carriers.marketing[0];
          const departure = leg.origin;
          const arrival = leg.destination;
          const isCheapest = flight.price.raw === cheapestPrice;

          return (
            <Paper
              key={flight.id}
              elevation={0}
              sx={{
                position: "relative",
                overflow: "hidden",
                borderRadius: 4,
                background: "rgba(255, 255, 255, 0.98)",
                backdropFilter: "blur(20px)",
                border: isCheapest
                  ? "2px solid #4caf50"
                  : "1px solid rgba(255, 255, 255, 0.3)",
                transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                "&:hover": {
                  transform: "translateY(-4px)",
                  boxShadow: "0 20px 60px rgba(0, 0, 0, 0.15)",
                  border: isCheapest
                    ? "2px solid #4caf50"
                    : "1px solid rgba(103, 126, 234, 0.5)",
                },
              }}
            >
              {/* Бейдж "Best Price" */}
              {isCheapest && (
                <Box
                  sx={{
                    position: "absolute",
                    top: 16,
                    left: 16,
                    bgcolor: "#4caf50",
                    color: "white",
                    px: 2,
                    py: 0.5,
                    borderRadius: 2,
                    fontWeight: 700,
                    fontSize: "0.75rem",
                    display: "flex",
                    alignItems: "center",
                    gap: 0.5,
                    boxShadow: "0 4px 12px rgba(76, 175, 80, 0.3)",
                  }}
                >
                  <Star sx={{ fontSize: 16 }} />
                  BEST PRICE
                </Box>
              )}

              <Box sx={{ p: 4 }}>
                {/* Верхняя часть: Авиакомпания и основная информация */}
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "flex-start",
                    justifyContent: "space-between",
                    flexWrap: { xs: "wrap", md: "nowrap" },
                    gap: 3,
                    mb: 3,
                  }}
                >
                  {/* Логотип и название авиакомпании */}
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 2,
                      minWidth: 200,
                    }}
                  >
                    <Avatar
                      src={
                        typeof airline.logoUrl === "string"
                          ? airline.logoUrl
                          : undefined
                      }
                      alt={airline.name}
                      sx={{
                        width: 56,
                        height: 56,
                        border: "2px solid #f0f0f0",
                        bgcolor: "white",
                      }}
                    >
                      ✈️
                    </Avatar>
                    <Box>
                      <Typography
                        variant="h6"
                        sx={{ fontWeight: 700, lineHeight: 1.2 }}
                      >
                        {airline.name}
                      </Typography>
                      <Typography
                        variant="caption"
                        sx={{ color: "text.secondary" }}
                      >
                        {airline.alternateId} • Flight {leg.id}
                      </Typography>
                    </Box>
                  </Box>

                  {/* Цена и кнопка */}
                  <Box
                    sx={{
                      textAlign: { xs: "left", md: "right" },
                      minWidth: { xs: "100%", md: 200 },
                    }}
                  >
                    <Typography
                      variant="h3"
                      sx={{
                        fontWeight: 800,
                        background:
                          "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        mb: 1,
                      }}
                    >
                      ${flight.price.raw.toLocaleString()}
                    </Typography>
                    <Button
                      variant="contained"
                      size="large"
                      fullWidth
                      sx={{
                        background:
                          "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                        color: "white",
                        fontWeight: 700,
                        py: 1.5,
                        borderRadius: 3,
                        textTransform: "none",
                        fontSize: "1rem",
                        boxShadow: "0 8px 24px rgba(103, 126, 234, 0.4)",
                        "&:hover": {
                          background:
                            "linear-gradient(135deg, #5a6fd8 0%, #6a4190 100%)",
                          boxShadow: "0 12px 32px rgba(103, 126, 234, 0.5)",
                          transform: "translateY(-2px)",
                        },
                        transition: "all 0.3s ease",
                      }}
                    >
                      Select Flight
                    </Button>
                  </Box>
                </Box>

                <Divider sx={{ mb: 3 }} />

                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    flexWrap: { xs: "wrap", md: "nowrap" },
                    gap: 3,
                  }}
                >
                  <Box sx={{ flex: 1, minWidth: 150 }}>
                    <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                      <FlightTakeoff
                        sx={{ color: "primary.main", mr: 1, fontSize: 20 }}
                      />
                      <Typography
                        variant="caption"
                        sx={{ color: "text.secondary", fontWeight: 600 }}
                      >
                        DEPARTURE
                      </Typography>
                    </Box>
                    <Typography variant="h4" sx={{ fontWeight: 800, mb: 0.5 }}>
                      {new Date(leg.departure).toLocaleTimeString("en-US", {
                        hour: "2-digit",
                        minute: "2-digit",
                        hour12: false,
                      })}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ color: "text.secondary", fontWeight: 600 }}
                    >
                      {departure.city}, {departure.displayCode}
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{ color: "text.secondary" }}
                    >
                      {departure.name}
                    </Typography>
                  </Box>

                  <Box
                    sx={{
                      flex: 1,
                      textAlign: "center",
                      px: 2,
                      minWidth: 200,
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        mb: 2,
                        position: "relative",
                      }}
                    >
                      <Box
                        sx={{
                          flex: 1,
                          height: 2,
                          background:
                            "linear-gradient(90deg, #667eea 0%, #764ba2 100%)",
                          position: "relative",
                        }}
                      >
                        {leg.stopCount > 0 && (
                          <>
                            {[...Array(leg.stopCount)].map((_, i) => (
                              <Box
                                key={i}
                                sx={{
                                  position: "absolute",
                                  left: `${((i + 1) / (leg.stopCount + 1)) * 100}%`,
                                  top: "50%",
                                  transform: "translate(-50%, -50%)",
                                  width: 8,
                                  height: 8,
                                  bgcolor: "#764ba2",
                                  borderRadius: "50%",
                                  border: "2px solid white",
                                }}
                              />
                            ))}
                          </>
                        )}
                      </Box>
                      <Box
                        sx={{
                          position: "absolute",
                          left: "50%",
                          transform: "translateX(-50%)",
                          top: -40,
                        }}
                      >
                        <Typography
                          variant="h6"
                          sx={{
                            fontWeight: 700,
                            color: "primary.main",
                            mb: 0.5,
                          }}
                        >
                          {Math.floor(leg.durationInMinutes / 60)}h{" "}
                          {leg.durationInMinutes % 60}m
                        </Typography>
                      </Box>
                    </Box>
                    <Chip
                      label={
                        leg.stopCount === 0
                          ? "Non-stop"
                          : `${leg.stopCount} stop${leg.stopCount > 1 ? "s" : ""}`
                      }
                      size="small"
                      sx={{
                        bgcolor:
                          leg.stopCount === 0
                            ? "rgba(76, 175, 80, 0.1)"
                            : "rgba(255, 152, 0, 0.1)",
                        color: leg.stopCount === 0 ? "#4caf50" : "warning.main",
                        fontWeight: 700,
                        borderRadius: 2,
                      }}
                    />
                  </Box>

                  <Box sx={{ flex: 1, textAlign: "right", minWidth: 150 }}>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "flex-end",
                        mb: 1,
                      }}
                    >
                      <Typography
                        variant="caption"
                        sx={{ color: "text.secondary", fontWeight: 600 }}
                      >
                        ARRIVAL
                      </Typography>
                      <FlightLand
                        sx={{ color: "primary.main", ml: 1, fontSize: 20 }}
                      />
                    </Box>
                    <Typography variant="h4" sx={{ fontWeight: 800, mb: 0.5 }}>
                      {new Date(leg.arrival).toLocaleTimeString("en-US", {
                        hour: "2-digit",
                        minute: "2-digit",
                        hour12: false,
                      })}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ color: "text.secondary", fontWeight: 600 }}
                    >
                      {arrival.city}, {arrival.displayCode}
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{ color: "text.secondary" }}
                    >
                      {arrival.name}
                    </Typography>
                  </Box>
                </Box>

                {flight.hasFlexibleOptions && (
                  <Box
                    sx={{
                      mt: 3,
                      p: 2,
                      bgcolor: "rgba(255, 152, 0, 0.05)",
                      borderRadius: 2,
                      border: "1px solid rgba(255, 152, 0, 0.2)",
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                    }}
                  >
                    <Warning sx={{ color: "warning.main", fontSize: 20 }} />
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                      Flexible booking options available
                    </Typography>
                  </Box>
                )}
              </Box>
            </Paper>
          );
        })}
      </Box>
    </Box>
  );
}
