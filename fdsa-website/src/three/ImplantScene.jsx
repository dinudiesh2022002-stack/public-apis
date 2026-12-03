import { useMemo, useRef, useEffect, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Lightformer, Float, ContactShadows } from '@react-three/drei'
import * as THREE from 'three'

// Molar-like crown: lathe profile, then cusps + central fissure sculpted on the top surface.
function useCrownGeometry() {
  return useMemo(() => {
    const pts = []
    const prof = [[0, -0.42], [0.36, -0.42], [0.5, -0.3], [0.6, -0.05], [0.64, 0.18], [0.6, 0.36], [0.48, 0.48], [0.25, 0.52], [0, 0.5]]
    prof.forEach(([x, y]) => pts.push(new THREE.Vector2(x, y)))
    const curve = new THREE.SplineCurve(pts)
    const g = new THREE.LatheGeometry(curve.getPoints(48), 96)
    const p = g.attributes.position
    const v = new THREE.Vector3()
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i)
      const r = Math.hypot(v.x, v.z)
      const theta = Math.atan2(v.z, v.x)
      const t = THREE.MathUtils.smoothstep(v.y, 0.15, 0.5)
      v.y += t * (0.09 * (0.5 + 0.5 * Math.cos(4 * theta)) * Math.min(1, r / 0.35) - 0.1 * Math.max(0, 1 - r / 0.28))
      v.x *= 1.06
      p.setXYZ(i, v.x, v.y, v.z)
    }
    g.computeVertexNormals()
    return g
  }, [])
}

function useScrewGeometry() {
  return useMemo(() => {
    const pts = []
    const top = 0, bottom = -1.25, pitch = 0.075
    for (let y = top, k = 0; y > bottom; y -= pitch / 2, k++) {
      const taper = 0.45 + 0.55 * THREE.MathUtils.smoothstep(y, bottom, bottom + 0.6)
      const r = (k % 2 ? 0.26 : 0.31) * taper
      pts.push(new THREE.Vector2(r, y))
    }
    pts.push(new THREE.Vector2(0.08, bottom - 0.04), new THREE.Vector2(0, bottom - 0.05))
    pts.unshift(new THREE.Vector2(0, top + 0.02))
    return new THREE.LatheGeometry(pts, 96)
  }, [])
}

function Implant({ scrollRef }) {
  const group = useRef()
  const crown = useCrownGeometry()
  const screw = useScrewGeometry()
  const titanium = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#c9d3dc', metalness: 1, roughness: 0.22, clearcoat: 0.6 }), [])

  useFrame((state, dt) => {
    const g = group.current
    const s = scrollRef.current
    g.rotation.y += dt * 0.25
    const targetX = -state.pointer.y * 0.25 + s * 0.6
    const targetZ = state.pointer.x * 0.15 - 0.2
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, targetX, 4, dt)
    g.rotation.z = THREE.MathUtils.damp(g.rotation.z, targetZ, 4, dt)
    g.position.y = THREE.MathUtils.damp(g.position.y, 0.25 - s * 0.6, 4, dt)
  })

  return (
    <group ref={group} scale={0.8}>
      <mesh geometry={crown} position={[0, 0.62, 0]} castShadow>
        <meshPhysicalMaterial color="#ffffff" roughness={0.12} clearcoat={1} clearcoatRoughness={0.06} sheen={0.4} sheenColor="#dceef7" transmission={0.12} thickness={0.6} ior={1.5} />
      </mesh>
      <mesh position={[0, 0.1, 0]} material={titanium}>
        <cylinderGeometry args={[0.22, 0.3, 0.32, 48]} />
      </mesh>
      <mesh position={[0, -0.08, 0]} material={titanium}>
        <cylinderGeometry args={[0.34, 0.34, 0.06, 48]} />
      </mesh>
      <mesh geometry={screw} position={[0, -0.12, 0]} material={titanium} />
    </group>
  )
}

