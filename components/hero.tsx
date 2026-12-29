import Link from "next/link"

/** The headline sits in the sky of the photo. On tall screens the sky is extended upwards. */
export function Hero() {
  return (
    <section className="relative -mt-14 h-[46rem] max-h-[100svh] min-h-[40rem] overflow-hidden bg-[#2f78cf] sm:h-[52rem]">
      <div className="absolute inset-x-0 bottom-0 h-[68%] md:h-full">
        <picture>
          <source media="(max-width: 767px)" srcSet="/hero-small.jpg" />
          <img
            src="/hero.jpg"
            alt="Kittipat by a lake in Japan, with Mount Fuji behind"
            width={2200}
            height={1980}
            className="hero-photo h-full w-full object-cover object-[72%_20%] md:object-[50%_4%]"
          />
        </picture>
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-[#0d4391]/70 via-[#1a56a8]/20 via-45% to-transparent to-60%" />
      <div className="absolute inset-0 hidden bg-gradient-to-r from-[#0a2f69]/70 to-transparent to-55% md:block" />
      <div className="page relative pt-24 text-center text-white sm:pt-28 md:text-left lg:pt-32">
        <h1 className="display">Hi, I’m Kittipat.</h1>
        <p className="mx-auto mt-4 max-w-[30rem] text-xl leading-snug sm:text-2xl sm:leading-snug md:mx-0">
          A lead engineer in Bangkok. I develop backend systems, and help the team that builds them with me grow together.
        </p>
        <p className="mt-7 flex flex-wrap justify-center gap-3 md:justify-start">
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
