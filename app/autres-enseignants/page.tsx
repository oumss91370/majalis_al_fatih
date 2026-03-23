import type { Metadata } from 'next'
import SectionTitle from '@/components/ui/SectionTitle'
import Button from '@/components/ui/Button'
import { teachers } from '@/lib/data/teachers'

export const metadata: Metadata = {
  title: 'Enseignants recommandés',
  description: "Cursus et biographies des enseignants recommandés par Majlis al-Fatih : fiqh malikite, 'aqidah, grammaire arabe et tasawwuf.",
  openGraph: {
    title: 'Enseignants recommandés — Majlis al-Fatih',
    description: "Cursus et biographies des enseignants recommandés par Majlis al-Fatih.",
    url: 'https://majlisalfatih.com/autres-enseignants',
  },
  alternates: { canonical: 'https://majlisalfatih.com/autres-enseignants' },
}

export default function AutresEnseignantsPage() {
  const others = teachers.filter((t) => !t.isFounder)

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <SectionTitle title="Autres enseignants" />
      <p className="text-[#4f4f4e] mb-10">
        Parce qu&rsquo;il est obligatoire de savoir auprès de qui vous vous apprêtez à prendre la
        science, voici quelques informations au sujet des enseignants dont nous recommandons les
        cours via cette plateforme. Si vous avez la moindre question, nous nous tenons à votre
        disposition via notre{' '}
        <a href="/nous-contacter" className="text-accent hover:underline">formulaire de contact</a>.
      </p>

      <div className="space-y-10">
        {others.map((teacher) => (
          <article key={teacher.slug} className="border border-[#e5e5e5] rounded-lg p-6">
            <div className="mb-3">
              <h2 className="font-heading text-xl font-bold text-[#3f3f3f]">{teacher.name}</h2>
              <p className="text-accent text-sm font-semibold mt-0.5">{teacher.specialization}</p>
            </div>
            <p className="text-[#4f4f4e] text-sm mb-3">{teacher.bio}</p>
            {teacher.extendedBio && (
              <p className="text-[#4f4f4e] text-sm">{teacher.extendedBio}</p>
            )}
            {teacher.subjects && teacher.subjects.length > 0 && (
              <div className="mt-4 pt-4 border-t border-[#e5e5e5]">
                <h3 className="font-heading text-xs font-semibold uppercase tracking-wider text-[#888888] mb-2">
                  Sciences enseignées
                </h3>
                <div className="flex flex-wrap gap-2">
                  {teacher.subjects.map((s) => (
                    <span key={s} className="text-xs bg-[#f8f8f8] border border-[#e5e5e5] text-[#4f4f4e] px-2.5 py-1 rounded-full">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </article>
        ))}
      </div>

      <div className="mt-12">
        <Button href="/nous-contacter" variant="outline">Nous contacter</Button>
      </div>
    </div>
  )
}
