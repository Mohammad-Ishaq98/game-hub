import { useRef } from "react";
import { Mesh } from "three";
import { useFrame } from "@react-three/fiber";

 const Sun = () => {
  const ref = useRef<Mesh>(null!);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.2;
  });

  return (
    <mesh ref={ref} position={[0, 1.5, 0]}>
      <sphereGeometry args={[0.6, 32, 32]} />
      <meshStandardMaterial emissive={"#ffaa00"} emissiveIntensity={1.5} />
    </mesh>
  );
}

export default Sun;
