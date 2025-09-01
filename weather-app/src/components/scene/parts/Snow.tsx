import { useMemo, useRef } from "react";
import { BufferGeometry, Float32BufferAttribute, Points } from "three";
import { useFrame } from "@react-three/fiber";

const COUNT = 600;

const Snow = () => {
 const pointsRef = useRef<Points>(null!);
  const geom = useMemo(() => {
    const g = new BufferGeometry();
    const positions = new Float32Array(COUNT * 3);
    for (let i = 0; i < COUNT; i++) {
      positions[i * 3 + 0] = (Math.random() - 0.5) * 6;
      positions[i * 3 + 1] = Math.random() * 4 + 1;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    g.setAttribute("position", new Float32BufferAttribute(positions, 3));
    return g;
  }, []);

  useFrame((_, dt) => {
    const pos = (pointsRef.current.geometry.attributes.position as any);
    for (let i = 0; i < COUNT; i++) {
      pos.array[i * 3 + 1] -= dt * 1.2; // slower than rain
      pos.array[i * 3 + 0] += Math.sin(i + performance.now() * 0.001) * dt * 0.1; // drift
      if (pos.array[i * 3 + 1] < -0.5) pos.array[i * 3 + 1] = Math.random() * 4 + 1;
    }
    pos.needsUpdate = true;
  });

  return (
    <points ref={pointsRef} geometry={geom}>
      <pointsMaterial size={0.04} />
    </points>
  );
}

export default Snow