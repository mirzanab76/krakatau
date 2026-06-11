import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { scrollState } from '../scroll'

const isMobile = typeof window !== 'undefined' && window.matchMedia('(max-width:680px)').matches

function Beans({ count = 26 }) {
  const group = useRef()
  const refs = useRef([])
  const beanGeo = useMemo(() => {
    const g = new THREE.SphereGeometry(1, 32, 24)
    g.scale(1, 0.74, 0.6)
    return g
  }, [])
  const creaseGeo = useMemo(() => new THREE.TorusGeometry(0.36, 0.05, 8, 20, Math.PI), [])
  const beans = useMemo(
    () =>
      Array.from({ length: count }).map(() => ({
        pos: [(Math.random() - 0.5) * 22, (Math.random() - 0.5) * 16, (Math.random() - 0.5) * 14 - 3],
        rot: [Math.random() * 6, Math.random() * 6, Math.random() * 6],
        s: 0.28 + Math.random() * 0.5,
        rx: (Math.random() - 0.5) * 0.4,
        ry: (Math.random() - 0.5) * 0.4,
        fy: Math.random() * 6,
        fs: 0.4 + Math.random() * 0.6,
      })),
    [count],
  )
  useFrame((_, delta) => {
    const d = Math.min(delta, 0.05)
    const t = performance.now() / 1000
    if (group.current) group.current.rotation.y += d * 0.05
    beans.forEach((b, i) => {
      const m = refs.current[i]
      if (!m) return
      m.rotation.x += b.rx * d
      m.rotation.y += b.ry * d
      m.position.y = b.pos[1] + Math.sin(t * b.fs + b.fy) * 0.4
    })
  })
  return (
    <group ref={group}>
      {beans.map((b, i) => (
        <group key={i} ref={(el) => (refs.current[i] = el)} position={b.pos} rotation={b.rot} scale={b.s}>
          <mesh geometry={beanGeo}>
            <meshStandardMaterial color="#4a2c17" roughness={0.55} metalness={0.15} />
          </mesh>
          <mesh geometry={creaseGeo} position={[0, 0, 0.58]} rotation={[Math.PI / 2, 0, 0]} scale={[1, 1.5, 1]}>
            <meshStandardMaterial color="#2a160c" roughness={0.8} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

function Petals({ count = 120 }) {
  const refs = useRef([])
  const geo = useMemo(() => {
    const s = new THREE.Shape()
    s.moveTo(0, 0)
    s.bezierCurveTo(0.15, 0.18, 0.15, 0.42, 0, 0.55)
    s.bezierCurveTo(-0.15, 0.42, -0.15, 0.18, 0, 0)
    return new THREE.ShapeGeometry(s)
  }, [])
  const data = useMemo(
    () =>
      Array.from({ length: count }).map(() => ({
        pos: [(Math.random() - 0.5) * 26, Math.random() * 22 - 4, (Math.random() - 0.5) * 16 - 2],
        rot: [Math.random() * 6, Math.random() * 6, Math.random() * 6],
        s: 0.5 + Math.random() * 0.8,
        sp: 0.6 + Math.random() * 1.2,
        sway: Math.random() * 6,
        rs: (Math.random() - 0.5) * 2,
      })),
    [count],
  )
  useFrame((_, delta) => {
    const d = Math.min(delta, 0.05)
    const t = performance.now() / 1000
    data.forEach((p, i) => {
      const m = refs.current[i]
      if (!m) return
      m.position.y -= p.sp * d * (1 + scrollState.progress * 1.5)
      m.position.x += Math.sin(t + p.sway) * d * 0.4
      m.rotation.x += p.rs * d
      m.rotation.z += p.rs * d * 0.6
      if (m.position.y < -12) {
        m.position.y = 14
        m.position.x = (Math.random() - 0.5) * 26
      }
    })
  })
  return (
    <group>
      {data.map((p, i) => (
        <mesh key={i} ref={(el) => (refs.current[i] = el)} geometry={geo} position={p.pos} rotation={p.rot} scale={p.s}>
          <meshStandardMaterial
            color="#f2c6cf"
            roughness={0.6}
            side={THREE.DoubleSide}
            transparent
            opacity={0.92}
            emissive="#3a1a20"
            emissiveIntensity={0.3}
          />
        </mesh>
      ))}
    </group>
  )
}

function Steam({ count = 300 }) {
  const ref = useRef()
  const positions = useMemo(() => {
    const a = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      a[i * 3] = (Math.random() - 0.5) * 18
      a[i * 3 + 1] = (Math.random() - 0.5) * 14
      a[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2
    }
    return a
  }, [count])
  useFrame((_, delta) => {
    const d = Math.min(delta, 0.05)
    const g = ref.current
    if (!g) return
    const arr = g.geometry.attributes.position.array
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 1] += d * 0.5
      if (arr[i * 3 + 1] > 8) arr[i * 3 + 1] = -8
    }
    g.geometry.attributes.position.needsUpdate = true
    g.rotation.y = (performance.now() / 1000) * 0.02
  })
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        color="#d9c8a8"
        size={0.07}
        transparent
        opacity={0.5}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

function Torii() {
  const ref = useRef()
  useFrame(() => {
    if (ref.current) ref.current.rotation.y = Math.sin((performance.now() / 1000) * 0.1) * 0.08
  })
  const toriiColor = '#7a1f16'
  const toriiEmissive = '#2a0a06'
  return (
    <group ref={ref} position={[0, 0, -16]} scale={1.4}>
      <mesh position={[-3, -1, 0]}>
        <cylinderGeometry args={[0.28, 0.34, 7, 16]} />
        <meshStandardMaterial color={toriiColor} roughness={0.7} emissive={toriiEmissive} emissiveIntensity={0.4} />
      </mesh>
      <mesh position={[3, -1, 0]}>
        <cylinderGeometry args={[0.28, 0.34, 7, 16]} />
        <meshStandardMaterial color={toriiColor} roughness={0.7} emissive={toriiEmissive} emissiveIntensity={0.4} />
      </mesh>
      <mesh position={[0, 2.6, 0]}>
        <boxGeometry args={[9, 0.7, 0.7]} />
        <meshStandardMaterial color={toriiColor} roughness={0.7} emissive={toriiEmissive} emissiveIntensity={0.4} />
      </mesh>
      <mesh position={[0, 1.7, 0]}>
        <boxGeometry args={[8, 0.45, 0.55]} />
        <meshStandardMaterial color={toriiColor} roughness={0.7} emissive={toriiEmissive} emissiveIntensity={0.4} />
      </mesh>
    </group>
  )
}

function SceneFog() {
  const { scene } = useThree()
  useFrame(() => {
    if (scene.fog) scene.fog.density = 0.04 + scrollState.progress * 0.02
  })
  return <fogExp2 attach="fog" args={['#0b0807', 0.045]} />
}

function Rig() {
  const { camera } = useThree()
  useFrame(() => {
    const p = scrollState.progress
    const targetZ = 9 - p * 6
    const targetY = p * 2.2
    camera.position.x += (scrollState.pointer.x * 2.2 - camera.position.x) * 0.05
    camera.position.y += (-scrollState.pointer.y * 1.4 + targetY - camera.position.y) * 0.05
    camera.position.z += (targetZ - camera.position.z) * 0.05
    camera.lookAt(0, p * 1.2, 0)
  })
  return null
}

const cameraProps = { position: [0, 0, 9], fov: 55 }
const glProps = { antialias: true, alpha: true }
const canvasStyle = { position: 'absolute', inset: 0 }

export default function Scene() {
  const beanCount = isMobile ? 12 : 26
  const petalCount = isMobile ? 45 : 120
  const steamCount = isMobile ? 120 : 300
  return (
    <Canvas dpr={[1, 2]} camera={cameraProps} gl={glProps} style={canvasStyle}>
      <SceneFog />
      <ambientLight color="#6a5638" intensity={1.6} />
      <directionalLight color="#ffcf8a" intensity={3.2} position={[5, 8, 6]} />
      <pointLight color="#c9a25e" intensity={40} distance={45} position={[-6, -2, 4]} />
      <pointLight color="#e0a3a8" intensity={22} distance={32} position={[4, -4, -2]} />
      <Beans count={beanCount} />
      <Petals count={petalCount} />
      <Steam count={steamCount} />
      <Torii />
      <Rig />
    </Canvas>
  )
}
