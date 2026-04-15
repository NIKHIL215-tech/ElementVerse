import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import type { ElementRecord } from '@/types/element'

type Quality = 'low' | 'high'

// Distinct colour per shell so each orbit is visually separated
const SHELL_COLORS = ['#22d3ee', '#a78bfa', '#34d399', '#fb923c', '#f472b6', '#60a5fa', '#facc15']

interface ShellProps {
  shellIndex: number
  electronCount: number
  quality: Quality
  paused: boolean
}

/** Each shell has its own group + useFrame so rotation speeds are truly independent */
function Shell({ shellIndex, electronCount, quality, paused }: ShellProps) {
  const groupRef = useRef<THREE.Group>(null)
  const shellRadius = 0.9 + shellIndex * 0.58
  // Tilt each shell on a different axis so they look like distinct orbital planes
  const tiltX = (shellIndex % 3) * 0.52 + 0.08
  const tiltZ = ((shellIndex + 1) % 2) * 0.38
  const speed  = 0.9 / (shellIndex + 1)          // outer shells orbit slower
  const color  = SHELL_COLORS[shellIndex % SHELL_COLORS.length]
  const tubeSegs   = quality === 'high' ? 64 : 32
  const sphereSegs = quality === 'high' ? 14 : 8

  useFrame(({ clock }) => {
    if (!groupRef.current || paused) return
    groupRef.current.rotation.z = clock.getElapsedTime() * speed
  })

  const electrons = useMemo(
    () =>
      Array.from({ length: electronCount }, (_, i) => ({
        key: `${shellIndex}-${i}`,
        angle: (Math.PI * 2 * i) / Math.max(electronCount, 1),
      })),
    [shellIndex, electronCount],
  )

  return (
    // Outer group carries the tilt; inner group ref carries the rotation
    <group rotation={[tiltX, 0, tiltZ]}>
      {/* Orbit ring */}
      <mesh>
        <torusGeometry args={[shellRadius, 0.008, 12, tubeSegs]} />
        <meshBasicMaterial color={color} transparent opacity={0.4} />
      </mesh>
      {/* Rotating electron group */}
      <group ref={groupRef}>
        {electrons.map((e) => (
          <mesh
            key={e.key}
            position={[
              Math.cos(e.angle) * shellRadius,
              Math.sin(e.angle) * shellRadius,
              0,
            ]}
          >
            <sphereGeometry args={[0.048, sphereSegs, sphereSegs]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.5} />
          </mesh>
        ))}
      </group>
    </group>
  )
}

function Nucleus({ paused }: { paused: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null)
  useFrame(({ clock }) => {
    if (!meshRef.current || paused) return
    const s = 1 + Math.sin(clock.getElapsedTime() * 2.4) * 0.07
    meshRef.current.scale.setScalar(s)
  })
  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[0.24, 30, 30]} />
      <meshStandardMaterial color="#f472b6" emissive="#f472b6" emissiveIntensity={0.9} />
    </mesh>
  )
}

export function BohrModel({ element }: { element: ElementRecord }) {
  const [quality, setQuality] = useState<Quality>('high')
  const [paused,  setPaused]  = useState(false)
  const totalElectrons = element.shells.reduce((a, b) => a + b, 0)

  return (
    <div className="space-y-2">
      <div className="h-72 w-full overflow-hidden rounded-xl border border-slate-700 bg-slate-950">
        <Canvas camera={{ position: [0, 0, 6.5], fov: 45 }}>
          <ambientLight intensity={0.65} />
          <pointLight position={[4, 3, 5]}   intensity={3}   color="#38bdf8" />
          <pointLight position={[-3, -2, -3]} intensity={1.2} color="#a78bfa" />
          <Nucleus paused={paused} />
          {element.shells.map((count, i) => (
            <Shell
              key={i}
              shellIndex={i}
              electronCount={count}
              quality={quality}
              paused={paused}
            />
          ))}
          <OrbitControls enablePan={false} minDistance={2} maxDistance={14} />
        </Canvas>
      </div>

      {/* Controls row */}
      <div className="flex items-center justify-between px-1">
        <p className="text-xs text-slate-400">
          {totalElectrons} electron{totalElectrons !== 1 ? 's' : ''} ·{' '}
          {element.shells.length} shell{element.shells.length !== 1 ? 's' : ''} ·{' '}
          Drag to rotate
        </p>
        <div className="flex gap-2">
          <button
            className="rounded border border-slate-700 px-2 py-0.5 text-xs text-slate-300 transition hover:border-cyan-400 hover:text-cyan-300"
            onClick={() => setPaused((p) => !p)}
          >
            {paused ? '▶ Play' : '⏸ Pause'}
          </button>
          <button
            className="rounded border border-slate-700 px-2 py-0.5 text-xs text-slate-300 transition hover:border-cyan-400 hover:text-cyan-300"
            onClick={() => setQuality((q) => (q === 'high' ? 'low' : 'high'))}
          >
            {quality === 'high' ? 'Low quality' : 'High quality'}
          </button>
        </div>
      </div>
    </div>
  )
}
