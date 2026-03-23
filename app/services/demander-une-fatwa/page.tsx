import type { Metadata } from 'next'
import Image from 'next/image'
import SectionTitle from '@/components/ui/SectionTitle'
import Button from '@/components/ui/Button'

export const metadata: Metadata = {
  title: 'Demander une fatwa — Service IFI',
  description: "Posez votre question à un mufti malikite francophone via l'Institut francophone d'iftāʾ (IFI). Service gratuit de fatwa islamique.",
  openGraph: {
    title: 'Demander une fatwa — Majlis al-Fatih',
    description: "Accès à un mufti malikite francophone via l'IFI.",
    url: 'https://majlisalfatih.com/services/demander-une-fatwa',
  },
  alternates: { canonical: 'https://majlisalfatih.com/services/demander-une-fatwa' },
}

export default function DemanderUneFatwaPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <SectionTitle title="Demander une fatwa" />

      <div className="bg-[#f8f8f8] border border-[#e5e5e5] rounded-lg p-8 mb-8">
        {/* IFI Logo */}
        <div className="mb-5">
          <a
            href="https://institut-francophone-iftaa.com/home"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              src="/images/logo-ifi.png"
              alt="Institut francophone d'iftāʾ (IFI)"
              width={160}
              height={60}
              className="h-14 w-auto object-contain"
            />
          </a>
        </div>

        <h2 className="font-heading font-bold text-[#3f3f3f] text-xl mb-3">
          Institut francophone d&rsquo;iftāʾ (IFI)
        </h2>
        <p className="text-[#4f4f4e] mb-4">
          Demandez une fatwa à <strong>Ustadh Maxime Frery</strong> concernant une situation
          particulière dans laquelle vous vous trouvez.
        </p>
        <p className="text-sm text-[#4f4f4e] mb-6">
          Ustadh Maxime Frery est responsable de donner les fatwas à l&rsquo;Institut francophone
          d&rsquo;iftāʾ (IFI). Il détient des ijâzât de compréhension pour chacun des textes de
          fiqh malikite du cursus classique et une ijâzah d&rsquo;explication des sciences
          religieuses dans leur ensemble.
        </p>
        <Button
          href="https://institut-francophone-iftaa.com/question"
          external
          size="lg"
        >
          Demander une fatwa
        </Button>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-lg p-5 text-sm text-amber-800 mb-8">
        <strong>Avant de demander une fatwa :</strong> Si vous avez une question pratique courante,
        pensez d&rsquo;abord à la poser dans{' '}
        <a href="/services/qr-malikiyyah" className="text-accent font-semibold hover:underline">
          Q&amp;R Malikiyyah
        </a>. Les demandes de fatwa sont réservées aux situations particulières et complexes.
      </div>

      <div>
        <h3 className="font-heading font-semibold text-[#3f3f3f] mb-3">À propos d&rsquo;Ustadh Maxime Frery</h3>
        <p className="text-sm text-[#4f4f4e] mb-2">
          Originaire de France, Ustadh Maxime Frery a un double cursus, traditionnel et universitaire.
          Il a étudié al-Akhdari, ibn ʿAshir, la Risâlah, Mukhtaṣar Khalîl et Tuḥfah al-Ḥukkâm en
          fiqh malikite. Il est diplômé de la formation des imams de l&rsquo;IESH et de l&rsquo;IMED.
        </p>
        <a href="/autres-enseignants" className="text-accent text-sm font-semibold hover:underline">
          Voir sa biographie complète →
        </a>
      </div>
    </div>
  )
}
