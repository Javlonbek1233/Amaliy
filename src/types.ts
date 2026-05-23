export interface LocationCoordinates {
  lat: number;
  lng: number;
}

export interface WeatherInfo {
  temp: number;
  condition: string;
  windSpeed: string;
  humidity: string;
  visibility: string;
}

export interface Destination {
  id: string;
  name: string;
  region: string;
  country: string;
  coordinates: LocationCoordinates;
  altitude: string;
  category: "ruins" | "water" | "forest" | "cave" | "mountain";
  story: string;
  atmosphere: string;
  description: string;
  image: string;
  gallery: string[];
  difficulty: "Easy" | "Moderate" | "Demanding" | "Extreme";
  bestTime: string;
  tips: string[];
  weather: WeatherInfo;
}

export interface HiddenCafe {
  id: string;
  name: string;
  tagline: string;
  location: string;
  description: string;
  specialty: string;
  coordinates: LocationCoordinates;
  image: string;
  secretToEnter: string;
}

export interface AdventureRoute {
  id: string;
  name: string;
  tagline: string;
  distance: string;
  duration: string;
  difficulty: string;
  startPoint: string;
  endPoint: string;
  waypoints: {
    name: string;
    coordinates: LocationCoordinates;
    story: string;
  }[];
  checklist: string[];
  story: string;
}

export interface LocalGuide {
  id: string;
  name: string;
  role: string;
  experience: string;
  languages: string[];
  bio: string;
  avatar: string;
  expertise: string[];
  rating: number;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "ai";
  text: string;
  timestamp: string;
  suggestedDestinations?: Partial<Destination>[];
}
