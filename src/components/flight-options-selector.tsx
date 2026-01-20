import { useState } from "react";
import {
  Box,
  Chip,
  Menu,
  MenuItem,
  IconButton,
  Typography,
  Button,
  Divider,
} from "@mui/material";
import { ExpandMore, Add, Remove } from "@mui/icons-material";

interface IForm {
  from: any;
  to: any;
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

interface FlightOptionsSelectorProps {
  form: IForm;
  setForm: (form: IForm) => void;
}

export default function FlightOptionsSelector({
  form,
  setForm,
}: FlightOptionsSelectorProps) {
  const [tripTypeAnchor, setTripTypeAnchor] = useState<null | HTMLElement>(
    null
  );
  const [classAnchor, setClassAnchor] = useState<null | HTMLElement>(null);
  const [passengersAnchor, setPassengersAnchor] = useState<null | HTMLElement>(
    null
  );

  const updatePassengers = (type: string, increment: boolean) => {
    setForm({
      ...form,
      passengers: {
        ...form.passengers,
        [type]: Math.max(
          0,
          form.passengers[type as keyof typeof form.passengers] +
            (increment ? 1 : -1)
        ),
      },
    });
  };

  const totalPassengers = Object.values(form.passengers).reduce(
    (sum, count) => sum + count,
    0
  );

  return (
    <>
      <Box sx={{ mb: 3, display: "flex", gap: 2, flexWrap: "wrap" }}>
        <Chip
          label={
            form.tripType === "round-trip"
              ? "Round trip"
              : form.tripType === "one-way"
              ? "One way"
              : "Multi city"
          }
          onClick={(e) => setTripTypeAnchor(e.currentTarget)}
          deleteIcon={<ExpandMore />}
          onDelete={(e) => setTripTypeAnchor(e.currentTarget)}
          color="primary"
          sx={{ fontWeight: 600, cursor: "pointer" }}
        />

        <Chip
          label={
            form.class === "economy"
              ? "Economy"
              : form.class === "premium-economy"
              ? "Premium-economy"
              : form.class === "business"
              ? "Business"
              : "First-class"
          }
          onClick={(e) => setClassAnchor(e.currentTarget)}
          deleteIcon={<ExpandMore />}
          onDelete={(e) => setClassAnchor(e.currentTarget)}
          variant="outlined"
          sx={{ cursor: "pointer" }}
        />

        <Chip
          label={`${totalPassengers} passenger${
            totalPassengers > 1 ? "а" : ""
          }`}
          onClick={(e) => setPassengersAnchor(e.currentTarget)}
          deleteIcon={<ExpandMore />}
          onDelete={(e) => setPassengersAnchor(e.currentTarget)}
          variant="outlined"
          sx={{ cursor: "pointer" }}
        />
      </Box>

      <Menu
        anchorEl={tripTypeAnchor}
        open={Boolean(tripTypeAnchor)}
        onClose={() => setTripTypeAnchor(null)}
      >
        <MenuItem
          onClick={() => {
            setForm({ ...form, tripType: "round-trip" });
            setTripTypeAnchor(null);
          }}
        >
          Round trip
        </MenuItem>
        <MenuItem
          onClick={() => {
            setForm({ ...form, tripType: "one-way" });
            setTripTypeAnchor(null);
          }}
        >
          One way
        </MenuItem>
        <MenuItem
          onClick={() => {
            setForm({ ...form, tripType: "multi-city" });
            setTripTypeAnchor(null);
          }}
        >
          Multi city
        </MenuItem>
      </Menu>

      <Menu
        anchorEl={classAnchor}
        open={Boolean(classAnchor)}
        onClose={() => setClassAnchor(null)}
      >
        <MenuItem
          onClick={() => {
            setForm({ ...form, class: "economy" });
            setClassAnchor(null);
          }}
        >
          Economy
        </MenuItem>
        <MenuItem
          onClick={() => {
            setForm({ ...form, class: "premium-economy" });
            setClassAnchor(null);
          }}
        >
          Premium-economy
        </MenuItem>
        <MenuItem
          onClick={() => {
            setForm({ ...form, class: "business" });
            setClassAnchor(null);
          }}
        >
          Business
        </MenuItem>
        <MenuItem
          onClick={() => {
            setForm({ ...form, class: "first" });
            setClassAnchor(null);
          }}
        >
          First class
        </MenuItem>
      </Menu>

      <Menu
        anchorEl={passengersAnchor}
        open={Boolean(passengersAnchor)}
        onClose={() => setPassengersAnchor(null)}
        PaperProps={{ sx: { minWidth: 300, p: 2 } }}
      >
        <Box sx={{ p: 2 }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 2,
            }}
          >
            <Box>
              <Typography variant="body1" fontWeight={600}>
                Adults
              </Typography>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <IconButton
                size="small"
                onClick={() => updatePassengers("adults", false)}
                disabled={form.passengers.adults <= 1}
              >
                <Remove />
              </IconButton>
              <Typography sx={{ minWidth: 20, textAlign: "center" }}>
                {form.passengers.adults}
              </Typography>
              <IconButton
                size="small"
                onClick={() => updatePassengers("adults", true)}
              >
                <Add />
              </IconButton>
            </Box>
          </Box>

          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 2,
            }}
          >
            <Box>
              <Typography variant="body1" fontWeight={600}>
                Child
              </Typography>
              <Typography variant="caption" color="text.secondary">
                2–11 years
              </Typography>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <IconButton
                size="small"
                onClick={() => updatePassengers("children", false)}
                disabled={form.passengers.children <= 0}
              >
                <Remove />
              </IconButton>
              <Typography sx={{ minWidth: 20, textAlign: "center" }}>
                {form.passengers.children}
              </Typography>
              <IconButton
                size="small"
                onClick={() => updatePassengers("children", true)}
              >
                <Add />
              </IconButton>
            </Box>
          </Box>

          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 2,
            }}
          >
            <Box>
              <Typography variant="body1" fontWeight={600}>
                Babies
              </Typography>
              <Typography variant="caption" color="text.secondary">
                with a place
              </Typography>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <IconButton
                size="small"
                onClick={() => updatePassengers("infants", false)}
                disabled={form.passengers.infants <= 0}
              >
                <Remove />
              </IconButton>
              <Typography sx={{ minWidth: 20, textAlign: "center" }}>
                {form.passengers.infants}
              </Typography>
              <IconButton
                size="small"
                onClick={() => updatePassengers("infants", true)}
              >
                <Add />
              </IconButton>
            </Box>
          </Box>

          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 3,
            }}
          >
            <Box>
              <Typography variant="body1" fontWeight={600}>
                Babies
              </Typography>
              <Typography variant="caption" color="text.secondary">
                without a place
              </Typography>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <IconButton
                size="small"
                onClick={() => updatePassengers("infantsWithoutSeat", false)}
                disabled={form.passengers.infantsWithoutSeat <= 0}
              >
                <Remove />
              </IconButton>
              <Typography sx={{ minWidth: 20, textAlign: "center" }}>
                {form.passengers.infantsWithoutSeat}
              </Typography>
              <IconButton
                size="small"
                onClick={() => updatePassengers("infantsWithoutSeat", true)}
              >
                <Add />
              </IconButton>
            </Box>
          </Box>

          <Divider sx={{ mb: 2 }} />

          <Box sx={{ display: "flex", gap: 2 }}>
            <Button
              variant="outlined"
              onClick={() => setPassengersAnchor(null)}
              sx={{ flex: 1 }}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              onClick={() => setPassengersAnchor(null)}
              sx={{ flex: 1 }}
            >
              Ok
            </Button>
          </Box>
        </Box>
      </Menu>
    </>
  );
}
