import { WeatherData, WeatherKind } from "../types/weather";
import { useState } from "react";

const API_KEY = import.meta.env.VITE_OPENWEATHER_KEY as string;

export function useWeather() {
  const [weather, setWeather] = useState<WeatherData | null>(null);

  const [error, setError] = useState<String>("");

  const [loading, setLoading] = useState(false);

  const fetchWeather = async (city: string) => {
    if (!city) return;

    try {
      setError("");
      setLoading(true);

      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
          city
        )}&appid=${API_KEY}&units=metric`
      );

      if (!res.ok) throw new Error("City not found");

      const data = await res.json();
      const main: WeatherKind = data.weather?.[0]?.main ?? "Clear";

      const formatted: WeatherData = {
        name: data.name,
        temp: Math.round(data.main.temp),
        desc: data.weather?.[0]?.description ?? "",
        main,
      };
      setWeather(formatted);
    } catch (err: any) {
        setError(err.message ?? 'something went wrong')
    }
    finally {
        setLoading(false)
    }
  };
  return {weather, error, loading,fetchWeather}
}
