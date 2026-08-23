import { Link } from 'react-router-dom'
import { HERO } from '../../data/home'
import { PATHS } from '../../router/paths'
import { PlayIcon } from '../common/Icons'

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden rounded-[28px] border border-white/10 bg-[#10131a]">
      <img
        src={HERO.studioImage}
        alt=""
        className="absolute inset-0 size-full object-cover opacity-20"
      />
      <div className="absolute -left-16 -top-24 size-80 rounded-full bg-[#2ee6d6]/30 blur-3xl" />
      <div className="absolute -bottom-24 -right-10 size-96 rounded-full bg-[#e45b52]/28 blur-3xl" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0b0d11]/85 via-[#0b0d11]/45 to-[#e45b52]/20" />

      <div className="relative grid items-center gap-10 px-8 py-12 sm:px-12 lg:grid-cols-[1fr_auto] lg:px-14 lg:py-16">
        <div className="max-w-[540px]">
          <h1 className="text-[40px] leading-[1.08] font-extrabold tracking-[-0.035em] text-white sm:text-[52px]">
            Decode the{' '}
            <span className="bg-gradient-to-r from-[#8ffff4] to-[#1db8ab] bg-clip-text text-transparent">
              Soul of Sound.
            </span>
          </h1>
          <p className="mt-5 max-w-[430px] text-[15px] leading-7 text-zinc-400">
            Join the world&apos;s largest dataset for musical emotion and Navarasa
            theory. Contribute your expertise to advance acoustic intelligence.
          </p>
          <Link
            to={PATHS.profile}
            className="mt-8 inline-flex h-12 items-center gap-2.5 rounded-full bg-gradient-to-r from-[#8ffff4] to-[#1db8ab] px-7 text-[13px] font-extrabold tracking-[0.16em] text-[#062623] shadow-[0_8px_28px_rgba(62,232,216,0.32)] transition hover:brightness-110"
          >
            JOIN IMMERSIO
            <span className="flex size-6 items-center justify-center rounded-full bg-white/85">
              <PlayIcon className="size-2.5 translate-x-px text-[#062623]" />
            </span>
          </Link>
        </div>

        <div className="justify-self-center lg:justify-self-end">
          <div className="hero-disc size-[230px] overflow-hidden rounded-full ring-[6px] ring-white/10 sm:size-[268px]">
            <img
              src={HERO.mixerImage}
              alt="Studio mixing console"
              className="size-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
