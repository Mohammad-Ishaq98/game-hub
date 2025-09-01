import { Canvas } from "@react-three/fiber";
import { Sky, Environment, OrbitControls } from "@react-three/drei";
import { WeatherKind } from "../../types/weather";

interface Props {
  weather: WeatherKind | null;
}

const WeatherScene = ({ weather }: Props) => {
  const isClear = weather === "Clear";
  const isCloudy =
    weather === "Clouds" ||
    weather === "Mist" ||
    weather === "Haze" ||
    weather === "Fog" ||
    weather === "Smoke";
  const isRain =
    weather === "Rain" || weather === "Drizzle" || weather === "Thunderstorm";
  const isSnow = weather === "Snow";
  return (
    <div className="w-full h-[380px] rounded-2xl overflow-hidden shadow-lg bg-black/5">
      <Canvas camera={{ position: [0, 1.25, 0], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <directionalLight intensity={0.8} position={[5, 5, 5]} />

        <Environment preset="city" />
        <Sky
          turbidity={isClear ? 5 : 10}
          mieCoefficient={0.02}
          rayleigh={1.2}
          inclination={0.49}
          azimuth={0.25}
        />
      </Canvas>
    </div>
  );
};

export default WeatherScene;
