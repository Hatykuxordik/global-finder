import {
  Country,
  WeatherData,
  LocationData,
  CurrencyRate,
  NewsArticle,
} from "@/types";

// REST Countries API
export const countriesApi = {
  async getAllCountries(): Promise<Country[]> {
    try {
      const response = await fetch(
        "https://restcountries.com/v3.1/all?fields=name,flags,region,subregion,population,area,capital,currencies,languages,latlng,borders,timezones,continents,cca3,altSpellings"
      );
      if (!response.ok) throw new Error("Failed to fetch countries");
      return await response.json();
    } catch (error) {
      console.error("Error fetching countries:", error);
      return [];
    }
  },

  async getCountryByName(name: string): Promise<Country | null> {
    try {
      const response = await fetch(
        `https://restcountries.com/v3.1/name/${encodeURIComponent(
          name
        )}?fullText=false`
      );
      if (!response.ok) throw new Error("Country not found");
      const countries = await response.json();
      return countries[0] || null;
    } catch (error) {
      console.error("Error fetching country:", error);
      return null;
    }
  },

  async getCountryByCode(code: string): Promise<Country | null> {
    try {
      const response = await fetch(
        `https://restcountries.com/v3.1/alpha/${code}`
      );
      if (!response.ok) throw new Error("Country not found");
      const countries = await response.json();
      return countries[0] || null;
    } catch (error) {
      console.error("Error fetching country by code:", error);
      return null;
    }
  },

  async searchCountries(query: string): Promise<Country[]> {
    if (query.length < 2) {
      return [];
    }

    try {
      const response = await fetch(
        `https://restcountries.com/v3.1/name/${query}`
      );
      if (response.ok) {
        const data = await response.json();
        return data.slice(0, 10); // Return up to 10 suggestions
      }
      return [];
    } catch (error) {
      console.error("Error searching countries:", error);
      return [];
    }
  },
};

// IP Geolocation API
export const locationApi = {
  async getCurrentLocation(): Promise<LocationData | null> {
    try {
      const response = await fetch("https://ipapi.co/json/");
      if (!response.ok) throw new Error("Failed to get location");
      const data = await response.json();
      return {
        country: data.country_name,
        city: data.city,
        region: data.region,
        lat: data.latitude,
        lon: data.longitude,
        ip: data.ip,
      };
    } catch (error) {
      console.error("Error getting location:", error);
      return null;
    }
  },
};

// Open-Meteo Weather API
export const weatherApi = {
  async getWeather(lat: number, lon: number): Promise<WeatherData | null> {
    try {
      const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=temperature_2m,relative_humidity_2m,wind_speed_10m`
      );
      if (!response.ok) throw new Error("Failed to get weather");
      const data = await response.json();
      const current = data.current_weather;

      return {
        temperature: Math.round(current.temperature),
        condition: this.getWeatherCondition(current.weathercode),
        humidity: data.hourly.relative_humidity_2m[0] || 0,
        windSpeed: Math.round(current.windspeed),
        icon: this.getWeatherIcon(current.weathercode),
      };
    } catch (error) {
      console.error("Error getting weather:", error);
      return null;
    }
  },

  getWeatherCondition(code: number): string {
    const conditions: { [key: number]: string } = {
      0: "Clear sky",
      1: "Mainly clear",
      2: "Partly cloudy",
      3: "Overcast",
      45: "Foggy",
      48: "Depositing rime fog",
      51: "Light drizzle",
      53: "Moderate drizzle",
      55: "Dense drizzle",
      61: "Slight rain",
      63: "Moderate rain",
      65: "Heavy rain",
      71: "Slight snow",
      73: "Moderate snow",
      75: "Heavy snow",
      95: "Thunderstorm",
      96: "Thunderstorm with hail",
      99: "Thunderstorm with heavy hail",
    };
    return conditions[code] || "Unknown";
  },

  getWeatherIcon(code: number): string {
    if (code === 0 || code === 1) return "☀️";
    if (code === 2 || code === 3) return "⛅";
    if (code >= 45 && code <= 48) return "🌫️";
    if (code >= 51 && code <= 65) return "🌧️";
    if (code >= 71 && code <= 75) return "❄️";
    if (code >= 95 && code <= 99) return "⛈️";
    return "🌤️";
  },
};

// ExchangeRate.host Currency API
export const currencyApi = {
  async getExchangeRates(base: string = "USD"): Promise<CurrencyRate | null> {
    try {
      const response = await fetch(
        `https://api.exchangerate.host/latest?base=${base}`
      );
      if (!response.ok) throw new Error("Failed to get exchange rates");
      const data = await response.json();
      return data.rates;
    } catch (error) {
      console.error("Error getting exchange rates:", error);
      return null;
    }
  },

  async convertCurrency(
    amount: number,
    from: string,
    to: string
  ): Promise<number | null> {
    try {
      const accessKey = "797a6df6a888e4f04156bb750aa67ca4"; // Replace with your actual key
      const response = await fetch(
        `https://api.exchangerate.host/convert?access_key=${accessKey}&from=${from}&to=${to}&amount=${amount}`
      );
      if (!response.ok) throw new Error("Failed to convert currency");
      const data = await response.json();
      if (!data.success) throw new Error("API returned unsuccessful response");
      return data.result;
    } catch (error) {
      console.error("Error converting currency:", error);
      return null;
    }
  },
};

