export interface FlightResponse {
  flightsSessionId: string;
  destinationImageUrl: string;
  context: {
    status: string;
    sessionId: string;
    totalResults: number;
  };
  itineraries: Itinerary[];
}

export interface Itinerary {
  id: string;
  isSelfTransfer: boolean;
  isProtectedSelfTransfer: boolean;
  price: Price;
  legs: Leg[];
  farePolicy: FarePolicy;
  fareAttributes: Record<string, unknown>;
  isMashUp: boolean;
  hasFlexibleOptions: boolean;
  score: number;
}

export interface Price {
  raw: number;
  formatted: string;
  pricingOptionId: string;
}

export interface Leg {
  id: string;
  durationInMinutes: number;
  stopCount: number;
  isSmallestStops: boolean;
  departure: string; // ISO date
  arrival: string; // ISO date
  timeDeltaInDays: number;
  origin: FlightPlace;
  destination: FlightPlace;
  carriers: Carriers;
  segments: Segment[];
}

export interface FlightPlace {
  id: string;
  entityId: string;
  name: string;
  displayCode: string;
  city: string;
  country: string;
  isHighlighted: boolean;
}

export interface Carriers {
  operationType: string;
  marketing: Carrier[];
}

export interface Carrier {
  id: number;
  name: string;
  alternateId: string;
  allianceId?: string;
  allianceName?: string;
  logoUrl?: string;
}

export interface Segment {
  id: string;
  departure: string;
  arrival: string;
  durationInMinutes: number;
  origin: SegmentPlace;
  destination: SegmentPlace;
  flightNumber: string;
  marketingCarrier: Carrier;
  operatingCarrier: Carrier;
  transportMode: string;
}

export interface SegmentPlace {
  flightPlaceId: string;
  displayCode: string;
  name: string;
  city: string;
  country: string;
}

export interface FarePolicy {
  isChangeAllowed: boolean;
  isPartiallyChangeable: boolean;
  isCancellationAllowed: boolean;
  isPartiallyRefundable: boolean;
}
export interface RelevantFlightParams {
  skyId: string;
  entityId: string;
  flightPlaceType: string;
  localizedName: string;
}

export interface Navigation {
  entityId: string;
  entityType: string;
  localizedName: string;
  relevantFlightParams: RelevantFlightParams;
  relevantHotelParams: {
    entityId: string;
    entityType: string;
    localizedName: string;
  };
}

export interface Presentation {
  title: string;
  suggestionTitle: string;
  subtitle: string;
}

export interface AirportData {
  presentation: Presentation;
  navigation: Navigation;
}
