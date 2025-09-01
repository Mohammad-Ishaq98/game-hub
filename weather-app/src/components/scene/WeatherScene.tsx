import { Canvas } from "@react-three/fiber";
import { Sky, Environment, Clouds } from "@react-three/drei";
import { WeatherKind } from "../../types/weather";
import Sun from "./parts/Sun";
import Rain from "./parts/Rain";
import Snow from "./parts/Snow";

interface Props {
  weather: WeatherKind | null;
}


 const WeatherScene = ({ weather }: Props) => {
  // pick what's visible based on weather kind
  const isClear = weather === "Clear";
  const isCloudy = weather === "Clouds" || weather === "Mist" || weather === "Haze" || weather === "Fog" || weather === "Smoke";
  const isRain = weather === "Rain" || weather === "Drizzle" || weather === "Thunderstorm";
  const isSnow = weather === "Snow";

  return (
    <div className="w-full h-[380px] rounded-2xl overflow-hidden shadow-lg bg-black/5">
      <Canvas camera={{ position: [0, 1.2, 4], fov: 55 }}>
        {/* Lights & base env */}
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={0.8} />
        <Environment preset="city" />
        {/* Sky reacts slightly to "clear" vs others */}
        <Sky turbidity={isClear ? 5 : 10} mieCoefficient={0.02} rayleigh={1.2} inclination={0.49} azimuth={0.25} />

        {/* Ground */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]}>
          <circleGeometry args={[6, 64]} />
          <meshStandardMaterial color={isSnow ? "#eef6ff" : "#d1fae5"} roughness={1} />
        </mesh>

        {/* Weather-dependent elements */}
        {isClear && <Sun />}
        {isCloudy && <Clouds />}
        {isRain && <Rain />}
        {isSnow && <Snow />}
      </Canvas>
    </div>
  );
}
export default WeatherScene;