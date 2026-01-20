import { Box, Typography } from "@mui/material";

export default function FlightSearchHeader() {
  return (
    <Box sx={{ pt: 8, pb: 4, textAlign: "center" }}>
      <Typography
        variant="h2"
        component="h1"
        sx={{
          color: "white",
          fontWeight: 700,
          mb: 2,
          fontSize: { xs: "2.5rem", md: "3.5rem" },
        }}
      >
        Find Your Perfect Flight
      </Typography>
    </Box>
  );
}
