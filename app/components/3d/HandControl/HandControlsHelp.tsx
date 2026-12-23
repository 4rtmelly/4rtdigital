"use client"

import { useEffect, useRef, type ReactNode } from "react"
import { AnimatePresence, motion } from "motion/react"

// Pop-up d'aide affichée quand on active hands controls :
// explique brièvement les 3 gestes reconnus par la caméra.

// Icônes au trait, 24×24 (poing et main d'après Lucide, licence ISC)
function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-5"
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

const FistIcon = () => (
  <Icon>
    <path d="M18 11.5V9a2 2 0 0 0-2-2a2 2 0 0 0-2 2v1.4" />
    <path d="M14 10V8a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2" />
    <path d="M10 9.9V9a2 2 0 0 0-2-2a2 2 0 0 0-2 2v5" />
    <path d="M6 14a2 2 0 0 0-2-2a2 2 0 0 0-2 2" />
    <path d="M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-4a8 8 0 0 1-8-8 2 2 0 1 1 4 0" />
  </Icon>
)

const OpenHandIcon = () => (
  <Icon>
    <path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2" />
    <path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2" />
    <path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8" />
    <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
  </Icon>
)

// flèche vers la gauche + traînée : le geste va de droite à gauche
const SwipeIcon = () => (
  <Icon>
    <path d="M8 7l-5 5 5 5" />
    <path d="M3 12h11" />
    <path d="M17 12h1" />
    <path d="M21 12h.01" />
  </Icon>
)

const gestures = [
  { icon: <FistIcon />, gesture: "Close your fist", effect: "the artworks line up" },
  { icon: <OpenHandIcon />, gesture: "Open your hand", effect: "they scatter again" },
  { icon: <SwipeIcon />, gesture: "Swipe from right to left", effect: "a new theme appears" },
]

export function HandControlsHelp({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const okRef = useRef<HTMLButtonElement>(null)

  // à l'ouverture : focus sur "got it" (sans faire défiler la page), Échap pour fermer
  useEffect(() => {
    if (!open) return
    okRef.current?.focus({ preventScroll: true })
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-labelledby="hands-help-title"
          // centrée sous le bouton : pleine largeur - marges en mobile, max 24rem en desktop
          // z-[60] : au-dessus de l'aperçu webcam (z-50), qui peut toucher son coin sur petit mobile
          className="popup-aura absolute inset-x-4 top-[4.5rem] z-[60] mx-auto max-w-sm p-4 font-sans md:p-6"
          initial={{ opacity: 0, y: -8, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8, scale: 0.97 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          // évite que le clic dans la pop-up déclenche le petit zoom du canvas (ZoomOnDrag)
          onPointerDown={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            aria-label="close"
            onClick={onClose}
            className="absolute top-3 right-3 grid size-8 cursor-pointer place-items-center rounded-full text-white/50 transition-colors hover:text-white"
          >
            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>

          <h3 id="hands-help-title" className="text-[1.75rem] italic leading-none text-white md:text-3xl">
            hands <span className="font-mono">controls</span>
          </h3>
          <p className="mt-2 text-sm text-white/55">
            Show your hand to the camera, then:
          </p>

          <ul className="mt-3 flex flex-col gap-2 md:mt-4 md:gap-3">
            {gestures.map(({ icon, gesture, effect }) => (
              <li key={gesture} className="flex items-center gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-full border border-white/20 text-white/90">
                  {icon}
                </span>
                <span className="text-sm leading-snug">
                  <span className="block text-white">{gesture}</span>
                  <span className="block text-white/55">{effect}</span>
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex justify-center md:mt-5">
            <button
              ref={okRef}
              type="button"
              onClick={onClose}
              className="btn-aura w-40 px-4! whitespace-nowrap text-sm"
            >
              got it
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
