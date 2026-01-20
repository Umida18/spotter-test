const RAPIDAPI_KEY = import.meta.env.VITE_RAPIDAPI_KEY || "fallback-key";
const RAPIDAPI_HOST = "sky-scrapper.p.rapidapi.com";

// Список авиакомпаний
const AIRLINES = [
  { id: 1, name: "Uzbekistan Airways", alternateId: "HY" },
  { id: 2, name: "Turkish Airlines", alternateId: "TK" },
  { id: 3, name: "Emirates", alternateId: "EK" },
  { id: 4, name: "Qatar Airways", alternateId: "QR" },
  { id: 5, name: "Air Astana", alternateId: "KC" },
  { id: 6, name: "Aeroflot", alternateId: "SU" },
  { id: 7, name: "Lufthansa", alternateId: "LH" },
  { id: 8, name: "flydubai", alternateId: "FZ" },
];

// Генератор динамических fallback рейсов
function generateFallbackFlights(params: any) {
  const flights = [];
  const { from, to, date } = params;

  // Если нет данных, используем дефолтные
  const origin = from?.navigation?.relevantFlightParams || {
    skyId: "TAS",
    entityId: "TAS",
    localizedName: "Tashkent",
  };

  const destination = to?.navigation?.relevantFlightParams || {
    skyId: "DXB",
    entityId: "DXB",
    localizedName: "Dubai",
  };

  const flightDate = date || new Date().toISOString().split("T")[0];

  // Создаём информацию об аэропортах
  const originAirport = {
    id: origin.skyId,
    entityId: origin.entityId,
    name: `${origin.localizedName} International Airport`,
    displayCode: origin.skyId,
    city: origin.localizedName,
    country: "Uzbekistan",
    isHighlighted: false,
  };

  const destinationAirport = {
    id: destination.skyId,
    entityId: destination.entityId,
    name: `${destination.localizedName} International Airport`,
    displayCode: destination.skyId,
    city: destination.localizedName,
    country: "UAE",
    isHighlighted: false,
  };

  // Генерируем 25-30 рейсов
  for (let i = 0; i < 28; i++) {
    const airline = AIRLINES[Math.floor(Math.random() * AIRLINES.length)];
    const stops = Math.floor(Math.random() * 3); // 0, 1, or 2 stops

    // Базовая цена с вариацией
    const basePrice = 200 + Math.random() * 600;
    const stopPenalty = stops * 50; // Дешевле с остановками
    const price = Math.round(
      basePrice - stopPenalty + (Math.random() * 100 - 50),
    );

    // Время вылета (с 6 утра до 11 вечера)
    const departureHour = 6 + Math.floor(Math.random() * 17);
    const departureMinute = Math.floor(Math.random() * 60);

    // Длительность полёта (базовая 3-6 часов + время на остановки)
    const baseDuration = 180 + Math.floor(Math.random() * 180); // 3-6 hours
    const stopDuration = stops * 120; // +2 hours per stop
    const totalDuration = baseDuration + stopDuration;

    const departureDate = new Date(flightDate);
    departureDate.setHours(departureHour, departureMinute, 0);

    const arrivalDate = new Date(departureDate);
    arrivalDate.setMinutes(arrivalDate.getMinutes() + totalDuration);

    // Создаём сегменты для остановок
    const segments = [];
    const stopCities = ["IST", "DOH", "AUH", "BAH", "KWI"]; // Промежуточные города

    if (stops === 0) {
      // Прямой рейс
      segments.push({
        id: `S${i}-1`,
        departure: departureDate.toISOString(),
        arrival: arrivalDate.toISOString(),
        origin: origin.skyId,
        destination: destination.skyId,
        carrier: airline.name,
        flightNumber: `${airline.alternateId}${100 + i}`,
      });
    } else {
      // Рейс с остановками
      let currentDeparture = new Date(departureDate);
      const segmentDuration = totalDuration / (stops + 1);

      for (let s = 0; s <= stops; s++) {
        const currentArrival = new Date(currentDeparture);
        currentArrival.setMinutes(
          currentArrival.getMinutes() + segmentDuration,
        );

        segments.push({
          id: `S${i}-${s + 1}`,
          departure: currentDeparture.toISOString(),
          arrival: currentArrival.toISOString(),
          origin: s === 0 ? origin.skyId : stopCities[s - 1],
          destination: s === stops ? destination.skyId : stopCities[s],
          carrier: airline.name,
          flightNumber: `${airline.alternateId}${100 + i + s}`,
        });

        // Следующий вылет (с ожиданием в аэропорту)
        currentDeparture = new Date(currentArrival);
        if (s < stops) {
          currentDeparture.setMinutes(currentDeparture.getMinutes() + 60); // 1 час ожидания
        }
      }
    }

    flights.push({
      id: `F${i + 1}`,
      isSelfTransfer: false,
      isProtectedSelfTransfer: false,
      price: {
        raw: price,
        formatted: `$${price}`,
        pricingOptionId: `P${i + 1}`,
      },
      legs: [
        {
          id: `L${i + 1}`,
          durationInMinutes: totalDuration,
          stopCount: stops,
          isSmallestStops: stops === 0,
          departure: departureDate.toISOString(),
          arrival: arrivalDate.toISOString(),
          timeDeltaInDays:
            arrivalDate.getDate() !== departureDate.getDate() ? 1 : 0,
          origin: originAirport,
          destination: destinationAirport,
          carriers: {
            operationType: stops === 0 ? "direct" : "connecting",
            marketing: [airline],
          },
          segments: segments,
        },
      ],
      farePolicy: {},
      fareAttributes: {},
      isMashUp: false,
      hasFlexibleOptions: Math.random() > 0.7, // 30% шанс
      score: 100 - stops * 10 - Math.floor(Math.random() * 20),
    });
  }

  // Сортируем по цене
  return flights.sort((a, b) => a.price.raw - b.price.raw);
}

