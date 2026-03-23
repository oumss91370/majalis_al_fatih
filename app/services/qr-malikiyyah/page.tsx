import type { Metadata } from 'next'
import SectionTitle from '@/components/ui/SectionTitle'
import Button from '@/components/ui/Button'

export const metadata: Metadata = {
  title: 'Q&R Malikiyyah — Questions de fiqh',
  description:
    "Groupe communautaire Telegram pour poser vos questions de fiqh malikite, 'aqidah sunnite et spiritualité islamique. Réponses par des étudiants en science.",
  openGraph: {
    title: 'Q&R Malikiyyah — Majlis al-Fatih',
    description: "Posez vos questions de fiqh malikite et 'aqidah sur Telegram.",
    url: 'https://majlisalfatih.com/services/qr-malikiyyah',
  },
  alternates: { canonical: 'https://majlisalfatih.com/services/qr-malikiyyah' },
}

export default function QRMalikiyyahPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <SectionTitle
        title="Q&R Malikiyyah"
        subtitle="Obtenez une réponse à vos questions religieuses courantes"
      />

      <div className="bg-[#f8f8f8] border border-[#e5e5e5] rounded-lg p-8 mb-8">
        <p className="text-[#4f4f4e] mb-4">
          Q&amp;R Malikiyyah est un groupe mis à disposition de la Ummah. Ce service communautaire
          permet à chacun de poser des questions religieuses qui touchent au quotidien du croyant.
        </p>
        <p className="text-[#4f4f4e] mb-4">
          Vous pouvez y poser des questions pratiques sur la <em>ʿaqidah</em> (croyance), le{' '}
          <em>fiqh</em> (jurisprudence) ou le <em>tasawwuf</em> (spiritualité).
        </p>
        <p className="text-[#4f4f4e] mb-6">
          Sachez d&rsquo;avance que nous n&rsquo;avons pas réponse à toutes les questions. Si vous
          êtes dans une situation concrète et complexe qui nécessite une prise en charge
          particulière, nous ne manquerons pas de vous adresser à un mufti.
        </p>
        <Button href="https://t.me/+ZBL9frEFpvYyNThh" external size="lg">
          Rejoindre le groupe Telegram
        </Button>
      </div>

      <div className="grid sm:grid-cols-3 gap-5 mb-8">
        {[
          {
            icon: (
              <svg className="w-7 h-7 text-accent mx-auto" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
              </svg>
            ),
            label: 'Fiqh malikite',
            desc: "Questions de jurisprudence pratique selon l'école malikite",
          },
          {
            icon: (
              <svg className="w-7 h-7 text-accent mx-auto" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" />
              </svg>
            ),
            label: 'ʿAqidah sunnite',
            desc: "Questions de croyance islamique sunnite (ash'arite / māturidite)",
          },
          {
            icon: (
              <svg className="w-7 h-7 text-accent mx-auto" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
              </svg>
            ),
            label: 'Spiritualité',
            desc: 'Questions de purification intérieure et de tasawwuf',
          },
        ].map((item) => (
          <div key={item.label} className="bg-[#f8f8f8] rounded-lg p-5 border border-[#e5e5e5] text-center">
            <div className="mb-3">{item.icon}</div>
            <h3 className="font-heading font-semibold text-sm text-[#3f3f3f] mb-2">{item.label}</h3>
            <p className="text-xs text-[#4f4f4e]">{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="bg-accent/5 border border-accent/20 rounded-lg p-5">
        <p className="text-sm text-[#4f4f4e]">
          Pour une situation particulière nécessitant une fatwa,{' '}
          <a href="/services/demander-une-fatwa" className="text-accent font-semibold hover:underline">
            consultez l&rsquo;IFI ici
          </a>.
        </p>
      </div>
    </div>
  )
}
