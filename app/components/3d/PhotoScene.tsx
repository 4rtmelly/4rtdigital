"use client"

import * as React from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { Suspense, useEffect, useRef, useState } from "react"
import * as THREE from "three"
import {
  OrbitControls,
  Image as DreiImage,
  Environment,
  useTexture,
} from "@react-three/drei"
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib"
import { HandControls } from "./HandControl/HandControls"
import { HandControlsHelp } from "./HandControl/HandControlsHelp"

type PhotoSpec = {
  url: string
  position: [number, number, number]
  scale: number
  rotationY?: number
}

type Theme = {
  name: string
  photos: PhotoSpec[]
}

// Chaque thème = un "canvas" d'images. Swipe droite -> gauche = thème suivant
// (après le dernier thème, on revient au premier).
// Pour ajouter un thème : un dossier dans public/images/ + une entrée ici.
const themes: Theme[] = [
  {
    name: "flowers",
    photos: [
      { url: "/images/flowers/sflower1.jpg", position: [-1.8, 0.6, 0], scale: 1 },
      { url: "/images/flowers/sflower2.jpg", position: [3.5, -0.4, 0], scale: 1 },
      { url: "/images/flowers/sflower3.jpg", position: [1.5, 0, 0], scale: 1 },
      { url: "/images/flowers/sflower4.jpg", position: [-1, -1, 0], scale: 1 },
      { url: "/images/flowers/sflower5.jpg", position: [2.5, -1.7, 0], scale: 1 },
      { url: "/images/flowers/sflower6.jpg", position: [-3.5, -1, 0], scale: 1 },
      { url: "/images/flowers/sflower7.jpg", position: [0.7, 1.8, 0], scale: 1 },
    ],
  },
  {
    name: "ethereal",
    photos: [
      { url: "/images/ethereal/ethflo1.jpg", position: [-1.8, 0.6, 0], scale: 1 },
      { url: "/images/ethereal/ethflo2.jpg", position: [3.5, -0.4, 0], scale: 1 },
      { url: "/images/ethereal/ethflo3.jpg", position: [1.5, 0, 0], scale: 1 },
      { url: "/images/ethereal/ethflo4.jpg", position: [-1, -1, 0], scale: 1 },
      { url: "/images/ethereal/ethflo5.png", position: [2.5, -1.7, 0], scale: 1 },
      { url: "/images/ethereal/ethflo6.jpg", position: [-3.5, -1, 0], scale: 1 },
      { url: "/images/ethereal/ethflo7.png", position: [0.7, 1.8, 0], scale: 1 },
    ],
  },
  {
    name: "asci",
    photos: [
      { url: "/images/asci/asciflo1.jpg", position: [-1.8, 0.6, 0], scale: 1 },
      { url: "/images/asci/asciflo2.jpg", position: [3.5, -0.4, 0], scale: 1 },
      { url: "/images/asci/asciflo3.jpg", position: [1.5, 0, 0], scale: 1 },
      { url: "/images/asci/asciflo4.jpg", position: [-1, -1, 0], scale: 1 },
      { url: "/images/asci/asciflo7.jpg", position: [2.5, -1.7, 0], scale: 1 },
      { url: "/images/asci/asciflo5.jpg", position: [-3.5, -1, 0], scale: 1 },
      { url: "/images/asci/asciflo6.jpg", position: [0.7, 1.8, 0], scale: 1 },
    ],
  },
]

// Distance (unités 3D) parcourue par un thème qui sort / entre dans l'écran
const THEME_SLIDE_DISTANCE = 12
// Écart entre les photos quand elles sont en ligne (poing fermé)
const SLIDER_SPACING = 1.35

function Photo({
  url,
  position,
  scale = 1.5,
  rotationY = 0,
  targetPosition,
}: PhotoSpec & { targetPosition: [number, number, number] }) {
  const imgRef = useRef<THREE.Mesh>(null!)
  const groupRef = useRef<THREE.Group>(null!)
  const base = useRef<number>(scale)
  const [hovered, setHovered] = React.useState(false)
  // position de départ figée au montage = cible du moment : un thème qui arrive
  // après un swipe (photos en ligne) apparaît directement en ligne
  const [initialPosition] = useState(() => targetPosition)

  useFrame((_, dt) => {
    // 1) hover scale (sur l'image)
    if (imgRef.current) {
      const s = imgRef.current.scale
      const goal = base.current * (hovered ? 1.06 : 1.0)
      const next = s.x + (goal - s.x) * Math.min(1, dt * 6)
      s.set(next, next, 1)
    }

    // 2) déplacement doux vers targetPosition (sur le group)
    if (groupRef.current) {
      const cur = groupRef.current.position
      const goal = new THREE.Vector3(...targetPosition)
      // lerp exponentiel stable
      const t = 1 - Math.exp(-dt * 6)
      cur.lerp(goal, t)

      // petit flottement léger (optionnel) basé sur la position d'origine
      groupRef.current.position.y +=
        Math.sin(Date.now() * 0.001 + position[0]) * 0.0008
    }
  })

  return (
    <group ref={groupRef} position={initialPosition} rotation={[0, rotationY, 0]}>
      <DreiImage
        ref={imgRef as never}
        url={url}
        transparent
        toneMapped
        scale={scale}
        onPointerOver={(e) => {
          e.stopPropagation()
          setHovered(true)
          document.body.style.cursor = "pointer"
        }}
        onPointerOut={() => {
          setHovered(false)
          document.body.style.cursor = "auto"
        }}
      />
    </group>
  )
}

