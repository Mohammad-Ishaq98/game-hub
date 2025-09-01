import WeatherScene from "./components/scene/WeatherScene";
import SearchBox from "./components/SearchBox";
import WeatherCard from "./components/WeatherCard";
import { useWeather } from "./hooks/useWeather";

export default function App() {
  const { weather, error, loading, fetchWeather } = useWeather();

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6 gap-4">
      <h1 className="text-3xl font-bold"> Weather + R3F</h1>

      <SearchBox onSearch={fetchWeather} disabled={loading} />

      {loading && <p className="opacity-70">Loading...</p>}
      {error && <p className="text-red-600">{error}</p>}

      <WeatherScene weather={weather?.main ?? null} />

      {weather && <WeatherCard {...weather} />}

      {!weather && !loading && (
        <p className="opacity-60 text-sm">
          Try: London, Dhaka, New York, Tokyo…
        </p>
      )}
    </div>
  );
}