// Define the type for the news item
export interface NewsItem {
  id: string;
  title: string;
  description: string;
  url: string;
  publishedAt: string;
  source: string;
  category: "news" | "employment" | "scholarship";
  country?: string;
  location?: string;
}

export const newsApi = {
  // GNews API for live news, now accepting a country parameter
  async getGlobalNews(country: string): Promise<NewsItem[]> {
    try {
      // Sanitize country input and convert to country code if necessary
      // Note: GNews API expects a two-letter country code (e.g., "us" for United States)
      // For simplicity, we'll assume country is a name and requires mapping to code
      // In a production app, you'd use a proper country name to code mapping
      const countryCodeMap: { [key: string]: string } = {
        // Add more mappings as needed
        "united states": "us",
        "united kingdom": "gb",
        canada: "ca",
        australia: "au",
        // Add other countries here
      };
      const normalizedCountry = country.toLowerCase();
      const countryCode = countryCodeMap[normalizedCountry] || "us"; // Fallback to 'us' if no match

      const response = await fetch(
        `https://gnews.io/api/v4/top-headlines?lang=en&country=${countryCode}&topic=world&token=72e033c97a7151d93ff82bc4e49f2f81`
      );
      if (!response.ok) throw new Error(`Failed to get news for ${country}`);
      const data = await response.json();
      return (
        data.articles?.slice(0, 10).map((article: any) => ({
          id: article.url, // Use URL as a unique ID
          title: article.title,
          description: article.description,
          url: article.url,
          publishedAt: article.publishedAt,
          source: article.source.name,
          category: "news",
        })) || []
      );
    } catch (error) {
      console.error(`Error getting news for ${country}:`, error);
      return [];
    }
  },
  async getEmploymentOpportunities(): Promise<NewsItem[]> {
    try {
      const response = await fetch("https://remoteok.com/api");
      if (!response.ok)
        throw new Error("Failed to get employment opportunities");
      const data = await response.json();
      const jobs = data.slice(1); // First item is metadata
      return jobs.slice(0, 10).map((job: any) => ({
        id: job.id.toString(),
        title: job.position,
        description: job.description.replace(/<[^>]*>/g, " ").trim(), // Strip HTML tags and trim
        url: `https://remoteok.com/remote-jobs/${job.slug}`,
        publishedAt: job.date,
        source: job.company,
        category: "employment",
        location: "Remote (Global)",
      }));
    } catch (error) {
      console.error("Error getting employment opportunities:", error);
      return [];
    }
  },
  async getScholarshipOpportunities(): Promise<NewsItem[]> {
    try {
      const response = await fetch("https://www.afterschoolafrica.com/feed/");
      if (!response.ok)
        throw new Error("Failed to get scholarship opportunities");
      const text = await response.text();
      const parser = new DOMParser();
      const xml = parser.parseFromString(text, "application/xml");
      const items = xml.getElementsByTagName("item");
      const scholarships: NewsItem[] = [];
      for (let i = 0; i < Math.min(10, items.length); i++) {
        const item = items[i];
        const title = item.getElementsByTagName("title")[0]?.textContent || "";
        const description =
          item
            .getElementsByTagName("description")[0]
            ?.textContent?.replace(/<[^>]*>/g, " ")
            .trim() || "";
        const url = item.getElementsByTagName("link")[0]?.textContent || "";
        const publishedAt =
          item.getElementsByTagName("pubDate")[0]?.textContent || "";
        scholarships.push({
          id: url,
          title,
          description,
          url,
          publishedAt,
          source: "AfterSchoolAfrica",
          category: "scholarship",
        });
      }
      return scholarships;
    } catch (error) {
      console.error("Error getting scholarship opportunities:", error);
      return [];
    }
  },
};

// World Bank API for economic data
export const economicApi = {
  async getPopulationData(countryCode: string): Promise<number | null> {
    try {
      const response = await fetch(
        `https://api.worldbank.org/v2/country/${countryCode}/indicator/SP.POP.TOTL?format=json&date=2022`
      );
      if (!response.ok) throw new Error("Failed to get population data");
      const data = await response.json();
      return data[1]?.[0]?.value || null;
    } catch (error) {
      console.error("Error getting population data:", error);
      return null;
    }
  },

  async getGDPData(countryCode: string): Promise<number | null> {
    try {
      const response = await fetch(
        `https://api.worldbank.org/v2/country/${countryCode}/indicator/NY.GDP.MKTP.CD?format=json&date=2022`
      );
      if (!response.ok) throw new Error("Failed to get GDP data");
      const data = await response.json();
      return data[1]?.[0]?.value || null;
    } catch (error) {
      console.error("Error getting GDP data:", error);
      return null;
    }
  },
};
