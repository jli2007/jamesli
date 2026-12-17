export type WorkType = {
  name: string;
  href: string;
  banner: string;
  desc: string;
  glow?: string;
};

export const isExternal = (href: string) => /^https?:\/\//.test(href);

export const showcaseWork: WorkType[] = [
  {
    name: "aleph",
    href: "https://www.getaleph.com/platform/ai/agent",
    banner: "/work/banners/aleph.png",
    desc: "first engineering intern for fp&a platform",
    glow: "scale-x-[1.7] scale-y-[2.4] blur-lg brightness-60 saturate-150",
  },
  {
    name: "arcki",
    href: "/arcki",
    banner: "/work/banners/arcki.mp4",
    desc: "3d architectural playground for the world",
    glow: "blur-[32px] brightness-110 contrast-125 saturate-200",
  },
  {
    name: "flowboard",
    href: "/flowboard",
    banner: "/work/banners/flowboard.mp4",
    desc: "cursor for video animation, 150+ github stars",
    glow: "blur-[32px] brightness-60 saturate-150",
  },
  {
    name: "phuture",
    href: "/phuture",
    banner: "/work/banners/phuture.mp4",
    desc: "pokémon-go for wildlife",
    glow: "blur-[32px] brightness-[.67] contrast-[1.7] saturate-200",
  },
  {
    name: "guideline",
    href: "/guideline",
    banner: "/work/banners/guideline.png",
    desc: "augmented reality breadboarding guide",
    glow: "blur-[32px] brightness-75 saturate-125",
  },
  {
    name: "neo developer league",
    href: "/neodev",
    banner: "/work/banners/neodev.mp4",
    desc: "raised $12k for non-profit in high school",
    glow: "blur-[32px] brightness-[.67] contrast-[1.7] saturate-200",
  },
];