function ZoomOnDrag({ zoomFactor = 0.92 }: { zoomFactor?: number }) {
  const { camera } = useThree()
  const baseZ = useRef(camera.position.z)
  const [active, setActive] = useState(false)

  useEffect(() => {
    const onDown = () => setActive(true)
    const onUp = () => setActive(false)
    window.addEventListener("pointerdown", onDown)
    window.addEventListener("pointerup", onUp)
    return () => {
      window.removeEventListener("pointerdown", onDown)
      window.removeEventListener("pointerup", onUp)
    }
  }, [])

  useFrame((_, dt) => {
    const goalZ = active ? baseZ.current * zoomFactor : baseZ.current
    camera.position.z += (goalZ - camera.position.z) * Math.min(1, dt * 5)
  })

  return null
}

// Un thème affiché : il entre par la droite, et sort par la gauche quand on swipe
function ThemeGroup({
  theme,
  enterFromRight,
  leaving,
  onLeft,
  layoutMode,
  sliderOffsetX,
}: {
  theme: Theme
  enterFromRight: boolean
  leaving: boolean
  onLeft: () => void
  layoutMode: "scatter" | "slider"
  sliderOffsetX: number
}) {
  const groupRef = useRef<THREE.Group>(null!)
  const leftRef = useRef(false)
  // position de départ figée au montage (hors écran à droite pour un nouveau thème)
  const [initialPosition] = useState<[number, number, number]>(() => [
    enterFromRight ? THEME_SLIDE_DISTANCE : 0,
    0,
    0,
  ])

  useFrame((_, dt) => {
    const pos = groupRef.current.position
    const goalX = leaving ? -THEME_SLIDE_DISTANCE : 0
    pos.x += (goalX - pos.x) * (1 - Math.exp(-dt * 4))

    // une fois hors écran, on prévient le parent pour qu'il le retire
    if (leaving && !leftRef.current && Math.abs(goalX - pos.x) < 0.5) {
      leftRef.current = true
      onLeft()
    }
  })

  const n = theme.photos.length

  return (
    <group ref={groupRef} position={initialPosition}>
      {theme.photos.map((p, i) => {
        // poing fermé => en ligne (mêmes Y/Z, X répartis), sinon => dispersées
        const target: [number, number, number] =
          layoutMode === "slider"
            ? [(i - (n - 1) / 2) * SLIDER_SPACING + sliderOffsetX, 0, 0]
            : p.position

        return <Photo key={p.url} {...p} targetPosition={target} />
      })}
    </group>
  )
}

// Après un swipe : recentre doucement la caméra sur le nouveau thème
function RecenterOnThemeChange({
  trigger,
  controlsRef,
}: {
  trigger: number
  controlsRef: React.RefObject<OrbitControlsImpl | null>
}) {
  const recenterUntilRef = useRef(0)

  useEffect(() => {
    if (trigger > 0) recenterUntilRef.current = performance.now() + 900
  }, [trigger])

  useFrame((state, dt) => {
    if (performance.now() > recenterUntilRef.current) return

    const t = 1 - Math.exp(-dt * 6)
    const cam = state.camera
    cam.position.x -= cam.position.x * t
    cam.position.y -= cam.position.y * t

    const controls = controlsRef.current
    if (controls) {
      controls.target.x -= controls.target.x * t
      controls.target.y -= controls.target.y * t
      controls.update()
    }
  })

  return null
}

type Slide = { key: number; themeIndex: number }

