import { useRef, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useTexture } from '@react-three/drei'
import * as THREE from 'three'

const PANEL_COUNT = 4
const PANEL_TEXTURES = [
  '/placeholders/panel-1.jpeg',
  '/placeholders/panel-2.jpeg',
  '/placeholders/panel-3.jpeg',
  '/placeholders/panel-4.jpeg',
]

function Panel({ index, scrollRef }) {
  const groupRef = useRef()
  const texture = useTexture(PANEL_TEXTURES[index])

  const basePosition = useMemo(() => {
    const xOffsets = [-1.6, 1.7, -1.4, 1.5]
    return new THREE.Vector3(xOffsets[index], 0, -index * 6)
  }, [index])

  useFrame(() => {
    const scrollProgress = scrollRef.current
    const sectionProgress = scrollProgress * (PANEL_COUNT - 1) - index
    const clamped = THREE.MathUtils.clamp(sectionProgress, -1, 1)

    if (!groupRef.current) return

    groupRef.current.position.z = basePosition.z + sectionProgress * 6
    groupRef.current.position.y = THREE.MathUtils.lerp(0.3, -0.3, (clamped + 1) / 2)
    groupRef.current.rotation.y = THREE.MathUtils.degToRad(clamped * -18)
    groupRef.current.rotation.x = THREE.MathUtils.degToRad(clamped * 6)

    const opacity = 1 - Math.min(1, Math.abs(sectionProgress) * 0.7)
    groupRef.current.children.forEach((child) => {
      if (child.material) {
        child.material.opacity = Math.max(0, opacity)
      }
    })
  })

  return (
    <group ref={groupRef} position={basePosition}>
      <mesh>
        <planeGeometry args={[2.6, 3.4]} />
        <meshBasicMaterial map={texture} transparent />
      </mesh>
      <mesh position={[-1.31, 0, 0.01]}>
        <planeGeometry args={[0.02, 3.4]} />
        <meshBasicMaterial color="#d85a30" transparent />
      </mesh>
    </group>
  )
}

function Rig({ scrollRef }) {
  const { camera } = useThree()

  useFrame(() => {
    const scrollProgress = scrollRef.current
    const targetZ = 5 - scrollProgress * (PANEL_COUNT - 1) * 6
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.08)
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, Math.sin(scrollProgress * Math.PI * 2) * 0.15, 0.05)
  })

  return null
}

export default function Scene3D({ scrollRef }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 2]}
    >
      <Rig scrollRef={scrollRef} />
      {Array.from({ length: PANEL_COUNT }).map((_, i) => (
        <Panel key={i} index={i} scrollRef={scrollRef} />
      ))}
    </Canvas>
  )
}
