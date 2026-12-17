"use client";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Track } from "./types/types";
import useModifierKey from "./components/ModifierKey";
import { isMobile } from "react-device-detect";
import { GrLinkedin } from "react-icons/gr";
import { FaGithub, FaXTwitter, FaSpotify } from "react-icons/fa6";
import { FiCopy } from "react-icons/fi";
import uw from "./assets/uw.png";
import mercorLogo from "./assets/mercor.png";
import alephLogo from "./assets/aleph.png";
import mastraLogo from "./assets/mastra.png";
import fu from "./assets/fu.png"

// years since march 1 2007
const age = () =>
  ((Date.now() - Date.UTC(2007, 2, 1, 8)) / 31556952000).toFixed(10);

function Age() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let frame: number;
    const tick = () => {
      if (ref.current) ref.current.textContent = age();
      frame = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <span
      ref={ref}
      className="font-mono tabular-nums text-xs"
      suppressHydrationWarning
    >
      {age()}
    </span>
  );
}

export type Pin = { lat: number; lng: number; image: string; url: string };

// fallback if the places api fails
const DEFAULT_PIN: Pin = {
  lat: 38.1709568,
  lng: 73.9668836,
  image:
    "https://pub-d4bc71d574564e3ab183dcd4c7c087fd.r2.dev/tajikistan/69681e80-7b61-49b4-9a81-ef0974ea1486.webp",
  url: "https://places.jame.li/fdc3070c",
};

// \u00a0: html collapses normal spaces
const formatCoord = ({ lat, lng }: Pin) =>
  `${Math.abs(lat).toFixed(4)}° ${lat >= 0 ? "n" : "s"}\u00a0\u00a0\u00a0${Math.abs(lng).toFixed(4)}° ${lng >= 0 ? "e" : "w"}`;