function OrbitRing() {
  const ref = useRef()
  useFrame((_, dt) => { ref.current.rotation.z += dt * 0.15 })
  return (
    <group rotation={[Math.PI / 2.4, 0.2, 0]}>
      <mesh ref={ref}>
        <torusGeometry args={[1.35, 0.01, 16, 160]} />
        <meshBasicMaterial color="#9be7ce" transparent opacity={0.9} />
      </mesh>
      <mesh rotation={[0, 0, 1]}>
        <torusGeometry args={[1.6, 0.005, 12, 160]} />
        <meshBasicMaterial color="#247ba0" transparent opacity={0.35} />
      </mesh>
    </group>
  )
}

function GlassOrb({ position, scale, color = '#ffffff', speed = 1.4 }) {
  return (
    <Float speed={speed} rotationIntensity={0.6} floatIntensity={1.4}>
      <mesh position={position} scale={scale}>
        <sphereGeometry args={[1, 48, 48]} />
        <meshPhysicalMaterial color={color} transmission={1} roughness={0.08} thickness={1.2} ior={1.35} clearcoat={1} attenuationColor="#dceef7" attenuationDistance={2} />
      </mesh>
    </Float>
  )
}

function Rig({ compact }) {
  useFrame((state, dt) => {
    const c = state.camera
    c.position.x = THREE.MathUtils.damp(c.position.x, state.pointer.x * 0.4, 2, dt)
    c.position.y = THREE.MathUtils.damp(c.position.y, 0.2 + state.pointer.y * 0.25, 2, dt)
    c.lookAt(0, compact ? 0 : 0.1, 0)
  })
  return null
}

export default function ImplantScene({ compact = false }) {
  const wrap = useRef()
  const scrollRef = useRef(0)
  const [visible, setVisible] = useState(true)
  const mobile = typeof window !== 'undefined' && window.matchMedia('(max-width: 768px)').matches

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: '100px' })
    io.observe(wrap.current)
    const onScroll = () => {
      const r = wrap.current.getBoundingClientRect()
      scrollRef.current = THREE.MathUtils.clamp(-r.top / Math.max(r.height, 1), 0, 1)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { io.disconnect(); window.removeEventListener('scroll', onScroll) }
  }, [])

  return (
    <div ref={wrap} className="absolute inset-0" aria-hidden="true">
      <Canvas
        frameloop={visible ? 'always' : 'never'}
        dpr={mobile ? [1, 1.5] : [1, 2]}
        camera={{ position: [0, 0.2, compact ? 6.4 : 5.8], fov: 35 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[3, 5, 4]} intensity={1.4} />
        <Implant scrollRef={scrollRef} />
        <OrbitRing />
        <GlassOrb position={[-1.3, 1.0, -0.5]} scale={0.32} />
        <GlassOrb position={[1.35, -0.6, 0.3]} scale={0.22} color="#e3f8f0" speed={2} />
        {!mobile && <GlassOrb position={[1.1, 1.3, -1.2]} scale={0.16} color="#dceef7" speed={1.1} />}
        <ContactShadows position={[0, -1.35, 0]} opacity={0.28} scale={6} blur={2.6} far={3} color="#102a43" />
        <Environment resolution={mobile ? 128 : 256}>
          <Lightformer intensity={2.2} position={[0, 4, 3]} scale={[8, 2, 1]} />
          <Lightformer intensity={1.4} position={[-4, 1, 2]} rotation-y={Math.PI / 2} scale={[4, 6, 1]} color="#dceef7" />
          <Lightformer intensity={1.2} position={[4, 0, 1]} rotation-y={-Math.PI / 2} scale={[4, 6, 1]} color="#9be7ce" />
          <Lightformer intensity={0.6} position={[0, -3, -2]} scale={[10, 2, 1]} />
        </Environment>
        <Rig compact={compact} />
      </Canvas>
    </div>
  )
}
