import type { Metadata } from 'next'
import SectionTitle from '@/components/ui/SectionTitle'
import Button from '@/components/ui/Button'

export const metadata: Metadata = {
  title: 'Instituts islamiques francophones recommandés',
  description:
    'Liste d\'instituts islamiques francophones recommandés par Majlis al-Fatih pour approfondir vos connaissances en fiqh, \'aqidah et sciences islamiques.',
  openGraph: {
    title: 'Instituts francophones — Majlis al-Fatih',
    description: 'Instituts islamiques francophones recommandés.',
    url: 'https://majlisalfatih.com/instituts-francophones',
  },
  alternates: { canonical: 'https://majlisalfatih.com/instituts-francophones' },
}

const institutes = [
  {
    name: "Institut ʿAsharite",
    description:
      "À l'instar des madâris classiques du monde musulman, l'objectif du Shaykh ʿAbdallâh Penot à travers cet institut est de participer à l'accès des musulmans francophones à l'enseignement traditionnel.",
    link: 'https://institut-asharite.com/',
  },
  {
    name: 'Centre Abou l-Hassan',
    description:
      "Fondé en 2021, le Centre Abou l-Hassan est l'œuvre de modestes étudiants musulmans francophones ayant reçu un enseignement traditionnel sunnite (mālikiyy, ashʿariyy, ṣūfiyy) dans différentes institutions islamiques du monde arabe, notamment en Mauritanie, au Maroc et en Tunisie.",
    link: 'https://aboulhassan.com/',
  },
  {
    name: 'La Mahdara Française',
    description:
      "Suivez les cours selon votre propre rythme et demandez à passer les examens lorsque vous vous sentez prêt. La totalité des modules se présentent sous la forme de vidéos préenregistrées en arabe qui sont sous-titrées en français.",
    link: 'https://fr.mahdara.org/',
  },
]

export default function InstitutsFrancophonesPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <SectionTitle
        title="Instituts francophones"
        subtitle="Instituts islamiques recommandés par Majlis al-Fatih pour approfondir votre enseignement."
      />

      <div className="space-y-6">
        {institutes.map((inst) => (
          <div key={inst.name} className="border border-[#e5e5e5] rounded-lg p-6">
            <h2 className="font-heading font-bold text-[#3f3f3f] text-xl mb-3">{inst.name}</h2>
            <p className="text-[#4f4f4e] text-sm mb-4">{inst.description}</p>
            <Button href={inst.link} external variant="outline" size="sm">
              Consulter le site
            </Button>
          </div>
        ))}
      </div>

      <div className="mt-10 bg-[#f8f8f8] rounded-lg p-6 border border-[#e5e5e5]">
        <p className="text-sm text-[#4f4f4e]">
          Si vous connaissez un institut qui mériterait d&rsquo;être recommandé ici,{' '}
          <a href="/nous-contacter" className="text-accent font-semibold hover:underline">
            contactez-nous
          </a>.
        </p>
      </div>
    </div>
  )
}
