'use client'
import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function Mesh() {
  const ref  = useRef<THREE.Mesh>(null!)
  const tick = useRef(0)

  useFrame((_, delta) => {
    tick.current += delta * 0.28
    const t   = tick.current
    const pos = ref.current.geometry.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i)
      const y = pos.getY(i)
      pos.setZ(i,
        Math.sin(x * 0.5 + t) * 0.35 +
        Math.cos(y * 0.45 + t * 0.8) * 0.28 +
        Math.sin((x - y) * 0.3 + t * 0.5) * 0.18
      )
    }
    pos.needsUpdate = true
    ref.current.geometry.computeVertexNormals()
  })

  return (
    <mesh ref={ref} rotation={[-0.55, 0, 0.05]} position={[0, 0.5, 0]}>
      <planeGeometry args={[22, 22, 56, 56]} />
      <meshBasicMaterial color="#C0A060" wireframe transparent opacity={0.18} />
    </mesh>
  )
}

export default function HeroMesh() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 3, 10], fov: 52 }}
        gl={{ antialias: true, alpha: true }}
        style={{ width: '100%', height: '100%' }}
      >
        <Mesh />
      </Canvas>
    </div>
  )
}
