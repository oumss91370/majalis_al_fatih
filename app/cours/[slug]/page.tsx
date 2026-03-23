import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import SectionTitle from '@/components/ui/SectionTitle'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import { getCourseBySlug, getActiveCourses } from '@/lib/data/courses'

export async function generateStaticParams() {
  return getActiveCourses().map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const course = getCourseBySlug(slug)
  if (!course) return {}
  return {
    title: course.title,
    description: course.description,
    openGraph: {
      title: `${course.title} — Majlis al-Fatih`,
      description: course.description,
      url: `https://majlisalfatih.com/cours/${slug}`,
      ...(course.image && { images: [{ url: course.image, width: 400, height: 400, alt: course.title }] }),
    },
    alternates: {
      canonical: `https://majlisalfatih.com/cours/${slug}`,
    },
  }
}

export default async function CourseDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const course = getCourseBySlug(slug)
  if (!course) notFound()

  const isFree = course.price.toLowerCase() === 'gratuit'

  const courseJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: course.title,
    description: course.description,
    provider: {
      '@type': 'EducationalOrganization',
      name: 'Majlis al-Fatih',
      url: 'https://majlisalfatih.com',
    },
    inLanguage: 'fr',
    isAccessibleForFree: isFree,
    ...(course.professor && { instructor: { '@type': 'Person', name: course.professor } }),
    ...(course.image && { image: `https://majlisalfatih.com${course.image}` }),
  }

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: 'https://majlisalfatih.com' },
      { '@type': 'ListItem', position: 2, name: 'Cours', item: 'https://majlisalfatih.com/cours' },
      { '@type': 'ListItem', position: 3, name: course.title, item: `https://majlisalfatih.com/cours/${course.slug}` },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
    <div className="max-w-4xl mx-auto px-4 py-4">
<div className="grid md:grid-cols-3 gap-10">
        {/* Main content */}
        <div className="md:col-span-2">
          <div className="flex flex-wrap gap-2 mb-4">
            <Badge label={course.categoryLabel} category={course.category} />
            <Badge label={course.price} variant="price" />
            <Badge label={`Niveau ${course.level}`} variant="level" />
          </div>

          <h1 className="font-heading text-3xl md:text-4xl font-bold text-[#3f3f3f] mb-2">
            {course.title}
          </h1>

          {course.titleAr && (
            <p className="arabic text-xl text-[#4f4f4e]/80">{course.titleAr}</p>
          )}

          {course.image && (
            <div className="border-2 border-white shadow-md overflow-hidden mb-8 bg-[#c89361] max-w-[260px]">
              <Image
                src={course.image}
                alt={course.title}
                width={400}
                height={400}
                className="w-full aspect-square object-cover group-hover:scale-[1.02] transition-transform duration-300"
              />
            </div>
          )}

          <div className="text-[#4f4f4e] mb-8">
            <p className="text-base">{course.description}</p>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap gap-3">
            {course.actions.telegram && course.telegramLink && (
              <Button href={course.telegramLink} external variant="primary">
                Rejoindre le groupe Telegram
              </Button>
            )}
            {course.actions.registration && course.registrationLink && (
              <Button href={course.registrationLink} external variant="primary">
                S&rsquo;inscrire au cours
              </Button>
            )}
            {course.actions.youtube && course.youtubeLink && (
              <Button href={course.youtubeLink} external variant="primary">
                Voir la playlist YouTube
              </Button>
            )}
            {course.actions.pdf && course.pdfLink && (
              <Button href={course.pdfLink} external variant="outline">
                Télécharger le PDF
              </Button>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <aside className="space-y-4">
          <div className="bg-[#f8f8f8] rounded-lg p-5 border border-[#e5e5e5]">
            <h2 className="font-heading font-semibold text-sm uppercase tracking-wider text-[#3f3f3f] mb-4">
              Détails du cours
            </h2>
            <dl className="space-y-3 text-sm">
              <div>
                <dt className="text-[#888888] font-semibold mb-0.5">Enseignant</dt>
                <dd className="text-[#4f4f4e]">{course.professor}</dd>
              </div>
              <div>
                <dt className="text-[#888888] font-semibold mb-0.5">Niveau</dt>
                <dd className="text-[#4f4f4e]">{course.level}</dd>
              </div>
              {course.lessons && (
                <div>
                  <dt className="text-[#888888] font-semibold mb-0.5">Nombre de leçons</dt>
                  <dd className="text-[#4f4f4e]">{course.lessons}</dd>
                </div>
              )}
              {course.author && (
                <div>
                  <dt className="text-[#888888] font-semibold mb-0.5">Auteur du texte</dt>
                  <dd className="text-[#4f4f4e]">{course.author}</dd>
                </div>
              )}
              <div>
                <dt className="text-[#888888] font-semibold mb-0.5">Prix</dt>
                <dd className={isFree ? 'text-green-600 font-semibold' : 'text-[#4f4f4e] font-semibold'}>
                  {course.price}
                </dd>
              </div>
            </dl>
          </div>

          <div className="bg-accent/5 border border-accent/20 rounded-lg p-5">
            <p className="text-sm text-[#4f4f4e]">
              Des questions sur ce cours ?{' '}
              <a
                href="https://t.me/+ZBL9frEFpvYyNThh"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent font-semibold hover:underline"
              >
                Rejoignez Q&amp;R Malikiyyah
              </a>
            </p>
          </div>
        </aside>
      </div>
    </div>
    </>
  )
}
