export interface Country {
  name: {
    common: string;
    official: string;
  };
  cca2: string;
  cca3: string;
  capital?: string[];
  region: string;
  subregion?: string;
  population: number;
  area: number;
  languages?: { [key: string]: string };
  currencies?: {
    [key: string]: {
      name: string;
      symbol: string;
    };
  };
  flags: {
    png: string;
    svg: string;
    alt?: string;
  };
  coatOfArms?: {
    png?: string;
    svg?: string;
  };
  latlng: [number, number];
  borders?: string[];
  timezones: string[];
  continents: string[];
  altSpellings?: string[];
  maps: {
    googleMaps: string;
    openStreetMaps: string;
  };
}

export interface WeatherData {
  temperature: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  icon: string;
}

export interface NewsArticle {
  title: string;
  description: string;
  url: string;
  publishedAt: string;
  source: string;
}

export interface LocationData {
  country: string;
  city: string;
  region: string;
  lat: number;
  lon: number;
  ip: string;
}

export interface CurrencyRate {
  [key: string]: number;
}

export interface ComparisonData {
  countries: Country[];
  metrics: {
    [key: string]: any;
  };
}

export interface FavoriteCountry {
  code: string;
  name: string;
  flag: string;
  addedAt: string;
}

