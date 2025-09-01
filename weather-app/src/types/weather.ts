export type WeatherKind =
  | "Clear"
  | "Clouds"
  | "Rain"
  | "Snow"
  | "Thunderstorm"
  | "Drizzle"
  | "Mist"
  | "Fog"
  | "Haze"
  | "Smoke"
  | "Dust"
  | "Sand"
  | "Ash"
  | "Squall"
  | "Tornado";

export interface WeatherData {
  name: string;
  temp: number;
  desc: string;
  main: WeatherKind; // OpenWeather "main" field (e.g., "Clear", "Clouds")
}
