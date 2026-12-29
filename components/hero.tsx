import Link from "next/link"

/** The headline sits in the sky of the photo. globals.css sizes the hero for phones, tablets and very wide screens. */
export function Hero() {
  return (
    <section className="hero relative -mt-14 overflow-hidden bg-[#2f78cf]">
      <div className="hero-backdrop absolute -inset-16" />
      <div className="hero-frame absolute bottom-0 left-1/2 -translate-x-1/2">
        <picture>
          <source media="(max-width: 767px)" srcSet="/hero-small.jpg" />
          <img
            src="/hero.jpg"
            alt="Kittipat Poonyakariyakorn by a lake in Japan, with Mount Fuji behind"
            width={2200}
            height={1980}
            className="hero-photo h-full w-full object-cover object-[72%_20%] side:object-[50%_4%]"
          />
        </picture>
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-[#0d4391]/70 via-[#1a56a8]/20 via-45% to-transparent to-60%" />
      <div className="absolute inset-0 hidden bg-gradient-to-r from-[#0a2f69]/70 to-transparent to-55% side:block" />
      <div className="page relative pt-24 text-center text-white sm:pt-28 lg:pt-32 side:text-left">
        <h1 className="display">Hi, I’m Kittipat.</h1>
        <p className="mx-auto mt-4 max-w-[30rem] text-xl leading-snug sm:text-2xl sm:leading-snug side:mx-0 side:max-w-[26rem] lg:side:max-w-[30rem]">
          A lead engineer in Bangkok. I develop backend systems, and help the team that builds them with me grow together.
        </p>
        <p className="mt-7 flex flex-wrap justify-center gap-3 side:justify-start">
          <Link href="/about" className="btn bg-white text-[#1d1d1f] hover:bg-white/90">
            More about me
          </Link>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn bg-[#0b2f66]/50 text-white backdrop-blur hover:bg-[#0b2f66]/60"
          >
            Resume
          </a>
        </p>
      </div>
    </section>
  )
}
