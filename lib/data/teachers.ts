export interface Teacher {
  slug: string
  name: string
  role: string
  specialization: string
  bio: string
  extendedBio?: string
  teachers?: string[]
  subjects?: string[]
  image?: string
  isFounder?: boolean
}

export const teachers: Teacher[] = [
  {
    slug: 'ustadh-abdullah-gallant',
    name: 'Ustadh Abdullah Gallant',
    role: 'Fondateur & Enseignant principal',
    specialization: 'Fiqh malikite, Théologie sunnite',
    image: '/images/founders-182a2.webp',
    isFounder: true,
    bio: "Abdullah Gallant est un Canadien converti à l'islam qui a commencé ses études religieuses en 2009, au Yémen, puis au Sénégal et au Maroc. Il a suivi un apprentissage traditionnel de la science par chaînes de transmission authentiques qui remontent au Prophète Muhammad ﷺ.",
    extendedBio:
      "Il étudie actuellement le Fiqh malikite (2e moitié de Mukhtasar Khalîl) avec Shaykh Zohir Gzane, et il approfondit son étude de la 'Aqîdah sunnite et d'Uṣûl al-fiqh. Le fiqh malikite est devenu son domaine de spécialisation ; il l'enseigne gratuitement en ligne et répond aux questions dans divers groupes de questions-réponses, en français et en anglais.",
    teachers: [
      'Shaykh Zohir Gzane (Algérie)',
      'Ustadh Aly Touré (Sénégal)',
      'Shaykh Mahmoud Shabieb (Égypte)',
      'Shaykh al-Mishrî ibn al-Hâdî (Mauritanie)',
      "Shaykh Abû Muhammad al-Ghazzî (Jordanie)",
      'Shaykh Rami Nsour (États-Unis)',
      'Shaykh Hamza Karamali (Canada)',
      "Ustadh 'Abdul-Azîz Doumbia (Côte d'Ivoire)",
      'Shaykh Ziyad Mahmoud (Égypte)',
      'Shaykh Salek Bin Siddina (Mauritanie)',
      'Shaykh Muhammad Zayn (Mauritanie)',
      "Shaykh 'Abd al-Hamîd Âl ash-Shaykh Mubârak (Arabie Saoudite)",
      'Shaykh Nayef Âl ash-Shaykh Mubârak (Arabie Saoudite)',
    ],
    subjects: [
      'Qurʾân & Tajwîd',
      'Ḥadîth',
      "'Aqîdah sunnite",
      'Fiqh malikite',
      'Spiritualité (Tasawwuf)',
      'Grammaire (Naḥw)',
      'Morphologie (Ṣarf)',
      'Rhétorique (Balâghah)',
      "Fondements du droit (Uṣûl al-fiqh)",
      "Âdâb de l'étudiant",
    ],
  },
  {
    slug: 'shaykh-abu-muhammad-al-ghazzi',
    name: 'Shaykh Abû Muhammad al-Ghazzî',
    role: 'Enseignant',
    specialization: 'Kalâm, Logique, Philosophie islamique',
    bio: "Shaykh Abû Muhammad al-Ghazzî est né et a grandi au Danemark. En 2008, il a commencé à étudier les sciences islamiques traditionnelles avec des professeurs locaux. En début 2013, il s'est installé en Jordanie pour poursuivre ses études, puis en 2018 à Istanbul pour étudier auprès de savants du Sham.",
    extendedBio:
      "Il se concentre principalement sur les sciences rationnelles telles que le kalâm, la logique et la philosophie, mais il a également étudié les sciences de la langue arabe, le fiqh, uṣûl ul-fiqh, le ḥadîth, le tafsîr, la spiritualité, ainsi que d'autres sciences. Parmi ses professeurs figurent le mutakallim Shaykh Said Fodeh, Shaykh Usama al-Rifâ'i, Shaykh Muhammad Shuqayr, Shaykh Usama Nimr et Shaykh Ali Hani.",
    subjects: ["Kalâm (théologie spéculative)", 'Logique', 'Philosophie islamique', 'Langue arabe', 'Fiqh'],
  },
  {
    slug: 'ustadh-saifullah-abu-muhammad',
    name: 'Ustadh Saifullah Abû Muhammad',
    role: 'Enseignant',
    specialization: 'Fiqh malikite, Sîrah',
    bio: "Ustadh Saifullah Abû Muhammad est un Français converti à l'islam résidant à Dubaï. Il a étudié plusieurs années à l'Institut al-Ghazâlî (Paris), puis auprès de Shaykh Maḥmûd Shabîb et Shaykh Hâdî al-Mishrî.",
    extendedBio:
      "Il a étudié de nombreux textes de l'école malikite, tels qu'Aqrab al-Masâlik et la Risâlah, parmi bien d'autres. Il a également étudié Muṣṭalaḥ al-Ḥadîth et uṣûl al-fiqh, ainsi que la grammaire arabe, la morphologie, la poésie, uṣûl al-fatwâ (école malikite) et la logique.",
    subjects: ['Fiqh malikite', 'Sîrah', 'Grammaire arabe', "Uṣûl al-fatwâ", 'Logique'],
  },
  {
    slug: 'ustadh-maxime-frery',
    name: 'Ustadh Maxime Frery',
    role: 'Mufti (IFI)',
    specialization: 'Fiqh malikite, Fatwas',
    bio: "Originaire de France, Ustadh Maxime Frery a un double cursus, traditionnel et universitaire. Il a commencé à étudier les textes traditionnels peu après sa conversion vers 2006. Il est diplômé de la formation des imams de l'IESH Château Chinon et de l'IMED.",
    extendedBio:
      "Il a étudié al-Akhdari, ibn 'Ashir, la Risâlah, Mukhtaṣar Khalîl et Tuḥfah al-Ḥukkâm en fiqh malikite. Il enseigne à l'Institut asharite depuis 2014 et a intégré le corps professoral de la mahḍarah de Nubbaghiyyah. Il est responsable de donner les fatwas à l'Institut francophone d'iftâ (IFI). Il détient des ijâzât de compréhension pour chacun des textes de fiqh malikite du cursus classique (d'al-Akhdari jusqu'à Khalîl).",
    subjects: [
      'Fiqh malikite',
      "'Aqidah sunnite",
      'Tasawwuf',
      "Uṣûl al-fiqh",
      'Logique',
      'Sîrah',
    ],
  },
  {
    slug: 'shaykh-amin-buxton',
    name: 'Shaykh Amin Buxton',
    role: 'Enseignant',
    specialization: 'Sciences islamiques, Voie prophétique',
    bio: "Shaykh Amin Buxton est né à Londres et s'est converti à l'islam en 1999. Il a étudié l'arabe et les sciences islamiques à la SOAS (Université de Londres), puis à Dâr al-Muṣṭafâ (Tarim, Yémen) sous la direction de Ḥabib 'Umar bin Ḥafîẓ.",
    extendedBio:
      "Il a traduit plusieurs ouvrages expliquant la voie prophétique, tels que les « Conseils bénéfiques » de l'Imam al-Haddad. Depuis 2017, il réside avec sa famille à Édimbourg (Écosse) et est impliqué dans plusieurs initiatives éducatives au Royaume-Uni.",
    subjects: ['Sciences islamiques', 'Voie prophétique', 'Langue arabe'],
  },
  {
    slug: 'shaykh-ahmadu-al-tulbah',
    name: 'Shaykh al-Sayyid Ahmadû al-Ṭulbah',
    role: 'Enseignant',
    specialization: 'Grammaire arabe, Sîrah',
    bio: "Aḥmadû al-Ṭulbah est un érudit mauritanien de la Mahḍarah de Nubbaghiyyah, spécialiste en grammaire (naḥw), linguistique et biographie prophétique (sîrah). Il enseigne les Shamâ'il al-Nabawiyyah à Majlis al-Fatih.",
    subjects: ["Grammaire arabe (Naḥw)", 'Linguistique', "Sîrah & Shamâ'il"],
  },
]

export function getTeacherBySlug(slug: string): Teacher | undefined {
  return teachers.find((t) => t.slug === slug)
}
