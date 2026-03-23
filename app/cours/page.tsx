import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { getCourseBySlug, type Course } from '@/lib/data/courses'

export const metadata: Metadata = {
  title: 'Cours d\'Islam gratuits en français',
  description:
    'Tous les cours islamiques proposés par Majlis al-Fatih en français : fiqh malikite, \'aqidah sunnite, tasawwuf, convenances, sîrah. Organisés par discipline et par niveau.',
  openGraph: {
    title: 'Cours d\'Islam gratuits en français — Majlis al-Fatih',
    description: 'Fiqh malikite, \'aqidah sunnite, tasawwuf et plus. 21 cours gratuits organisés par niveau.',
    url: 'https://majlisalfatih.com/cours',
  },
  alternates: { canonical: 'https://majlisalfatih.com/cours' },
}

// Agencement identique au site original : discipline → niveaux → cours
const layout = [
  {
    discipline: "'Aqîdah sunnite",
    inline: true,
    levels: [
      { label: 'NIVEAU 0', slugs: ['a-la-decouverte-de-la-foi-musulmane'] },
      { label: 'NIVEAU 1', slugs: ['aqiidah-ahl-al-iimaan'] },
      { label: 'NIVEAU 2', slugs: ['al-khariidah-al-bahiyyah'] },
    ],
  },
  {
    discipline: 'Fiqh malikite',
    levels: [
      {
        label: 'NIVEAU 1',
        slugs: ['akhdari-ashmawiyyah', 'ashmaawiyyah', 'epitre-du-jeune'],
      },
      {
        label: 'NIVEAU 2',
        slugs: [
          'fiqh-de-la-priere',
          'awrah',
          'zakaat',
          'fiqh-des-transactions',
          'alimentation-et-sacrifice',
        ],
      },
      { label: 'NIVEAU 3', slugs: ['fiqh-du-mariage'] },
    ],
  },
  {
    discipline: 'Spiritualité',
    inline: true,
    levels: [
      { label: 'NIVEAU 1', slugs: ['ayyuhal-walad'] },
      { label: 'NIVEAU 3a', slugs: ['minhaaj-al-aabidiin'] },
      { label: 'NIVEAU 3b', slugs: ['al-hikam'] },
    ],
  },
  {
    discipline: 'Convenances',
    levels: [
      { label: 'NIVEAU 1', slugs: ['apprendre-sa-religion'] },
      { label: 'NIVEAU 2', slugs: ['vices-de-la-langue', 'droits-des-parents'] },
    ],
  },
  {
    discipline: 'Le Prophète ﷺ',
    levels: [
      { label: 'NIVEAU 2', slugs: ['shamaail'] },
      { label: 'NIVEAU 3', slugs: ['siirah'] },
    ],
  },
  {
    discipline: 'Arabe',
    levels: [{ label: 'NIVEAU 0', slugs: ['alphabet-arabe'] }],
  },
]

function AfficheCard({ course }: { course: Course }) {
  return (
    <div className="flex flex-col">
      <Link href={`/cours/${course.slug}`} className="group block">
        <div className="border-2 border-white shadow-md overflow-hidden bg-[#c89361]">
          {course.image ? (
            <Image
              src={course.image}
              alt={course.title}
              width={400}
              height={400}
              className="w-full aspect-square object-cover group-hover:scale-[1.02] transition-transform duration-300"
            />
          ) : (
            <div className="w-full aspect-square flex items-center justify-center bg-[#c89361]">
              <span className="font-heading font-bold text-white text-center px-4 text-sm uppercase tracking-wide leading-tight">
                {course.title}
              </span>
            </div>
          )}
        </div>
        {course.status === 'archived' && (
          <div className="text-center mt-1">
            <span className="text-xs text-[#888] italic">Archivé — remplacé par Akhdari + Ashmaawiyyah</span>
          </div>
        )}
        <div className="mt-3">
          <div className="border border-white bg-white text-center text-sm font-medium py-2 text-[#3f3f3f] hover:bg-[#3f3f3f] hover:text-white transition-colors">
            En savoir +
          </div>
        </div>
      </Link>
    </div>
  )
}

export default function CoursPage() {
  return (
    <div className="bg-[#E4C8AEff] min-h-screen">
    <div className="max-w-5xl mx-auto px-4 py-12">

      {/* Page title */}
      <h1 className="font-heading text-3xl font-bold text-center text-[#3f3f3f] mb-3">
        COURS
      </h1>
      <div className="w-12 h-0.5 bg-accent mx-auto mb-8" />

      {/* Intro */}
      <div className="text-[#4f4f4e] mb-4 leading-relaxed">
        <p className="mb-4">
          Majlis al-Fatih ne propose <strong>que</strong> les cours qui répondent à certains
          critères d&rsquo;exigence (méthodologie, curriculum des enseignants) afin de garantir la
          fiabilité du contenu proposé. Nous privilégions également les cours gratuits et facilement
          accessibles lorsque c&rsquo;est possible.
        </p>
        <p>
          Nous sommes en train de passer tout doucement à un système à niveaux (0 à 3), qui sera de
          plus en plus complet au fur et à mesure que nous arriverons à produire ou à dénicher de
          nouveaux cours. En principe, l&rsquo;étudiant devra suivre tous les cours du{' '}
          <strong>niveau 0</strong>, puis tous les cours du <strong>niveau 1</strong>, puis tous ceux
          du <strong>niveau 2</strong>, puis ceux du <strong>niveau 3</strong>. L&rsquo;objectif
          final est de former des musulmans qui détiendront les connaissances nécessaires pour
          remplir leur obligations religieuses, respecter les limites d&rsquo;Allah le Très Haut
          dans leur vie quotidienne et accomplir correctement de nombreuses actions recommandées afin
          de continuer à se rapprocher de Lui.
        </p>
      </div>

      <div className="space-y-12 mt-12">
        {layout.map(({ discipline, levels, inline }) => (
          <section key={discipline}>
            {/* Discipline banner */}
            <div className="bg-[#c89361] text-white text-center py-4 px-6 mb-8 rounded-sm">
              <h2 className="font-heading text-xl font-bold !text-white">{discipline}</h2>
            </div>

            {inline ? (
              /* All levels on one row: label + single card per column */
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                {levels.map(({ label, slugs }) => {
                  const course = getCourseBySlug(slugs[0])
                  if (!course) return null
                  return (
                    <div key={label}>
                      <p className="text-center font-heading font-bold text-sm uppercase tracking-widest text-[#3f3f3f] mb-6">
                        {label}
                      </p>
                      <AfficheCard course={course} />
                    </div>
                  )
                })}
              </div>
            ) : (
              /* Levels stacked vertically */
              <div className="space-y-10">
                {levels.map(({ label, slugs }) => {
                  const courses = slugs
                    .map((s) => getCourseBySlug(s))
                    .filter(Boolean) as Course[]
                  if (courses.length === 0) return null

                  return (
                    <div key={label}>
                      <p className="text-center font-heading font-bold text-sm uppercase tracking-widest text-[#3f3f3f] mb-6">
                        {label}
                      </p>
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                        {courses.map((course) => (
                          <AfficheCard key={course.slug} course={course} />
                        ))}
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </section>
        ))}
      </div>
    </div>
    </div>
  )
}
