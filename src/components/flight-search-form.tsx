const RAPIDAPI_KEY = import.meta.env.VITE_RAPIDAPI_KEY || "fallback-key";
import { useEffect, useState } from "react";
import { Paper, Container } from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
import FlightOptionsSelector from "./flight-options-selector";
import FlightSearchInputs from "./flight-search-inputs";
import FlightSearchHeader from "./flight-search-header";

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
  date: dayjs.Dayjs | null;
  returnDate: dayjs.Dayjs | null;
  tripType: "round-trip" | "one-way" | "multi-city";
  class: "economy" | "premium-economy" | "business" | "first";
  passengers: {
    adults: number;
    children: number;
    infants: number;
    infantsWithoutSeat: number;
  };
}

interface FlightSearchFormProps {
  onSearch: (searchData: any) => void;
  loading?: boolean;
}

// Популярные аэропорты для fallback
const DEFAULT_AIRPORTS: AirportOption[] = [
  {
    skyId: "TAS",
    entityId: "95673503",
    presentation: {
      title: "Tashkent",
      suggestionTitle: "Tashkent (TAS)",
      subtitle: "Uzbekistan",
    },
    navigation: {
      entityId: "95673503",
      entityType: "AIRPORT",
      localizedName: "Tashkent",
      relevantFlightParams: {
        skyId: "TAS",
        entityId: "95673503",
        flightPlaceType: "AIRPORT",
        localizedName: "Tashkent",
      },
    },
  },
  {
    skyId: "DXB",
    entityId: "95565041",
    presentation: {
      title: "Dubai",
      suggestionTitle: "Dubai (DXB)",
      subtitle: "United Arab Emirates",
    },
    navigation: {
      entityId: "95565041",
      entityType: "AIRPORT",
      localizedName: "Dubai",
      relevantFlightParams: {
        skyId: "DXB",
        entityId: "95565041",
        flightPlaceType: "AIRPORT",
        localizedName: "Dubai",
      },
    },
  },
  {
    skyId: "IST",
    entityId: "95565050",
    presentation: {
      title: "Istanbul",
      suggestionTitle: "Istanbul (IST)",
      subtitle: "Turkey",
    },
    navigation: {
      entityId: "95565050",
      entityType: "AIRPORT",
      localizedName: "Istanbul",
      relevantFlightParams: {
        skyId: "IST",
        entityId: "95565050",
        flightPlaceType: "AIRPORT",
        localizedName: "Istanbul",
      },
    },
  },
  {
    skyId: "MOW",
    entityId: "95565054",
    presentation: {
      title: "Moscow",
      suggestionTitle: "Moscow (SVO)",
      subtitle: "Russia",
    },
    navigation: {
      entityId: "95565054",
      entityType: "AIRPORT",
      localizedName: "Moscow",
      relevantFlightParams: {
        skyId: "SVO",
        entityId: "95565054",
        flightPlaceType: "AIRPORT",
        localizedName: "Moscow",
      },
    },
  },
  {
    skyId: "LHR",
    entityId: "95565036",
    presentation: {
      title: "London",
      suggestionTitle: "London (LHR)",
      subtitle: "United Kingdom",
    },
    navigation: {
      entityId: "95565036",
      entityType: "AIRPORT",
      localizedName: "London",
      relevantFlightParams: {
        skyId: "LHR",
        entityId: "95565036",
        flightPlaceType: "AIRPORT",
        localizedName: "London",
      },
    },
  },
];

export default function FlightSearchForm({
  onSearch,
  loading = false,
}: FlightSearchFormProps) {
  const [form, setForm] = useState<IForm>({
    from: null,
    to: null,
    date: dayjs(),
    returnDate: null,
    tripType: "round-trip",
    class: "economy",
    passengers: {
      adults: 1,
      children: 0,
      infants: 0,
      infantsWithoutSeat: 0,
    },
  });

  const [countries, setCountries] = useState<AirportOption[]>(DEFAULT_AIRPORTS);

  useEffect(() => {
    async function fetchAirports() {
      try {
        const res = await fetch(
          "https://sky-scrapper.p.rapidapi.com/api/v1/flights/searchAirport?query=&locale=en-US",
          {
            method: "GET",
            headers: {
              "X-RapidAPI-Key": RAPIDAPI_KEY,
              "X-RapidAPI-Host": "sky-scrapper.p.rapidapi.com",
            },
          },
        );

        if (!res.ok) {
          console.log("Airport API failed, using default airports");
          return;
        }

        const json = await res.json();

        if (json.status && json.data && Array.isArray(json.data)) {
          setCountries(json.data);
        }
      } catch (error) {
        console.log("Airport API error, using default airports:", error);
      }
    }

    fetchAirports();
  }, []);

  const handleSearch = () => {
    const searchData = {
      from: form.from,
      to: form.to,
      date: form.date?.format("YYYY-MM-DD"),
      returnDate: form.returnDate?.format("YYYY-MM-DD"),
      tripType: form.tripType,
      class: form.class,
      passengers: form.passengers,
    };

    console.log("Searching with:", searchData);
    onSearch(searchData);
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
        <FlightSearchHeader />

        <Paper
          elevation={24}
          sx={{
            p: 4,
            borderRadius: 4,
            background: "rgba(255, 255, 255, 0.95)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255, 255, 255, 0.2)",
            maxWidth: 800,
            mx: "auto",
            mb: 8,
          }}
        >
          <FlightOptionsSelector form={form} setForm={setForm} />

          <FlightSearchInputs
            form={form}
            setForm={setForm}
            countries={countries}
            loading={loading}
            onSearch={handleSearch}
          />
        </Paper>
      </Container>
    </LocalizationProvider>
  );
}
