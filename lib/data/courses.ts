export type CourseCategory = 'fiqh' | 'aqidah' | 'tasawwuf' | 'sirah' | 'fondamentaux'

export interface Course {
  slug: string
  title: string
  titleAr?: string
  author?: string
  category: CourseCategory
  categoryLabel: string
  level: string
  price: string
  professor: string
  lessons?: string
  description: string
  actions: {
    telegram?: boolean
    pdf?: boolean
    registration?: boolean
    youtube?: boolean
  }
  image?: string
  featured?: boolean
  status: 'active' | 'archived'
  telegramLink?: string
  registrationLink?: string
  pdfLink?: string
  youtubeLink?: string
}

export const courses: Course[] = [
  // ─── FIQH MALIKITE ───────────────────────────────────────────────────────
  {
    slug: 'akhdari-ashmawiyyah',
    title: 'Akhdari + Ashmaawiyyah',
    titleAr: 'مختصر الأخضري + متن العشماوية',
    author: "al-Akhdarî & 'Abd al-Bârî al-'Ashmâwî",
    category: 'fiqh',
    categoryLabel: 'Fiqh malikite',
    level: '1',
    price: 'Gratuit',
    professor: 'Ustadh Saifullah Abû Muhammad',
    description:
      "Cours basé sur l'ouvrage classique d'al-Ashmaawiyyah en fiqh malikite et complété à l'aide du Mukhtasar d'al-Akhdari. Les sujets suivants y sont abordés : les devoirs liés à la croyance, aux sens et au cœur, la pureté rituelle (ablutions, tayammum, menstrues, lochies…), la prière (conditions, obligations, annulatifs…) et le jeûne.",
    actions: { registration: true, pdf: true },
    image: '/images/mukhtasar-al-akhdari.png',
    registrationLink: 'https://ameconscience.org/inscription-jurisprudence-malikite-niveau-1/',
    pdfLink: '/files/al-ashmaawiyyah.pdf',
    featured: true,
    status: 'active',
  },
  {
    slug: 'fiqh-de-la-priere',
    title: 'Fiqh de la purification et de la prière',
    category: 'fiqh',
    categoryLabel: 'Fiqh malikite',
    level: '2',
    price: 'Gratuit',
    professor: 'Ustadh Abdullah Gallant',
    lessons: '77',
    description:
      "Cours sans inscription basé sur plusieurs ouvrages, couvrant de manière approfondie la purification et la prière selon l'école malikite. Il s'agit du niveau final pour ce sujet.",
    actions: { telegram: true },
    image: '/images/affiche-fiqh-purification-et-priere-ecole-malikite.png',
    telegramLink: 'https://t.me/+2btejnq_dORiYzgx',
    featured: true,
    status: 'active',
  },
  {
    slug: 'epitre-du-jeune',
    title: 'Épître du jeune',
    category: 'fiqh',
    categoryLabel: 'Fiqh malikite',
    level: '1',
    price: 'Gratuit',
    professor: 'Yacine Ibn Lotfi',
    lessons: '15',
    description:
      'Cours de fiqh malikite gratuit couvrant les règles du jeûne du mois de Ramadan selon le rite malikite.',
    actions: { telegram: true },
    image: '/images/affiche-epitre-du-jeune-ecole-malik.webp',
    telegramLink: 'https://t.me/+ZBL9frEFpvYyNThh',
    featured: false,
    status: 'active',
  },
  {
    slug: 'fiqh-des-transactions',
    title: 'Fiqh des transactions',
    category: 'fiqh',
    categoryLabel: 'Fiqh malikite',
    level: '2–3',
    price: 'Gratuit',
    professor: 'Ustadh Abdullah Gallant',
    description:
      'Cours de jurisprudence malikite sur les transactions commerciales et financières licites en islam.',
    actions: { telegram: true },
    image: '/images/affiche-fiqh-transactions-financieres-ecole-malikite.png',
    telegramLink: 'https://t.me/+8iJL8V852sUwODhh',
    featured: true,
    status: 'active',
  },
  {
    slug: 'fiqh-du-mariage',
    title: 'Fiqh du mariage',
    category: 'fiqh',
    categoryLabel: 'Fiqh malikite',
    level: '2–3',
    price: 'Gratuit',
    professor: 'Ustadh Abdullah Gallant',
    description:
      "Cours de jurisprudence malikite sur le mariage islamique : conditions, droits et obligations des époux selon l'école malikite.",
    actions: { telegram: true },
    image: '/images/affiche-fiqh-du-mariage-ecole-malikite.png',
    telegramLink: 'https://t.me/+-ZERTPcuYp03MTIx',
    featured: false,
    status: 'active',
  },
  {
    slug: 'zakaat',
    title: 'Zakaat',
    titleAr: 'الزكاة',
    category: 'fiqh',
    categoryLabel: 'Fiqh malikite',
    level: '2',
    price: 'Gratuit',
    professor: 'Ustadh Abdullah Gallant',
    lessons: '8',
    description:
      "Cours basé sur plusieurs ouvrages portant sur la zakât sur l'or, l'argent et les devises, de même que sur la zakât al-fiṭr.",
    actions: { telegram: true },
    image: '/images/fiqh-de-la-zakat-ecole-malikite.png',
    telegramLink: 'https://t.me/+b8G62TOrAFBiZmRk',
    featured: false,
    status: 'active',
  },
  {
    slug: 'awrah',
    title: "'Awrah et interactions sociales",
    titleAr: 'العورة والتفاعلات الاجتماعية',
    category: 'fiqh',
    categoryLabel: 'Fiqh malikite',
    level: '2',
    price: 'Gratuit',
    professor: 'Ustadh Abdullah Gallant',
    lessons: '2',
    description:
      "Mini-cours sans inscription portant sur la 'awrah dans les interactions sociales, les maḥrams, l'isolement avec le sexe opposé et la mixité.",
    actions: { telegram: true },
    image: '/images/affiche-fiqh-awrah-et-interactions-sociales-ecole-malikite.png',
    telegramLink: 'https://t.me/+sSCFRxmq4U41NmI0',
    featured: false,
    status: 'active',
  },
  {
    slug: 'droits-des-parents',
    title: 'Droits des parents',
    author: "Muhammad Mawlûd (az-Zafar bil-Murâd)",
    category: 'fiqh',
    categoryLabel: 'Fiqh malikite',
    level: '2',
    price: 'Gratuit',
    professor: 'Ustadh Abdullah Gallant',
    lessons: '11',
    description:
      "Cours sur les droits des parents, d'abord et avant tout, ainsi que sur les droits des enseignants, des enfants, de la parenté, des invités, des voisins et des musulmans en général.",
    actions: { telegram: true },
    image: '/images/les-droits-des-parents-ecole-malikite.jpg',
    telegramLink: 'https://t.me/+HRHocgbKPXJjZjcx',
    featured: false,
    status: 'active',
  },
  {
    slug: 'alimentation-et-sacrifice',
    title: 'Alimentation et sacrifice',
    category: 'fiqh',
    categoryLabel: 'Fiqh malikite',
    level: '2',
    price: 'Gratuit',
    professor: 'Ustadh Abdullah Gallant',
    lessons: '11',
    description:
      "Cours de fiqh malikite sur l'alimentation (comment manger halal), l'abattage, le sacrifice de l'Aïd, la 'aqîqah et les recommandations liées aux naissances.",
    actions: { telegram: true },
    image: '/images/fiqh-alimentation-et-sacrifice-ecole-malikite.jpg',
    telegramLink: 'https://t.me/+QrXuiL9JTCVlNmNk',
    featured: false,
    status: 'active',
  },
  {
    slug: 'vices-de-la-langue',
    title: 'Vices de la langue',
    author: "Muhammad Mawlûd (Mahârim al-lisân)",
    category: 'fiqh',
    categoryLabel: 'Fiqh & spiritualité',
    level: '2',
    price: 'Gratuit',
    professor: 'Ustadh Abdullah Gallant',
    lessons: '10',
    description:
      "Cours sur les péchés liés aux sept membres (langue, oreilles, yeux, ventre, parties intimes, mains et pieds) et les moyens de les éviter.",
    actions: { telegram: true },
    image: '/images/affiche-les-vices-de-la-langue-ecole-malikite.png',
    telegramLink: 'https://t.me/+VIBERpyL3ZI2MmYx',
    featured: false,
    status: 'active',
  },
  {
    slug: 'ashmaawiyyah',
    title: "Matn al-'Ashmawiyyah",
    titleAr: 'متن العشماوية',
    author: "Sidi 'Abd al-Bârî al-'Ashmâwî",
    category: 'fiqh',
    categoryLabel: 'Fiqh malikite',
    level: '1',
    price: 'Gratuit',
    professor: 'Ustadh Abdullah Gallant',
    lessons: '21',
    description:
      "Cours couvrant la purification rituelle, la prière et le jeûne. Remplacé dans notre curriculum par le cours Akhdari + Ashmaawiyyah, mais disponible pour ceux qui ont des difficultés d'accès au nouveau cours.",
    actions: { telegram: true, pdf: true },
    image: '/images/matn-al-ashmawiyyah.png',
    telegramLink: 'https://t.me/+bmbyBM5Fy405Mzkx',
    pdfLink: '/files/al-ashmaawiyyah.pdf',
    featured: false,
    status: 'archived',
  },

  // ─── 'AQIDAH ─────────────────────────────────────────────────────────────
  {
    slug: 'al-khariidah-al-bahiyyah',
    title: 'Al-Kharîdah al-Bahiyyah',
    titleAr: 'الخريدة البهية في علم التوحيد',
    author: 'Sidi Ahmad al-Dardîr',
    category: 'aqidah',
    categoryLabel: "'Aqidah",
    level: '2',
    price: 'Gratuit',
    professor: 'Ustadh Saifullah Abû Muhammad',
    lessons: '15',
    description:
      "Cours sur al-Kharîdah al-Bahiyyah de Sidi Aḥmad al-Dardîr, un texte classique de théologie sunnite de l'école ash'arite.",
    actions: { registration: true, pdf: true, telegram: true },
    image: '/images/affiche-aqidah-perle-radieuse-kharidah-bahiyyah.jpg',
    registrationLink: 'https://ameconscience.org/kharidat-ul-bahiyyah/',
    pdfLink: '/files/al-kharidah-al-bahiyyah.pdf',
    telegramLink: 'https://t.me/+ZBL9frEFpvYyNThh',
    featured: true,
    status: 'active',
  },
  {
    slug: 'aqiidah-ahl-al-iimaan',
    title: "'Aqiidah ahl al-iimaan",
    titleAr: 'عقيدة أهل الإيمان',
    author: "'Abd al-Qâdir al-Fâsî",
    category: 'aqidah',
    categoryLabel: "'Aqidah",
    level: '1',
    price: 'Gratuit',
    professor: 'Ustadh Saifullah Abû Muhammad',
    lessons: '12',
    description:
      "Cours de théologie sunnite sur la croyance des gens de la foi (ahl al-îmân), selon l'école ash'arite et māturidite.",
    actions: { registration: true, pdf: true, telegram: true },
    image: '/images/affiche-croyance-ahl-al-imane-rediffusion.jpg',
    registrationLink: 'https://ameconscience.org/inscription-ahl-al-imane/',
    pdfLink: '/files/la-croyance-ahl-al-imane.pdf',
    telegramLink: 'https://t.me/+ZBL9frEFpvYyNThh',
    featured: true,
    status: 'active',
  },
  {
    slug: 'a-la-decouverte-de-la-foi-musulmane',
    title: 'À la découverte de la foi musulmane',
    category: 'aqidah',
    categoryLabel: 'Séminaire',
    level: 'Débutant',
    price: 'Gratuit',
    professor: 'Ustadh Abdullah Gallant',
    lessons: '4',
    description:
      "Mini-cours pour les tout débutants traitant des piliers de la foi : la définition de l'islam, les 3 parties de la religion islamique, les 5 piliers de l'islam et les 6 piliers de la foi. Idéal pour les nouveaux convertis ou ceux n'ayant jamais appris les bases.",
    actions: { telegram: true },
    image: '/images/a-la-decouverte-de-la-foi-musulmane.jpg',
    telegramLink: 'https://t.me/+GxswBkAEQ7A1NTRh',
    featured: false,
    status: 'active',
  },

  // ─── TASAWWUF ────────────────────────────────────────────────────────────
  {
    slug: 'al-hikam',
    title: 'al-Hikam',
    titleAr: 'الحكم العطائية',
    author: "Ibn 'Atâ' Allâh al-Iskandarî",
    category: 'tasawwuf',
    categoryLabel: 'Tasawwuf',
    level: 'Intermédiaire',
    price: 'Gratuit',
    professor: 'Shaykh Abû Muhammad al-Ghazzî',
    lessons: 'En cours',
    description:
      "Cours sur les Hikam d'Ibn 'Atâ' Allâh al-Iskandarî, un texte fondamental de la spiritualité islamique commentant l'état intérieur du croyant.",
    actions: { registration: true },
    image: '/images/affiche-cours-spiritualite-al-hikam.jpg',
    registrationLink: 'https://ameconscience.org/cours-al-hikaam/',
    featured: true,
    status: 'active',
  },
  {
    slug: 'ayyuhal-walad',
    title: 'Ayyuhal Walad',
    titleAr: 'أيها الولد',
    author: 'Abû Hâmid al-Ghazâlî',
    category: 'tasawwuf',
    categoryLabel: 'Tasawwuf',
    level: 'Débutant',
    price: 'Gratuit',
    professor: 'Shaykh Abû Muhammad al-Ghazzî',
    lessons: '29',
    description:
      "Cours sur Ayyuhal Walad d'al-Ghazâlî, une épître fondamentale sur l'importance de mettre en pratique le savoir islamique et de purifier le cœur.",
    actions: { telegram: true, registration: true },
    image: '/images/affiche-cours-spiritualite-ayyuh-al-walad.jpg',
    telegramLink: 'https://t.me/+ZBL9frEFpvYyNThh',
    registrationLink: 'https://ameconscience.org/ayyuhal-walad/',
    featured: false,
    status: 'active',
  },
  {
    slug: 'minhaaj-al-aabidiin',
    title: "Minhaaj al-'âbidîn",
    titleAr: 'منهاج العابدين',
    author: 'Abû Hâmid al-Ghazâlî',
    category: 'tasawwuf',
    categoryLabel: 'Tasawwuf',
    level: 'Intermédiaire',
    price: 'Gratuit',
    professor: 'Shaykh Amin Buxton',
    lessons: '29',
    description:
      "Cours sur le Minhâj al-'Âbidîn d'al-Ghazâlî, un texte classique sur le chemin vers la dévotion et les stations spirituelles du croyant.",
    actions: { telegram: true, registration: true },
    image: '/images/affiche-cours-spiritualite-minhaj-al-abidin.jpg',
    telegramLink: 'https://t.me/+ZBL9frEFpvYyNThh',
    registrationLink: 'https://ameconscience.org/cours-spiritualite/',
    featured: false,
    status: 'active',
  },

  // ─── SÎRAH ───────────────────────────────────────────────────────────────
  {
    slug: 'siirah',
    title: 'Sîrah',
    titleAr: 'السيرة النبوية',
    category: 'sirah',
    categoryLabel: 'Sîrah',
    level: '3',
    price: 'Gratuit',
    professor: 'Ustadh Saifullah Abû Muhammad',
    lessons: '67',
    description:
      "Cours sur la biographie du Prophète Muhammad ﷺ, basé sur l'ouvrage de Martin Lings. Une exploration complète de la vie prophétique.",
    actions: { registration: true },
    image: '/images/sirah.png',
    registrationLink: 'https://ameconscience.org/biographie-du-prophete-ﷺ/',
    featured: true,
    status: 'active',
  },
  {
    slug: 'shamaail',
    title: "al-Shamâ'il al-Nabawiyyah",
    titleAr: 'الشمائل النبوية',
    category: 'sirah',
    categoryLabel: 'Sîrah & caractère prophétique',
    level: '2',
    price: '99 €',
    professor: 'Shaykh al-Sayyid Ahmadû al-Ṭulbah',
    description:
      "Cours sur les Shamâ'il du Prophète ﷺ — ses qualités physiques et morales — selon le texte classique d'al-Tirmidhî. Cours avec Shaykh mauritanien de la Mahdarah de Nubbaghiyyah.",
    actions: { registration: true },
    image: '/images/cours-shamail-nabawiyyah-biographie-prophetique.webp',
    registrationLink: 'https://fr.mahdara.org/product/al-shamail-al-nabawiyyah-biographie-prophetique/',
    featured: true,
    status: 'active',
  },

  // ─── FONDAMENTAUX ────────────────────────────────────────────────────────
  {
    slug: 'alphabet-arabe',
    title: 'Alphabet arabe',
    titleAr: 'الحروف العربية',
    category: 'fondamentaux',
    categoryLabel: 'Fondamentaux',
    level: 'Débutant',
    price: 'Gratuit',
    professor: 'Ustadh Mohamed Nadhir',
    lessons: '14',
    description:
      "Une série de vidéos pour apprendre à lire et à écrire l'arabe, au moyen de 14 leçons ludiques et simplifiées, avec des manuels d'exercices.",
    actions: { youtube: true },
    image: '/images/apprendre-l-arabe-en-14-lecons.png',
    youtubeLink: 'https://youtube.com/playlist?list=PLYx_wnWzl_lhUAhkAFYvvOREU29lBBBmV&si=uW7POzEYrze5znh-',
    featured: false,
    status: 'active',
  },
  {
    slug: 'apprendre-sa-religion',
    title: 'Apprendre sa religion',
    category: 'fondamentaux',
    categoryLabel: 'Séminaire',
    level: '1',
    price: 'Gratuit',
    professor: 'Ustadh Abdullah Gallant',
    lessons: '6',
    description:
      "Cours traitant d'un sujet dont l'importance est cruciale : l'apprentissage obligatoire de sa religion. On y aborde les vertus de la science, ce qui incombe à tout musulman d'apprendre, de qui il est permis de prendre la science, et les convenances de l'étudiant.",
    actions: { telegram: true },
    image: '/images/apprendre-sa-religion-par-ou-commencer.jpg',
    telegramLink: 'https://t.me/+9BgkDrf0FzIzNWI0',
    featured: false,
    status: 'active',
  },
]

export const categoryLabels: Record<CourseCategory, string> = {
  fiqh: 'Fiqh malikite',
  aqidah: "'Aqidah",
  tasawwuf: 'Tasawwuf',
  sirah: 'Sîrah',
  fondamentaux: 'Fondamentaux',
}

export function getCourseBySlug(slug: string): Course | undefined {
  return courses.find((c) => c.slug === slug)
}

export function getFeaturedCourses(): Course[] {
  return courses.filter((c) => c.featured && c.status === 'active')
}

export function getCoursesByCategory(category: CourseCategory): Course[] {
  return courses.filter((c) => c.category === category && c.status === 'active')
}

export function getActiveCourses(): Course[] {
  return courses.filter((c) => c.status === 'active')
}
