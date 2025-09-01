import { Float } from "@react-three/drei";
import { Vector3 } from "three";

const positions: Vector3[] = [
  new Vector3(-1.5, 1.2, -1),
  new Vector3(0, 1.5, -1.2),
  new Vector3(1.5, 1.1, -0.8),
];

 const Clouds = () => {
  return (
    <>
      {positions.map((p, i) => (
        <Float key={i} speed={1} rotationIntensity={0.2} floatIntensity={0.5}>
          <group position={p.toArray()}>
            {/* three blobby spheres per cloud */}
            <mesh position={[0, 0, 0]}>
              <sphereGeometry args={[0.5, 16, 16]} />
              <meshStandardMaterial color={"#e5e7eb"} roughness={1} />
            </mesh>
            <mesh position={[0.4, 0.1, 0]}>
              <sphereGeometry args={[0.35, 16, 16]} />
              <meshStandardMaterial color={"#e5e7eb"} roughness={1} />
            </mesh>
            <mesh position={[-0.45, 0.05, 0]}>
              <sphereGeometry args={[0.3, 16, 16]} />
              <meshStandardMaterial color={"#e5e7eb"} roughness={1} />
            </mesh>
          </group>
        </Float>
      ))}
    </>
  );
}

export default Clouds