export async function searchFlights(params: any) {
  console.log("Search params:", params);

  try {
    // Проверяем, есть ли необходимые данные для API запроса
    if (
      !params.from?.navigation?.relevantFlightParams ||
      !params.to?.navigation?.relevantFlightParams
    ) {
      console.log("Missing flight params, using fallback data");
      return generateFallbackFlights(params);
    }

    const query = new URLSearchParams({
      originSkyId: params.from.navigation.relevantFlightParams.skyId,
      destinationSkyId: params.to.navigation.relevantFlightParams.skyId,
      originEntityId: params.from.navigation.relevantFlightParams.entityId,
      destinationEntityId: params.to.navigation.relevantFlightParams.entityId,
      date: params.date,
      returnDate: params.returnDate || "",
      cabinClass: params.class,
      adults: params.passengers.adults.toString(),
      children: params.passengers.children.toString(),
      infants: params.passengers.infants.toString(),
      sortBy: "best",
      currency: "USD",
      market: "en-US",
      countryCode: "US",
    });

    const url = `https://${RAPIDAPI_HOST}/api/v2/flights/searchFlights?${query.toString()}`;

    console.log("Fetching from API:", url);

    const response = await fetch(url, {
      method: "GET",
      headers: {
        "X-RapidAPI-Key": RAPIDAPI_KEY,
        "X-RapidAPI-Host": RAPIDAPI_HOST,
      },
    });

    if (!response.ok) {
      console.log("API request failed, using fallback");
      return generateFallbackFlights(params);
    }

    const data = await response.json();

    if (!data || !data.data || !Array.isArray(data.data.itineraries)) {
      console.log("Invalid API response, using fallback");
      return generateFallbackFlights(params);
    }

    console.log("API returned", data.data.itineraries.length, "flights");
    return data.data.itineraries;
  } catch (error) {
    console.error("API error, using fallback:", error);
    return generateFallbackFlights(params);
  }
}
