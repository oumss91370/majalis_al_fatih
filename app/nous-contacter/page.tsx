import type { Metadata } from 'next'
import SectionTitle from '@/components/ui/SectionTitle'
import ContactForm from '@/components/ui/ContactForm'

export const metadata: Metadata = {
  title: 'Nous contacter',
  description: 'Contactez Majlis al-Fatih pour toute question sur nos cours islamiques, suggestions ou demandes de renseignements.',
  openGraph: {
    title: 'Nous contacter — Majlis al-Fatih',
    description: 'Contactez-nous pour toute question sur nos cours ou suggestions.',
    url: 'https://majlisalfatih.com/nous-contacter',
  },
  alternates: { canonical: 'https://majlisalfatih.com/nous-contacter' },
}

export default function NousContacterPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <SectionTitle title="Nous contacter" />

      <div className="mb-8 text-[#4f4f4e] space-y-3">
        <p>
          Vous avez des questions sur nos cours ? Des suggestions ? Vous souhaitez rejoindre nos
          effectifs ? Vous avez trouvé des erreurs sur le site ? Pour toute demande, nous vous
          prions de bien vouloir remplir ce formulaire.
        </p>
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-sm text-amber-800">
          <strong>Attention :</strong> Il n&rsquo;est pas possible de poser une question en lien avec votre
          pratique quotidienne via ce formulaire. Si vous avez une question de cet ordre, nous vous
          invitons à la poser dans{' '}
          <a href="/services/qr-malikiyyah" className="text-accent font-semibold hover:underline">
            Q&amp;R Malikiyyah
          </a>.
        </div>
      </div>

      <ContactForm />
    </div>
  )
}
