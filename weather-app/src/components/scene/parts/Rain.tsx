import { useMemo, useRef } from "react";
import { BufferGeometry, Float32BufferAttribute, Points } from "three";
import { useFrame } from "@react-three/fiber";

const COUNT = 800;

 const Rain = () => {
  const pointsRef = useRef<Points>(null!);
  const geom = useMemo(() => {
    const g = new BufferGeometry();
    const positions = new Float32Array(COUNT * 3);
    for (let i = 0; i < COUNT; i++) {
      positions[i * 3 + 0] = (Math.random() - 0.5) * 6;   // x
      positions[i * 3 + 1] = Math.random() * 4 + 1;       // y
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6;   // z
    }
    g.setAttribute("position", new Float32BufferAttribute(positions, 3));
    return g;
  }, []);

  useFrame((_, dt) => {
    const pos = (pointsRef.current.geometry.attributes.position as any);
    for (let i = 0; i < COUNT; i++) {
      pos.array[i * 3 + 1] -= dt * 4; // fall speed
      if (pos.array[i * 3 + 1] < -0.5) pos.array[i * 3 + 1] = Math.random() * 4 + 1;
    }
    pos.needsUpdate = true;
  });

  return (
    <points ref={pointsRef} geometry={geom}>
      <pointsMaterial size={0.02} transparent opacity={0.9} />
    </points>
  );
}

export default Rain
