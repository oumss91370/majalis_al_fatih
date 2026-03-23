import type { Metadata } from 'next'
import Image from 'next/image'
import Button from '@/components/ui/Button'
import SectionTitle from '@/components/ui/SectionTitle'

export const metadata: Metadata = {
  title: 'Qui sommes-nous — Majlis al-Fatih',
  description:
    "Majlis al-Fatih est un institut islamique sunnite francophone dédié à la diffusion du savoir islamique traditionnel : fiqh malikite, 'aqidah et tasawwuf.",
  openGraph: {
    title: 'Qui sommes-nous — Majlis al-Fatih',
    description: "Institut islamique sunnite francophone dédié à la diffusion du savoir islamique traditionnel.",
    url: 'https://majlisalfatih.com/majlis-al-fatih',
  },
  alternates: { canonical: 'https://majlisalfatih.com/majlis-al-fatih' },
}

export default function MajlisAlFatihPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <SectionTitle title="Majlis al-Fatih" subtitle="Qui sommes-nous ?" />

      <div className="grid md:grid-cols-2 gap-10 items-start mb-12">
        <div className="prose prose-sm max-w-none text-[#4f4f4e] space-y-4">
          <p>
            Majlis al-Fatih est une initiative sunnite visant la diffusion du savoir islamique
            traditionnel, principalement en dispensant des cours et en produisant du matériel
            pédagogique.
          </p>
          <p>
            L&rsquo;initiative à but non lucratif a été lancée en 2017 par Ustadh Abdullah Gallant,
            qui en supervise toutes les activités.
          </p>
          <p>
            L&rsquo;objectif de ce site web est de rassembler sur une seule et même plateforme les
            ressources liées au savoir dont le musulman a besoin pour pratiquer convenablement sa
            religion, notamment les cours lui permettant d&rsquo;apprendre la science dont
            l&rsquo;acquisition est obligatoire pour tout musulman (farḍ &#x2018;ayn).
          </p>
          <p>
            Majlis al-Fatih ne propose que les cours qui répondent à certains critères
            d&rsquo;exigence concernant la méthodologie et le curriculum des enseignants.
          </p>
        </div>
        <div className="relative h-72 rounded-lg overflow-hidden">
          <Image
            src="/images/founders-182a2.webp"
            alt="Majlis al-Fatih"
            fill
            style={{ objectFit: 'cover' }}
          />
        </div>
      </div>

      {/* Core values */}
      <div className="grid sm:grid-cols-3 gap-6 mb-12">
        {[
          {
            title: 'Savoir traditionnel',
            desc: "Transmission du savoir islamique par des chaînes d'isnâd authentiques remontant au Prophète ﷺ.",
          },
          {
            title: 'Accès gratuit',
            desc: "La quasi-totalité des cours est proposée gratuitement, conformément à la tradition islamique d'enseigner pour l'agrément d'Allah.",
          },
          {
            title: 'En français',
            desc: 'Des ressources de qualité en langue française pour la communauté musulmane francophone.',
          },
        ].map((v) => (
          <div key={v.title} className="bg-[#f8f8f8] rounded-lg p-6 border border-[#e5e5e5]">
            <h3 className="font-heading font-semibold text-[#3f3f3f] mb-2">{v.title}</h3>
            <p className="text-sm text-[#4f4f4e]">{v.desc}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-4">
        <Button href="/ustadh-abdullah-gallant">Le fondateur</Button>
        <Button href="/cours" variant="outline">Voir les cours</Button>
        <Button href="/nous-contacter" variant="outline">Nous contacter</Button>
      </div>
    </div>
  )
}
