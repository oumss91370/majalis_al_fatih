import type { Metadata } from 'next'
import SectionTitle from '@/components/ui/SectionTitle'
import Button from '@/components/ui/Button'

export const metadata: Metadata = {
  title: 'Zakat, fidyah et kaffarah — Paiement en ligne',
  description:
    "Liens pour s'acquitter de la zakāt, zakāt al-fiṭr, fidyah, kaffārah et uḍḥiyah selon l'école malikite. Paiement en ligne sécurisé.",
  openGraph: {
    title: 'Zakat, fidyah, kaffarah — Majlis al-Fatih',
    description: "Liens de paiement pour zakat, fidyah et kaffarah selon l'école malikite.",
    url: 'https://majlisalfatih.com/services/zakat-fidyah-kaffarah',
  },
  alternates: { canonical: 'https://majlisalfatih.com/services/zakat-fidyah-kaffarah' },
}

export default function ZakatPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <SectionTitle title="Zakat, fidyah, kaffarah…" />

      {/* Zakat al-mal */}
      <section className="mb-8 border border-[#e5e5e5] rounded-lg p-6">
        <h2 className="font-heading font-bold text-[#3f3f3f] text-xl mb-3">Zakāt al-māl</h2>
        <p className="text-[#4f4f4e] text-sm mb-3">
          Vous ne savez pas où payer votre zakât afin qu&rsquo;elle soit valide selon l&rsquo;école
          malikite ? Nous vous suggérons de l&rsquo;envoyer à la{' '}
          <strong>Mauritania Foundation</strong>, fondée par le feu Shaykh Salek Bin Siddina
          (qu&rsquo;Allah lui fasse miséricorde) et dirigée par son frère, Shaykh Faqih Bin Siddina.
          Votre argent sera distribué à des gens pauvres habitant diverses régions de la Mauritanie.
        </p>
        <p className="text-[#4f4f4e] text-sm mb-4">
          Pour savoir comment calculer votre zakât, quand la payer, et à qui la verser, prenez{' '}
          <a href="/cours/zakaat" className="text-accent font-semibold hover:underline">
            le cours gratuit sur la Zakât
          </a>.
        </p>
        <Button href="https://www.mauritaniafoundation.org/zakat.html" external variant="outline">
          Mauritania Foundation — Payer la Zakāt
        </Button>
      </section>

      {/* Zakat al-fitr / kaffarah / fidyah */}
      <section className="mb-8 border border-[#e5e5e5] rounded-lg p-6">
        <h2 className="font-heading font-bold text-[#3f3f3f] text-xl mb-3">
          Zakāt al-fiṭr, kaffārah et fidyah
        </h2>
        <p className="text-[#4f4f4e] text-sm mb-4">
          Acquittez-vous des obligations suivantes en Mauritanie d&rsquo;une manière valide selon
          l&rsquo;école malikite, par le biais de Shaykh al-Mishrî Ibn al-Hâdŷ de la Mahḍarah de
          Nubbaghiyyah :
        </p>
        <ul className="list-disc list-inside text-sm text-[#4f4f4e] space-y-1 mb-5">
          <li>Zakāt al-fiṭr</li>
          <li>Expiation (kaffārah) de serment</li>
          <li>Expiation (kaffārah) de jeûne</li>
          <li>Compensation (fidyah) de jeûne</li>
          <li>Fidyah / ḥafnah (ḥajj et ʿumrah)</li>
        </ul>
        <Button
          href="https://docs.google.com/forms/d/e/1FAIpQLSfD7zMbskqETOa7zXGUGsZU9cRoZTYof00YFuj7xMkcJBaiZw/viewform?usp=pp_url"
          external
          variant="outline"
          size="sm"
        >
          Kaffārah ou fidyah (formulaire)
        </Button>
      </section>

      {/* Udhiyah */}
      <section className="border border-[#e5e5e5] rounded-lg p-6">
        <h2 className="font-heading font-bold text-[#3f3f3f] text-xl mb-3">
          Sacrifice de l&rsquo;Aïd (Uḍḥiyah)
        </h2>
        <p className="text-[#4f4f4e] text-sm mb-4">
          Il est également possible de vous acquitter de la sunnah du sacrifice de l&rsquo;Aïd
          (uḍḥiyah) via le site de la Mahḍarah de Nubbaghiyyah ou via la Mauritania Foundation.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button href="https://en.mahdara.org/udhiyah-qurbani/" external variant="outline" size="sm">
            Nubbaghiyyah (Uḍḥiyah)
          </Button>
          <Button href="https://www.mauritaniafoundation.org/qurbani.html" external variant="outline" size="sm">
            Mauritania Foundation (Qurbani)
          </Button>
        </div>
      </section>
    </div>
  )
}
