import Reveal from '../ui/Reveal'
import Section from '../ui/Section'
import SectionHeading from '../ui/SectionHeading'
import SocialLinks from '../ui/SocialLinks'
import { tiktok, videos } from '../../data/content'

function Video({ video, featured = false }) {
  return (
    <a
      href={`https://www.youtube.com/watch?v=${video.id}`}
      target="_blank"
      rel="noreferrer noopener"
      className={`group ${featured ? 'block' : 'grid grid-cols-[9rem_1fr] items-center gap-4 sm:grid-cols-[11rem_1fr]'}`}
    >
      <img
        src={video.image}
        alt=""
        width={featured ? 1280 : 480}
        height={featured ? 720 : 270}
        loading="lazy"
        className="h-auto w-full rounded-md border border-white/10 transition-opacity duration-300 group-hover:opacity-85"
      />
      <span className={featured ? 'mt-4 block' : 'block'}>
        <span
          className={`block leading-snug text-slate-200 transition-colors duration-300 group-hover:text-white ${
            featured ? 'font-display text-xl font-semibold' : 'font-medium'
          }`}
        >
          {video.title}
        </span>
        <span className="mt-1 block text-sm text-muted">{video.kind} sur YouTube</span>
      </span>
    </a>
  )
}

export default function Content() {
  const [featured, ...others] = videos

  return (
    <Section id="contenu">
      <SectionHeading
        title="Création de contenu"
        description="Je filme ce que je fais : mon homelab, des montages de PC, l'optimisation de Windows et mes essais avec l'IA."
      />

      <Reveal className="mt-14 grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
        <Video video={featured} featured />
        <ul className="space-y-6">
          {others.map((video) => (
            <li key={video.id}>
              <Video video={video} />
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal className="mt-12 border-t border-white/10 pt-8">
        <SocialLinks labels />
        <p className="mt-4 text-sm text-muted">
          {tiktok.followers.toLocaleString('fr-FR')} abonnés sur TikTok au {tiktok.date}.
        </p>
      </Reveal>
    </Section>
  )
}
