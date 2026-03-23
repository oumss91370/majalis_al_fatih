import Image from 'next/image'
import Link from 'next/link'
import SectionTitle from '@/components/ui/SectionTitle'
import CourseCard from '@/components/ui/CourseCard'
import Button from '@/components/ui/Button'
import NewsCarousel from '@/components/ui/NewsCarousel'
import { getFeaturedCourses } from '@/lib/data/courses'
import { newsItems } from '@/lib/data/news'

export default function HomePage() {
  const featured = getFeaturedCourses().slice(0, 6)

  return (
    <>
      {/* ── Hero ────────────────────────────────────────────────────── */}
      <section className="min-h-[520px] flex items-center justify-center bg-[#c89361]">
        <div className="text-center px-4 max-w-3xl mx-auto py-16">
          <p className="font-heading text-white/80 text-sm uppercase tracking-[0.3em] font-semibold mb-4">
            Institut islamique sunnite francophone
          </p>
          <div className="flex justify-center mb-6">
            <Image
              src="/images/logo-majlis-al-fatih.png"
              alt="Majlis al-Fatih"
              width={420}
              height={420}
              className="w-auto h-64 object-contain"
              priority
            />
          </div>
          <p className="text-white/90 text-lg mb-8">
            Des cours gratuits de fiqh malikite, &#x2018;aqidah sunnite et tasawwuf, en français.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button href="/cours" size="lg">Découvrir nos cours</Button>
            <Button href="/majlis-al-fatih" size="lg" variant="outline" className="!border-white !text-white hover:!bg-white hover:!text-[#c89361]">
              En savoir plus
            </Button>
          </div>
        </div>
      </section>

      {/* ── Actualités ──────────────────────────────────────────────── */}
      <section className="py-16">
        <div className="px-4 max-w-6xl mx-auto">
          <SectionTitle title="Actualités" />
        </div>
        <NewsCarousel items={newsItems} />
      </section>

      {/* ── À propos ─────────────────────────────────────────────────── */}
      <section className="bg-[#f8f8f8] py-16 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="relative h-72 md:h-80 rounded-lg overflow-hidden">
            <Image
              src="/images/founders-182a2.webp"
              alt="Majlis al-Fatih — fondateurs"
              fill
              style={{ objectFit: 'cover' }}
            />
          </div>
          <div>
            <SectionTitle title="À propos de Majlis al-Fatih" />
            <p className="text-[#4f4f4e] mb-4">
              Majlis al-Fatih est une initiative sunnite visant la diffusion du savoir islamique
              traditionnel, principalement en dispensant des cours et en produisant du matériel
              pédagogique.
            </p>
            <p className="text-[#4f4f4e] mb-6">
              L&rsquo;initiative à but non lucratif a été lancée en 2017 par Ustadh Abdullah Gallant.
              L&rsquo;objectif est de rassembler sur une seule et même plateforme les ressources liées
              au savoir dont le musulman a besoin pour pratiquer convenablement sa religion.
            </p>
            <Button href="/majlis-al-fatih" variant="outline">En savoir plus</Button>
          </div>
        </div>
      </section>

      {/* ── Cours vedettes ───────────────────────────────────────────── */}
      <section className="py-16 px-4 max-w-6xl mx-auto">
        <div className="flex items-end justify-between mb-10">
          <SectionTitle title="Nos cours" />
          <Link href="/cours" className="text-accent text-sm font-semibold hover:underline font-heading mb-10">
            Voir tous les cours →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featured.map((course) => (
            <CourseCard key={course.slug} course={course} />
          ))}
        </div>
      </section>

      {/* ── Services ─────────────────────────────────────────────────── */}
      <section className="bg-[#3f3f3f] py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <SectionTitle title="Nos services" light centered />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-4">
            {[
              {
                title: 'Q&R Malikiyyah',
                desc: 'Posez vos questions de fiqh, ʿaqidah et spiritualité dans notre groupe communautaire.',
                href: '/services/qr-malikiyyah',
              },
              {
                title: 'Demander une fatwa',
                desc: "Accès à Ustadh Maxime Frery (mufti malikite) via l'Institut francophone d'iftāʾ.",
                href: '/services/demander-une-fatwa',
              },
              {
                title: 'Zakat & Fidyah',
                desc: "Liens pour s'acquitter de la zakāt, zakāt al-fiṭr, fidyah, kaffārah et uḍḥiyah.",
                href: '/services/zakat-fidyah-kaffarah',
              },
              {
                title: 'Instituts francophones',
                desc: 'Instituts islamiques recommandés par Majlis al-Fatih pour les francophones.',
                href: '/instituts-francophones',
              },
            ].map((s) => (
              <Link
                key={s.href}
                href={s.href}
                className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg p-6 flex flex-col gap-3 transition-colors group"
              >
                <h3 className="font-heading font-semibold text-white text-base group-hover:text-accent transition-colors">
                  {s.title}
                </h3>
                <p className="text-gray-400 text-sm">{s.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
