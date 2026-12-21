"use client"

import Link from "next/link"

import { useEffect, useState } from "react"

import ParticleEarth from "./components/3d/Earth/ParticleEarth"
import PhotoScene from "./components/3d/PhotoScene"
import ClothImage from "./components/3d/ClothImage/ClothImage"
import BlurText from "./components/ui/Blurry/BlurText"
import { SplitText } from "./components/ui/SplitText/SplitText"

export default function Home() {
  const [scrollY, setScrollY] = useState(0)

  // écoute du scroll de la page
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }
    window.addEventListener("scroll", handleScroll)
    handleScroll() // init

    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <>
      <div className="mx-auto  flex flex-col items-center justify-center font-sans">
        {/* ANCIENNE HERO SECTION (4rt digital gallery) : désactivée pour l'instant */}
        {/* <section className="w-4/5 h-screen  flex flex-col items-center justify-center">
          <div className="w-full flex flex-row justify-around">
            <span className="text-white font-bold italic"> [SHOW] </span>
            <span className="text-white font-bold italic"> [YOUR] </span>
            <span className="text-white font-bold italic"> [ART] </span>
          </div>

          <div className="pointer-events-none absolute inset-0">
            <div
              className="absolute -bottom-40 left-1/2 -translate-x-1/2 
                    h-[70vh] w-[90vw] 
                    rounded-full 
                    bg-[#95A3FF] 
                    opacity-60 
                    blur-[160px]"
            />
          </div>

          <div className="pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-overlay grain" />

          <div className="flex flex-col mt-10 items-center justify-center ">
            <BlurText
              text="4rt digital "
              delay={150}
              animateBy="words"
              direction="top"
              className="italic text-white text-5xl font-sans text-center"
            />
            <BlurText
              text="gallery "
              delay={150}
              animateBy="words"
              direction="top"
              className="italic text-white text-5xl font-mono "
            />
          </div>
        </section> */}

        {/* HERO SECTION (ex-intro) */}
        {/* Desktop : header + hero = exactement la hauteur de l'écran (svh : barres du navigateur comprises).
            Mobile : le texte tient dans le 1er écran, puis la planète en grand en dessous (comme avant).
            Les tailles de texte en min(…, svh) rétrécissent sur les écrans peu hauts. */}
        <section className="w-full min-h-[calc(100svh-var(--header-h))] flex flex-col items-center justify-between  md:min-h-0 md:h-[calc(100svh-var(--header-h))] md:flex-row">
          {/* colonne texte : alignée à gauche (px-10 = p-10 du header en mobile).
              Desktop : collée en haut de la hero (self-start) + écart à gauche proportionnel à l'écran */}
          <div className="w-full px-10 flex flex-col items-start justify-center md:w-1/2 md:self-start md:pl-[8vw] md:pr-0">
            <SplitText
              // as="h2"
              text="The world is full of artists who need to be seen."
              className="my-[min(2rem,3svh)] text-white font-bold tracking-tight leading-none text-[length:min(5.5rem,11vw,9svh)]"
            />
            {/* Content + CTA */}
            <div className="w-full max-w-[30rem] flex flex-col items-start font-sans mt-[min(1.5rem,2svh)]">
              <p className="font-sans text-white leading-snug text-[length:min(1.25rem,4.2vw,2.5svh)]">
                {" "}
                4rt digital&apos;s aim is to give{" "}
                <span className="font-bold italic">
                  visibility
                </span>{" "}
                for artists. Allowing them to share their artworks about a same
                topic in a collective 3D canvas that mixes different styles.{" "}
                <br /> A rotation of artists, artworks and topics is made
                monthly.
              </p>
              <span className="mt-2 text-white left-0 leading-snug text-[length:min(1.25rem,4.2vw,2.5svh)]">
                {" "}
                [ discover new styles, new artworks ] <br /> [ from talented
                artist all around the world ]
              </span>

              {/* même style que le bouton "hands controls" (min-w-40 au lieu de w-40) */}
              <Link
                href="#artworks"
                className="btn-aura mt-4 min-w-40 px-4! whitespace-nowrap text-sm"
              >
                <BlurText
                  text="discover artworks"
                  delay={150}
                  animateBy="words"
                  direction="top"
                  className="justify-center font-sans"
                />
              </Link>
            </div>
          </div>
          {/* Gradient here */}
          {/* accroché au bas de l'écran (= bas de la hero) : la moitié haute du halo
              reste visible quelle que soit la hauteur de l'écran (avant : -bottom-280) */}
          <div className="pointer-events-none absolute inset-0">
            <div
              className="absolute -bottom-[35vh] left-1/2 -translate-x-1/2
                    h-[70vh] w-[40vw] 
                    rounded-full 
                    bg-[#95A3FF] 
                    opacity-40 
                    blur-[160px]"
            />
          </div>

          <div className="pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-overlay grain" />
          {/* la Terre : en mobile, un écran entier sous le texte (planète en grand, comme avant) ;
              en desktop, la moitié droite de la hero */}
          <div className="w-full h-screen shrink-0 min-w-0 md:shrink md:w-1/2 md:h-full">
            <ParticleEarth />
          </div>

          
        </section>

        {/* EARTH SECTION */}
        {/* <section className="w-full min-h-screen ">
          <div className="pointer-events-none absolute inset-0">
            <div
              className="absolute -bottom-380 left-1/2 -translate-x-1/2 
                    h-[70vh] w-[90vw] 
                    rounded-full 
                    bg-[#95A3FF] 
                    opacity-60 
                    blur-[160px]"
            />
          </div>

          <div className="pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-overlay grain" />
          <div className="w-full h-screen">
            <ParticleEarth />
          </div>
        </section> */}

        {/* cube */}
        {/* <div className="w-4/5 h-screen flex flex-col items-center justify-center">
         
          <Canvas className="w-full h-screen" camera={{ position: [2, 2, 2] }}>
            <ambientLight intensity={1} />
            <directionalLight position={[5, 5, 5]} />
            <PhotoCube />
            <OrbitControls enableZoom={false} />
          </Canvas>
        </div> */}

        {/* EXPLORE 3D */}
        {/* exactement la hauteur de l'écran : titre + bouton + canvas visibles d'un coup
            (la scène 3D prend la place restante, cf. PhotoScene) */}
        <section
          id="artworks"
          className="mx-auto mt-16 w-full cursor-pointer h-svh flex flex-col items-center justify-center "
        >
          <div className="flex flex-row items-center m-2 justify-center z-1 pb-10">
            <BlurText
              text="explore "
              delay={150}
              animateBy="words"
              direction="top"
              className="italic text-white text-5xl font-sans text-center"
            />
            <BlurText
              text="artworks "
              delay={150}
              animateBy="words"
              direction="top"
              className="italic text-white text-5xl font-mono "
            />
          </div>

          <PhotoScene />
        </section>

        {/* CONTACT */}
        <section
          id="contact"
          className="w-full min-h-screen mx-auto flex flex-col items-left justify-center"
        >
          <SplitText
            // as="h2"
            text=" Want to be part of it ?"
            className="m-8 text-white font-bold tracking-tight text-6xl"
          />
          <div className="w-full flex flex-col items-center ">
            <ClothImage url="/images/flowers/sflower6.jpg" />
          </div>

          <div className="flex flex-col justify-center p-10 text-white">
            <p>01 PRESENT YOURSELF</p>
            <p>02 TELL ME MORE ABOUT YOUR ART STYLE</p>
            <p>03 SHARE YOUR ARTWORK</p>
            <Link className="underline " href="mailto:ngy.amelie@gmail.com">
              <p>CONTACT ME AT NGY.AMELIE@GMAIL.COM</p>
            </Link>
          </div>

          {/* CTA CONTACT */}
          <div className="w-full flex flex-row justify-center mt-10 ">
            {/* même style que le bouton "hands controls" (min-w-40 au lieu de w-40) */}
            <Link
              href="mailto:ngy.amelie@gmail.com"
              className="btn-aura min-w-40 px-4! whitespace-nowrap text-sm"
            >
              <BlurText
                text="apply to join the digital gallery"
                delay={150}
                animateBy="words"
                direction="top"
                className="justify-center font-sans"
              />
            </Link>
          </div>
        </section>
      </div>
    </>
  )
}
