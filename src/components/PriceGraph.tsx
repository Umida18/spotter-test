import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface Flight {
  id: string;
  price: {
    raw: number;
    formatted: string;
  };
  legs: Array<{
    id: string;
    departure: string;
    arrival: string;
    durationInMinutes: number;
    stopCount: number;
    origin: {
      displayCode: string;
      city: string;
    };
    destination: {
      displayCode: string;
      city: string;
    };
    carriers: {
      marketing: Array<{
        id: number;
        name: string;
        alternateId: string;
      }>;
    };
  }>;
}

function PriceGraph({ flights }: { flights: Flight[] }) {
  const priceGraphData = React.useMemo(() => {
    if (flights.length === 0) return [];

    const grouped: {
      [key: string]: {
        time: string;
        prices: number[];
        avgPrice: number;
        minPrice: number;
      };
    } = {};

    flights.forEach((flight) => {
      const departure = flight.legs[0]?.departure;
      if (!departure) return;

      const hour = new Date(departure).getHours();
      const key = `${hour.toString().padStart(2, "0")}:00`;

      if (!grouped[key]) {
        grouped[key] = {
          time: key,
          prices: [],
          avgPrice: 0,
          minPrice: Infinity,
        };
      }

      grouped[key].prices.push(flight.price.raw);
      grouped[key].minPrice = Math.min(grouped[key].minPrice, flight.price.raw);
    });

    return Object.values(grouped)
      .map((g) => ({
        time: g.time,
        avgPrice: Math.round(
          g.prices.reduce((a, b) => a + b, 0) / g.prices.length,
        ),
        minPrice: g.minPrice,
        count: g.prices.length,
      }))
      .sort((a, b) => {
        const hourA = parseInt(a.time.split(":")[0]);
        const hourB = parseInt(b.time.split(":")[0]);
        return hourA - hourB;
      });
  }, [flights]);

  if (priceGraphData.length === 0) return null;

  return (
    <div className="bg-white/95 backdrop-blur-lg rounded-2xl shadow-xl p-6 mb-6">
      <h3 className="text-xl font-bold text-gray-800 mb-4">
        Price Trends by Departure Time
      </h3>
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={priceGraphData}>
          <defs>
            <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="time" stroke="#6b7280" fontSize={12} />
          <YAxis stroke="#6b7280" fontSize={12} />
          <Tooltip
            contentStyle={{
              backgroundColor: "rgba(255, 255, 255, 0.95)",
              border: "none",
              borderRadius: "12px",
              boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
            }}
            formatter={(value?: number) => [`$${value ?? 0}`, "Avg Price"]}
          />
          <Area
            type="monotone"
            dataKey="avgPrice"
            stroke="#6366f1"
            strokeWidth={2}
            fill="url(#colorPrice)"
          />
        </AreaChart>
      </ResponsiveContainer>
      <p className="text-sm text-gray-600 mt-2 text-center">
        Showing average prices for {flights.length} flights
      </p>
    </div>
  );
}

export default PriceGraph;
