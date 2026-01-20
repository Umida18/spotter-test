function FlightFilters({
  filters,
  onFiltersChange,
  totalFlights,
  filteredCount,
}: {
  filters: {
    maxPrice: number;
    stops: { [key: number]: boolean };
    airlines: { [key: string]: boolean };
    departureTime: { [key: string]: boolean };
    maxDuration: number;
  };
  onFiltersChange: (filters: any) => void;
  totalFlights: number;
  filteredCount: number;
}) {
  const updateFilter = (
    category: keyof typeof filters,
    key: string | number | null,
    value: any,
  ) => {
    let newFilters: typeof filters;

    if (category === "maxPrice" || category === "maxDuration") {
      newFilters = { ...filters, [category]: value };
    } else if (key !== null) {
      newFilters = {
        ...filters,
        [category]: {
          ...filters[category],
          [key]: value,
        },
      };
    } else {
      newFilters = { ...filters };
    }

    onFiltersChange(newFilters);
  };

  const resetFilters = () => {
    onFiltersChange({
      maxPrice: 1000,
      stops: { 0: true, 1: true, 2: true },
      airlines: filters.airlines,
      departureTime: {
        morning: true,
        afternoon: true,
        evening: true,
        night: true,
      },
      maxDuration: 24,
    });
  };

  return (
    <div className="xl:p-4 w-full xl:flex justify-center align-center">
      <div className="bg-white/95 backdrop-blur-lg xl:w-275 rounded-2xl shadow-xl p-6 sticky top-4">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-800">Filters</h3>
          <button
            onClick={resetFilters}
            className="text-sm text-indigo-600 hover:text-indigo-700 font-medium"
          >
            Reset
          </button>
        </div>

        <div className="mb-4 p-3 bg-indigo-50 rounded-lg">
          <p className="text-sm text-gray-700">
            <span className="font-semibold text-indigo-600">
              {filteredCount}
            </span>{" "}
            of {totalFlights} flights
          </p>
        </div>

        {/* Price Filter */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Max Price: ${filters.maxPrice}
          </label>
          <input
            type="range"
            min="0"
            max="1000"
            step="50"
            value={filters.maxPrice}
            onChange={(e) =>
              updateFilter("maxPrice", null, parseInt(e.target.value))
            }
            className="w-full accent-indigo-600"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>$0</span>
            <span>$1000</span>
          </div>
        </div>

        {/* Stops Filter */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Stops
          </label>
          {[0, 1, 2].map((stop) => (
            <label
              key={stop}
              className="flex items-center gap-2 mb-2 cursor-pointer"
            >
              <input
                type="checkbox"
                checked={filters.stops[stop]}
                onChange={(e) => updateFilter("stops", stop, e.target.checked)}
                className="w-4 h-4 accent-indigo-600 rounded"
              />
              <span className="text-sm text-gray-700">
                {stop === 0 ? "Non-stop" : `${stop} stop${stop > 1 ? "s" : ""}`}
              </span>
            </label>
          ))}
        </div>

        {/* Duration Filter */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Max Duration: {filters.maxDuration}h
          </label>
          <input
            type="range"
            min="1"
            max="24"
            value={filters.maxDuration}
            onChange={(e) =>
              updateFilter("maxDuration", null, parseInt(e.target.value))
            }
            className="w-full accent-indigo-600"
          />
        </div>

        {/* Airlines Filter */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Airlines
          </label>
          <div className="max-h-48 overflow-y-auto">
            {Object.keys(filters.airlines).map((airline) => (
              <label
                key={airline}
                className="flex items-center gap-2 mb-2 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={filters.airlines[airline]}
                  onChange={(e) =>
                    updateFilter("airlines", airline, e.target.checked)
                  }
                  className="w-4 h-4 accent-indigo-600 rounded"
                />
                <span className="text-sm text-gray-700">{airline}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Departure Time
          </label>
          {[
            { key: "morning", label: "Morning (6am-12pm)" },
            { key: "afternoon", label: "Afternoon (12pm-5pm)" },
            { key: "evening", label: "Evening (5pm-9pm)" },
            { key: "night", label: "Night (9pm-6am)" },
          ].map((time) => (
            <label
              key={time.key}
              className="flex items-center gap-2 mb-2 cursor-pointer"
            >
              <input
                type="checkbox"
                checked={filters.departureTime[time.key]}
                onChange={(e) =>
                  updateFilter("departureTime", time.key, e.target.checked)
                }
                className="w-4 h-4 accent-indigo-600 rounded"
              />
              <span className="text-sm text-gray-700">{time.label}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
export default FlightFilters;
