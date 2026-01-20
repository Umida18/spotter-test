import type React from "react";

import {
  Box,
  TextField,
  Grid,
  Paper,
  Button,
  InputAdornment,
  Autocomplete,
  CircularProgress,
} from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { FlightLand, CalendarMonth, Search } from "@mui/icons-material";

interface AirportOption {
  skyId: string;
  entityId: string;
  presentation: {
    title: string;
    suggestionTitle: string;
    subtitle: string;
  };
  navigation: {
    entityId: string;
    entityType: string;
    localizedName: string;
    relevantFlightParams: {
      skyId: string;
      entityId: string;
      flightPlaceType: string;
      localizedName: string;
    };
  };
}

interface IForm {
  from: AirportOption | null;
  to: AirportOption | null;
  date: any;
  returnDate: any;
  tripType: "round-trip" | "one-way" | "multi-city";
  class: "economy" | "premium-economy" | "business" | "first";
  passengers: {
    adults: number;
    children: number;
    infants: number;
    infantsWithoutSeat: number;
  };
}

interface FlightSearchInputsProps {
  form: IForm;
  setForm: (form: IForm) => void;
  countries: AirportOption[];
  loading: boolean;
  onSearch: () => void;
}

const Item = ({ children }: { children: React.ReactNode }) => (
  <Paper
    elevation={0}
    sx={{
      p: 0,
      backgroundColor: "transparent",
    }}
  >
    {children}
  </Paper>
);

export default function FlightSearchInputs({
  form,
  setForm,
  countries,
  loading,
  onSearch,
}: FlightSearchInputsProps) {
  return (
    <Box component="form">
      <Grid container spacing={1}>
        <Grid size={{ xs: 12, md: 3 }}>
          <Item>
            <Autocomplete
              fullWidth
              options={countries}
              getOptionLabel={(option) => option.presentation.title}
              value={form.from}
              onChange={(_, newValue) => setForm({ ...form, from: newValue })}
              loading={loading}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="from"
                  placeholder="Departure city or airport"
                  InputProps={{
                    ...params.InputProps,
                    startAdornment: (
                      <InputAdornment position="start">
                        <FlightLand color="primary" />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <>
                        {loading ? <CircularProgress size={20} /> : null}
                        {params.InputProps.endAdornment}
                      </>
                    ),
                  }}
                />
              )}
            />
          </Item>
        </Grid>

        <Grid size={{ xs: 12, md: 3 }}>
          <Item>
            <Autocomplete
              fullWidth
              options={countries}
              getOptionLabel={(option: any) =>
                option ? option.presentation.title : ""
              }
              value={form.to}
              onChange={(_, newValue) => setForm({ ...form, to: newValue })}
              loading={loading}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="To"
                  placeholder="Destination country"
                  InputProps={{
                    ...params.InputProps,
                    startAdornment: (
                      <InputAdornment position="start">
                        <FlightLand color="primary" />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <>
                        {loading ? <CircularProgress size={20} /> : null}
                        {params.InputProps.endAdornment}
                      </>
                    ),
                  }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 2,
                      backgroundColor: "rgba(103, 126, 234, 0.04)",
                      "&:hover": {
                        backgroundColor: "rgba(103, 126, 234, 0.08)",
                      },
                      "&.Mui-focused": {
                        backgroundColor: "rgba(103, 126, 234, 0.08)",
                      },
                    },
                  }}
                />
              )}
            />
          </Item>
        </Grid>

        <Grid size={{ xs: 12, md: form.tripType === "round-trip" ? 3 : 6 }}>
          <Item>
            <DatePicker
              label="Departure Date"
              value={form.date}
              onChange={(newValue) => setForm({ ...form, date: newValue })}
              slots={{
                openPickerIcon: CalendarMonth,
              }}
              sx={{
                width: "100%",
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2,
                  backgroundColor: "rgba(103, 126, 234, 0.04)",
                  "&:hover": {
                    backgroundColor: "rgba(103, 126, 234, 0.08)",
                  },
                  "&.Mui-focused": {
                    backgroundColor: "rgba(103, 126, 234, 0.08)",
                  },
                },
              }}
            />
          </Item>
        </Grid>

        {form.tripType === "round-trip" && (
          <Grid size={{ xs: 12, md: 3 }}>
            <Item>
              <DatePicker
                label="Return Date"
                value={form.returnDate}
                onChange={(newValue) =>
                  setForm({ ...form, returnDate: newValue })
                }
                slots={{
                  openPickerIcon: CalendarMonth,
                }}
                sx={{
                  width: "100%",
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 2,
                    backgroundColor: "rgba(103, 126, 234, 0.04)",
                    "&:hover": {
                      backgroundColor: "rgba(103, 126, 234, 0.08)",
                    },
                    "&.Mui-focused": {
                      backgroundColor: "rgba(103, 126, 234, 0.08)",
                    },
                  },
                }}
              />
            </Item>
          </Grid>
        )}

        <Grid
          size={{ xs: 12, md: 12 }}
          sx={{ display: "flex", alignItems: "end" }}
        >
          <Button
            variant="contained"
            size="large"
            fullWidth
            startIcon={<Search />}
            onClick={onSearch}
            disabled={loading || !form.from || !form.to}
            sx={{
              height: 56,
              borderRadius: 2,
              background: "linear-gradient(45deg, #667eea 30%, #764ba2 90%)",
              fontSize: "1.1rem",
              fontWeight: 600,
              textTransform: "none",
              boxShadow: "0 8px 32px rgba(103, 126, 234, 0.3)",
              "&:hover": {
                background: "linear-gradient(45deg, #5a6fd8 30%, #6a4190 90%)",
                boxShadow: "0 12px 40px rgba(103, 126, 234, 0.4)",
                transform: "translateY(-2px)",
              },
              "&:disabled": {
                background: "rgba(103, 126, 234, 0.3)",
              },
              transition: "all 0.3s ease",
            }}
          >
            {loading ? "Searching..." : "Search Flights"}
          </Button>
        </Grid>
      </Grid>
    </Box>
  );
}
