import type { Metadata } from 'next'
import Image from 'next/image'
import SectionTitle from '@/components/ui/SectionTitle'
import Button from '@/components/ui/Button'
import { getTeacherBySlug } from '@/lib/data/teachers'

export const metadata: Metadata = {
  title: 'Ustadh Abdullah Gallant — Fondateur',
  description: 'Cursus et biographie de Ustadh Abdullah Gallant, fondateur de Majlis al-Fatih. Fiqh malikite, \'aqidah sunnite, grammaire arabe et tasawwuf.',
  openGraph: {
    title: 'Ustadh Abdullah Gallant — Fondateur de Majlis al-Fatih',
    description: 'Cursus et biographie du fondateur de Majlis al-Fatih.',
    url: 'https://majlisalfatih.com/ustadh-abdullah-gallant',
  },
  alternates: { canonical: 'https://majlisalfatih.com/ustadh-abdullah-gallant' },
}

export default function UstadhAbdullahPage() {
  const teacher = getTeacherBySlug('ustadh-abdullah-gallant')!

  const subjects = [
    { label: "Qurʾân & Tajwîd", texts: ['البيقونية', 'التجويد الميسر (برواية ورش)'] },
    {
      label: 'Fiqh malikite',
      texts: [
        'مختصر الأخضري',
        'متن العشماوية',
        'المقدمة العزية',
        'متن ابن عاشر',
        'الرسالة',
        'أسهل المسالك',
        'أقرب المسالك',
        'مختصر خليل',
      ],
    },
    {
      label: "'Aqîdah sunnite",
      texts: [
        'إضاءة البرهان في عقيدة الإيمان',
        'العقيدة الطحاوية',
        'إضاءة الدجنة في اعتقاد أهل السنة',
        'متن أم البراهين',
        'شرح الإمام السنوسي على أم البراهين',
      ],
    },
    {
      label: "Uṣûl al-fiqh",
      texts: ['متن أبي كف مع شرحه إيصال السالك', 'الورقات', 'خلاصة الأصول لسيدي عبد القادر الفاسي'],
    },
    {
      label: 'Grammaire & morphologie',
      texts: ['متن الآجرومية', 'ملحة الإعراب', 'ألفية ابن مالك (الثلث الأول)', 'نزهة الظريف', 'الطرة'],
    },
    {
      label: 'Tasawwuf',
      texts: ['مطهرة القلوب', 'كتاب مبادي التصوف من متن ابن عاشر', 'النصيحة الكافية'],
    },
  ]

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <SectionTitle title="Ustadh Abdullah Gallant" subtitle={teacher.role} />

      <div className="grid md:grid-cols-3 gap-10 mb-12">
        <div className="md:col-span-1">
          <div className="relative h-72 rounded-lg overflow-hidden bg-[#c89361] flex items-center justify-center">
            <Image
              src="/images/logo-majlis-al-fatih.png"
              alt={teacher.name}
              width={200}
              height={200}
              className="w-auto h-48 object-contain"
            />
          </div>
        </div>
        <div className="md:col-span-2 space-y-4 text-[#4f4f4e]">
          <p>{teacher.bio}</p>
          {teacher.extendedBio && <p>{teacher.extendedBio}</p>}
        </div>
      </div>

      {/* Teachers list */}
      <section className="mb-12">
        <h2 className="font-heading text-xl font-bold text-[#3f3f3f] mb-4">Ses enseignants</h2>
        <div className="grid sm:grid-cols-2 gap-2">
          {teacher.teachers?.map((t) => (
            <div key={t} className="flex items-start gap-2 text-sm text-[#4f4f4e]">
              <span className="text-accent mt-0.5">•</span>
              {t}
            </div>
          ))}
        </div>
      </section>

      {/* Texts studied */}
      <section className="mb-10">
        <h2 className="font-heading text-xl font-bold text-[#3f3f3f] mb-6">Textes étudiés</h2>
        <div className="grid sm:grid-cols-2 gap-6">
          {subjects.map((subj) => (
            <div key={subj.label} className="bg-[#f8f8f8] rounded-lg p-5 border border-[#e5e5e5]">
              <h3 className="font-heading font-semibold text-sm text-[#3f3f3f] mb-3 uppercase tracking-wide">
                {subj.label}
              </h3>
              <ul className="space-y-1.5">
                {subj.texts.map((text) => (
                  <li key={text} className="arabic text-sm text-[#4f4f4e]">
                    {text}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <div className="flex flex-wrap gap-4">
        <Button href="/cours">Voir ses cours</Button>
        <Button href="/autres-enseignants" variant="outline">Autres enseignants</Button>
      </div>
    </div>
  )
}
