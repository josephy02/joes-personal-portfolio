/* eslint-disable @next/next/no-img-element */

// The organization's logo on a soft gradient. Used on cards and inside the articles.
const tiles: Record<string, { background: string; logos: { src: string; className: string }[] }> = {
  "t-mobile": {
    background:
      "radial-gradient(60% 90% at 12% 8%, #FF9CCB 0%, transparent 70%), radial-gradient(60% 90% at 92% 95%, #6B0A4A 0%, transparent 75%), #E20074",
    logos: [{ src: "/logos/t-mobile.svg", className: "w-[11%]" }],
  },
  "sk-hynix": {
    background:
      "radial-gradient(60% 90% at 88% 5%, #CDBBF0 0%, transparent 70%), radial-gradient(70% 90% at 5% 100%, #F6A56B 0%, transparent 70%), #FDEBD8",
    logos: [{ src: "/logos/sk-hynix.svg", className: "w-[30%]" }],
  },
  "stealth-startup": {
    background:
      "radial-gradient(60% 90% at 10% 5%, #CFE3B4 0%, transparent 70%), radial-gradient(70% 90% at 95% 100%, #17423C 0%, transparent 75%), #5A9A89",
    logos: [],
  },
  "university-of-washington": {
    background:
      "radial-gradient(60% 90% at 12% 5%, #A895DE 0%, transparent 70%), radial-gradient(70% 90% at 95% 100%, #1E0F45 0%, transparent 75%), #4B2E83",
    logos: [{ src: "/logos/uw.png", className: "w-[20%]" }],
  },
  hardperf: {
    background:
      "radial-gradient(60% 90% at 88% 5%, #FFC48A 0%, transparent 70%), radial-gradient(70% 90% at 5% 100%, #3A1420 0%, transparent 75%), #C2512F",
    logos: [],
  },
  vetted: {
    background:
      "radial-gradient(60% 90% at 12% 5%, #A9A7FF 0%, transparent 65%), radial-gradient(70% 90% at 95% 100%, #14124A 0%, transparent 75%), #4442C4",
    logos: [
      { src: "/logos/exa.svg", className: "w-[17%]" },
      { src: "/logos/baselayer.svg", className: "w-[26%]" },
    ],
  },
}

export function LogoTile({ slug, name, className = "" }: { slug: string; name: string; className?: string }) {
  const tile = tiles[slug]
  return (
    <div
      className={`flex items-center justify-center gap-[7%] overflow-hidden rounded-[3px] ${className}`}
      style={{ background: tile?.background }}
      aria-hidden
    >
      {tile?.logos.length ? (
        tile.logos.map((l) => <img key={l.src} src={l.src} alt="" className={l.className} />)
      ) : (
        <span className="px-6 text-center font-serif text-3xl text-white md:text-5xl">{name}</span>
      )}
    </div>
  )
}
