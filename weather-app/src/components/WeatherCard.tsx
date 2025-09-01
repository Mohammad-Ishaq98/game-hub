import { WeatherData } from "../types/weather";
const WeatherCard = ({ name, temp, desc, main }: WeatherData) => {
  return (
    <>
      <div className="bg-white p-6 rounded-xl shadow-lg text-center min-w-[260px]">
        <h2 className="text-xl font-semibold">{name}</h2>
        <p className="text-4xl mt-2">{temp}°C</p>
        <p className="capitalize mt-1 opacity-80">{desc}</p>
        <p className="text-xs mt-1 opacity-60">({main})</p>
      </div>
    </>
  );
};

export default WeatherCard;