export default function Home({
  recent,
  place,
}: {
  recent?: Track;
  place?: Pin;
}) {
  const pin = place ?? DEFAULT_PIN;
  const [isMac, setIsMac] = useState(true);
  const isModifierPressed = useModifierKey(); // for opacity of button
  const [copied, setCopied] = useState(false);

  const [mobile, setMobile] = useState(false);
  useEffect(() => setMobile(isMobile), []);

  const copyEmail = async () => {
    await navigator.clipboard.writeText("james.siyuan.li@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  useEffect(() => {
    const isMac =
      navigator.platform.toLowerCase().includes("mac") ||
      navigator.userAgent.toLowerCase().includes("mac");
    setIsMac(isMac);

    const handlePaletteOpened = () => {
      console.log("Palette opened!");
    };

    window.addEventListener("command-palette-opened", handlePaletteOpened);
    return () =>
      window.removeEventListener("command-palette-opened", handlePaletteOpened);
  }, []);

  const openCommandPalette = () => {
    window.dispatchEvent(new CustomEvent("open-command-palette"));
  };

  return (
    <>
      <div className="relative content inset-0 overflow-x-hidden home animate-fade-in-up">
        <div className="min-w-screen lg:max-h-screen lg:h-screen w-auto text-darkBeige2 font-playfair overflow-x-hidden lg:overflow-y-hidden pb-1 lg:pb-0">
          <div className="flex lg:flex-row flex-col w-full lg:h-full">
            {/* side section */}
            <div className="lg:w-2/3 w-full ml-0 flex flex-col">
              {/* top section */}
              <div className="relative flex flex-row bg-midBeige1 rounded-lg text-darkBeige3 mt-2 mx-2 lg:mx-1 m-1 md:p-5 p-3">
                <div className="relative w-full h-full flex lg:justify-between justify-center">
                  <h1>
                    <span className="font-thin md:text-base text-sm">
                      james siyuan li
                    </span>
                    <span className="pl-1 font-light">李思远</span>
                  </h1>
                  <div className="h-full absolute lg:top-0 right-0 flex items-center gap-1">
                    {!mobile && (
                      <button
                        onClick={openCommandPalette}
                        className="px-4 p-2 hidden sm:flex cursor-pointer items-center gap-1 text-xs bg-darkBeige2 text-midBeige1 rounded-lg hover:bg-darkBeige1 hover:text-lightBeige transition delay-200 duration-200 ease-in-out"
                      >
                        <kbd
                          className={`px-1.5 py-1 rounded bg-darkBeige2/10 text-midBeige flex ${
                            isModifierPressed ? "opacity-40" : "opacity-100"
                          }`}
                        >
                          {isMac ? "⌘" : "ctrl"}
                        </kbd>

                        <span>+</span>
                        <kbd className="px-1.5 py-1 rounded bg-darkBeige2/10 text-midBeige">
                          k
                        </kbd>
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div className="grid grid-flow-row lg:grid-flow-col grid-rows-2 h-auto lg:flex-1 lg:min-h-0 lg:mb-1 content-section space-y-1 lg:space-y-0 lg:px-0 px-1">
                {/* side section */}
                <div className="relative row-span-6 lg:col-span-2 col-span-6 w-auto lg:min-w-[22vw] lg:h-auto md:h-200 h-160 py-3 px-4 bg-midBeige1 m-1 rounded-lg overflow-hidden">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.08)_1px,transparent_1px)] bg-size-[10px_10px] opacity-25 pointer-events-none rounded-lg"></div>
                  <div className="sidediv relative lg:text-xl md:text-2xl text-base h-[97%] flex items-center w-full z-10 whitespace-nowrap">
                    <span className="font-bold absolute top-0 md:left-0 md:translate-x-0 left-1/2 -translate-x-1/2">
                      <span className="flex items-center justify-center gap-2 text-darkBeige3">
                        cs
                        <Image
                          src={uw}
                          width={25}
                          height={25}
                          alt="uw-logo"
                          loading="eager"
                        />
                        uwaterloo
                      </span>
                    </span>
                    <div className="flex flex-col gap-10 z-10 w-full relative">
                      <a
                        href="https://mastra.ai/research"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative block w-full overflow-hidden rounded-xl border border-transparent hover:border-darkBeige3/10 bg-midBeige1/60 backdrop-blur-sm transition-all duration-500 cursor-pointer -mt-5 lg:mt-0"
                      >
                        <div className="relative z-20 flex items-center gap-3 p-3">
                          <Image
                            src={mastraLogo}
                            width={56}
                            height={56}
                            alt="mastra-logo"
                            className="w-14 h-14 rounded-lg ring-1 ring-darkBeige3/20"
                          />
                          <div>
                            <p className="font-semibold text-darkBeige3 lg:text-base md:text-lg text-base">
                              mastra
                            </p>
                            <p className="text-darkBeige1 lg:text-sm md:text-base text-sm">
                              research engineer, harness
                            </p>
                          </div>
                        </div>
                        <div className="absolute inset-0 opacity-0 transition-opacity duration-900 ease-in-out group-hover:opacity-100">
                          <div className="absolute inset-0 bg-linear-to-r from-midBeige1 via-midBeige1/80 to-transparent z-10" />
                        </div>
                      </a>

                      <a
                        href="https://www.getaleph.com/platform/ai/mcp"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative block w-full overflow-hidden rounded-xl border border-transparent hover:border-darkBeige3/10 bg-midBeige1/60 backdrop-blur-sm transition-all duration-500 cursor-pointer -mt-5 lg:mt-0"
                      >
                        <div className="relative z-20 flex items-center gap-3 p-3">
                          <Image
                            src={alephLogo}
                            width={56}
                            height={56}
                            alt="aleph-logo"
                            className="w-14 h-14 rounded-lg ring-1 ring-darkBeige3/20"
                          />
                          <div>
                            <p className="font-semibold text-darkBeige3 lg:text-base md:text-lg text-base">
                              aleph
                            </p>
                            <p className="text-darkBeige1 lg:text-sm md:text-base text-sm">
                              software engineer, mcp
                            </p>
                          </div>
                        </div>
                        <div className="absolute inset-0 opacity-0 transition-opacity duration-900 ease-in-out group-hover:opacity-100">
                          <div className="absolute inset-0 bg-linear-to-r from-midBeige1 via-midBeige1/80 to-transparent z-10" />
                        </div>
                      </a>

                      <a
                        href="https://www.mercor.com/"
                        target="_blank"
                        className="group relative block w-full overflow-hidden rounded-xl border border-transparent hover:border-darkBeige3/10 bg-midBeige1/60 backdrop-blur-sm transition-all duration-500 cursor-pointer"
                      >
                        <div className="relative z-20 flex items-center gap-3 p-3">
                          <Image
                            src={mercorLogo}
                            width={56}
                            height={56}
                            alt="mercor-logo"
                            className="w-14 h-14 rounded-lg ring-1 ring-darkBeige3/20"
                          />
                          <div>
                            <p className="font-semibold text-darkBeige3 lg:text-base md:text-lg text-base">
                              mercor
                            </p>
                            <p className="text-darkBeige1 lg:text-sm md:text-base text-sm">
                              software engineer, agents
                            </p>
                          </div>
                        </div>
                        <div className="absolute inset-0 opacity-0 transition-opacity duration-900 ease-in-out group-hover:opacity-100">
                          <div className="absolute inset-0 bg-linear-to-r from-midBeige1 via-midBeige1/80 to-transparent z-10" />
                        </div>
                      </a>
                    </div>
                  </div>
                </div>

                {/* socials section */}
                <div className="row-span-1 lg:col-span-3 col-span-6 w-auto lg:h-auto h-80 grid grid-cols-3 gap-2 m-1 mb-1">
                    <div className="relative col-span-2 py-3 px-7 rounded-lg bg-darkBeige2 text-lightBeige border-transparent ease-in overflow-hidden">
                      <div
                        aria-hidden
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-144 pointer-events-none opacity-90 z-0"
                        style={{
                          backgroundColor: "#4e4b43BF",
                          backgroundImage: "radial-gradient(circle at center, rgba(220,200,165,0.03) 0.75px, transparent 1.25px)",
                          backgroundSize: "10px 10px",
                          WebkitMaskImage: `url(${fu.src})`,
                          maskImage: `url(${fu.src})`,
                          WebkitMaskSize: "contain",
                          maskSize: "contain",
                          WebkitMaskRepeat: "no-repeat",
                          maskRepeat: "no-repeat",
                          WebkitMaskPosition: "center",
                          maskPosition: "center",
                        }}
                      />
                    </div>

                  {/* socials section */}
                  <div className="relative py-3 px-7 rounded-lg bg-midBeige2 border-2 border-transparent transition delay-200 duration-150 ease-in flex flex-col items-center justify-center lg:gap-5 md:gap-2">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.08)_1px,transparent_1px)] bg-size-[10px_10px] opacity-25 pointer-events-none rounded-lg"></div>
                    <a
                      href="https://www.linkedin.com/in/jamessli/"
                      target="_blank"
                      className="z-10 hover:opacity-50 opacity-70 transition"
                    >
                      <GrLinkedin className="lg:w-[1.75vw] lg:h-[1.75vw] md:w-[4vw] md:h-[4vh] w-[6vw] h-[6vh]" />
                    </a>
                    <a
                      href="https://github.com/jli2007"
                      target="_blank"
                      className="z-10 hover:opacity-50 opacity-70 transition"
                    >
                      <FaGithub className="lg:w-[1.75vw] lg:h-[1.75vw] md:w-[4vw] md:h-[4vh] w-[6vw] h-[6vh]" />
                    </a>
                    <a
                      href="https://x.com/_jamesli"
                      target="_blank"
                      className="z-10 hover:opacity-50 opacity-70 transition"
                    >
                      <FaXTwitter className="lg:w-[1.75vw] lg:h-[1.75vw] md:w-[4vw] md:h-[4vh] w-[6vw] h-[6vh]" />
                    </a>
                  </div>
                </div>

                {/* description section */}
                <div
                  className="description-div relative lg:col-span-3 col-span-6 row-span-1 w-auto h-auto px-6 bg-midBeige1 m-1 mb-1 rounded-lg lg:text-darkBeige2 text-darkBeige3"
                  style={{
                    paddingTop: "clamp(0.75rem, 2vh, 1.25rem)",
                    paddingBottom: "clamp(1rem, 3vh, 2.5rem)",
                  }}
                >
                  <div className="description relative h-auto w-full lg:max-w-sm pb-5 lg:pb-0 flex flex-col z-10 lg:text-sm md:text-lg text-sm">
                    <span className="italic font-bold p-1 md:pb-1 pb-5">
                      software engineer.
                    </span>

                    <div
                      className="descr flex flex-col gap-10 md:gap-[clamp(0.75rem,3vh,1.75rem)] p-1"
                      style={{ marginTop: "clamp(0.25rem, 1vh, 0.5rem)" }}
                    >
                      <h1>
                        i was born and raised in waterloo. i'm product focused,
                        enjoy backend work, and specialize in applied ai and mcp. in my free
                        time i wander street view and play fútbol.
                      </h1>

                      <div className="flex items-center flex-wrap gap-2 min-h-7.5 lg:min-h-[2.15em]">
                        <span>open to ft/internship roles</span>
                        <button
                          type="button"
                          onClick={copyEmail}
                          aria-label="copy email"
                          className="group relative flex items-center gap-1.5 cursor-pointer"
                        >
                          <FiCopy className="w-3.5 h-3.5 shrink-0 transition group-hover:opacity-75" />
                          <span className="transition group-hover:opacity-75">
                            james.siyuan.li@gmail.com
                          </span>
                          <span
                            aria-live="polite"
                            className={`absolute left-full top-1/2 -translate-y-1/2 ml-2 md:left-1/2 md:top-auto md:bottom-full md:-translate-x-1/2 md:translate-y-0 md:ml-0 md:mb-1.5 px-2 py-0.5 rounded-md bg-darkBeige2 text-midBeige1 text-xs font-sans whitespace-nowrap pointer-events-none transition duration-200 ${
                              copied ? "opacity-100" : "opacity-0"
                            }`}
                          >
                            copied
                          </span>
                        </button>
                      </div>

                      <div className="flex items-center flex-wrap gap-2 min-h-7.5 lg:min-h-[2.15em]">
                        <span>i last listened to</span>
                        <a
                          href={recent?.external_urls?.spotify || "#"}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 hover:opacity-75 transition cursor-pointer"
                        >
                          <div className="size-7.5 lg:size-[2.15em] relative shrink-0">
                            {recent?.album?.images?.[0] ? (
                              <Image
                                src={recent.album.images[0].url}
                                alt={recent.name}
                                fill
                                sizes="30px"
                                className="rounded object-cover"
                              />
                            ) : (
                              <div className="size-7.5 lg:size-[2.15em] bg-lightBeige rounded flex items-center justify-center">
                                <FaSpotify className="text-midBeige2" />
                              </div>
                            )}
                          </div>
                          <span className="truncate max-w-40">
                            {recent?.name?.toLowerCase()}
                          </span>
                        </a>
                      </div>

                      <div className="flex items-center flex-wrap gap-2 min-h-7.5 lg:min-h-[2.15em]">
                        <span>place of the day</span>
                        <a
                          href={pin.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 hover:opacity-75 transition cursor-pointer"
                        >
                          <div className="size-7.5 lg:size-[2.15em] relative shrink-0">
                            <Image
                              src={pin.image}
                              alt=""
                              fill
                              sizes="64px"
                              quality={85}
                              className="rounded object-cover"
                            />
                          </div>
                          <span>{formatCoord(pin)}</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* empty section, for now */}
                <div className="relative lg:col-span-1 col-span-6 row-span-4 w-auto lg:h-auto px-5 m-1 mb-1 rounded-lg bg-darkBeige1 text-midBeige1 border-2 border-transparent hidden md:block"></div>

                {/* age section */}
                <div className="lg:col-span-2 col-span-6 row-span-3 w-auto lg:h-auto lg:py-2 md:py-7 py-4 px-5 m-1 rounded-lg bg-midBeige2 bottom-section">
                  <div className="flex items-center justify-center w-full min-h-9">
                    <Age />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