export default function PhotoScene() {
  const controlsRef = useRef<OrbitControlsImpl | null>(null)
  const [handEnabled, setHandEnabled] = useState(false)
  // pop-up d'aide : s'ouvre à chaque activation de hands controls
  const [showHelp, setShowHelp] = useState(false)
  const closeHelp = React.useCallback(() => setShowHelp(false), [])
  const toggleHands = () => {
    const next = !handEnabled
    setHandEnabled(next)
    setShowHelp(next)
  }
  const [layoutMode, setLayoutMode] = useState<"scatter" | "slider">("scatter")
  const [sliderOffsetX, setSliderOffsetX] = useState(0)
  const handleFistChange = React.useCallback((isFist: boolean) => {
    setLayoutMode(isFist ? "slider" : "scatter")
  }, [])

  const handleSlider = React.useCallback((x: number) => {
    setSliderOffsetX(x)
  }, [])

  // thème affiché + thème en train de sortir (pendant la transition)
  const [slides, setSlides] = useState<{
    current: Slide
    leaving: Slide | null
  }>({ current: { key: 0, themeIndex: 0 }, leaving: null })

  // swipe droite -> gauche : le thème actuel sort à gauche, le suivant entre par la droite.
  // Les photos passent toujours en ligne : le nouveau thème arrive forcément en ligne.
  // (Le poing n'est signalé qu'à ses changements : une main restée ouverte après le swipe
  // ne les redisperse pas, il faut fermer puis rouvrir la main.)
  const handleSwipeLeft = React.useCallback(() => {
    setLayoutMode("slider")
    setSlides((s) => ({
      current: {
        key: s.current.key + 1,
        themeIndex: (s.current.themeIndex + 1) % themes.length,
      },
      leaving: s.current,
    }))
  }, [])

  const handleThemeLeft = React.useCallback((key: number) => {
    setSlides((s) => (s.leaving?.key === key ? { ...s, leaving: null } : s))
  }, [])

  // précharge les images de tous les thèmes pour que le swipe soit instantané
  useEffect(() => {
    themes.forEach((t) => useTexture.preload(t.photos.map((p) => p.url)))
  }, [])

  console.log(layoutMode)
  return (
    // mobile : hauteur fixe (pour garder de la place pour scroller au doigt hors du canvas)
    // desktop : prend toute la place restante de la section (flex-1)
    <div className="relative w-full h-[60svh] flex flex-col  items-center md:h-auto md:flex-1 md:min-h-0">
      {/* aria-pressed : l'aura reste intense tant que hands controls est on */}
      <button
        className="btn-aura w-40 px-4! whitespace-nowrap shrink-0 z-10  mb-6 text-sm"
        aria-pressed={handEnabled}
        onClick={toggleHands}
      >
        {handEnabled ? "hands controls off" : "hands controls on"}
      </button>

      {/* aide : explique les gestes (poing, main ouverte, swipe) */}
      <HandControlsHelp open={showHelp} onClose={closeHelp} />

      {/* aperçu webcam fixé en bas à droite de l'écran : portrait 9:16 en mobile
          (caméra frontale tenue verticalement), paysage 16:9 en desktop.
          Masqué tant que hands controls est off (l'élément reste dans la page :
          HandControls le retrouve via son id) */}
      <div
        className={`fixed bottom-4 right-4 z-50 rounded-lg overflow-hidden shadow-lg border border-white/20 md:bottom-6 md:right-6 ${
          handEnabled ? "" : "hidden"
        }`}
      >
        {/* en miroir (comme une visio) : la main va dans le même sens à l'écran et en vrai */}
        <video
          id="hand-preview"
          style={{ transform: "scaleX(-1)" }}
          className="block w-[5.5rem] aspect-[9/16] object-cover opacity-90 md:w-44 md:aspect-video"
          autoPlay
          muted
          playsInline
        />
      </div>

      {/* le canvas prend la hauteur restante sous le bouton (avant : 100% + bouton => débordait) */}
      <Canvas
        className="flex-1 min-h-0"
        camera={{ position: [0, 0, 5], fov: 50 }}
        dpr={[1, 2]}
      >
        <ambientLight intensity={0.9} />
        <directionalLight position={[3, 3, 3]} intensity={0.6} />

        {[slides.leaving, slides.current].map(
          (slide) =>
            slide && (
              <Suspense key={slide.key} fallback={null}>
                <ThemeGroup
                  theme={themes[slide.themeIndex]}
                  enterFromRight={slide.key > 0}
                  leaving={slide !== slides.current}
                  onLeft={() => handleThemeLeft(slide.key)}
                  layoutMode={layoutMode}
                  sliderOffsetX={sliderOffsetX}
                />
              </Suspense>
            ),
        )}

        <RecenterOnThemeChange
          trigger={slides.current.key}
          controlsRef={controlsRef}
        />

        <OrbitControls
          ref={controlsRef}
          enableDamping
          enableZoom={false}
          dampingFactor={0.08}
          mouseButtons={{
            LEFT: THREE.MOUSE.PAN,
            MIDDLE: THREE.MOUSE.DOLLY,
            RIGHT: THREE.MOUSE.ROTATE,
          }}
          touches={{ ONE: THREE.TOUCH.PAN, TWO: THREE.TOUCH.DOLLY_PAN }}
          enableRotate={false}
          screenSpacePanning
          minDistance={2}
          maxDistance={9}
          target={[0, 0, 0]}
        />

        <HandControls
          enabled={handEnabled}
          controlsRef={controlsRef}
          onFistChange={handleFistChange}
          onSliderOffset={handleSlider}
          onSwipeLeft={handleSwipeLeft}
        />

        <ZoomOnDrag zoomFactor={0.92} />
        <Environment preset="city" />
      </Canvas>
    </div>
  )
}
