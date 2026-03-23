export interface NewsItem {
  id: number
  image: string
  alt: string
  date?: string
  caption?: string
  href?: string
}

export const newsItems: NewsItem[] = [
  {
    id: 1,
    image: '/images/photo-2025-12-13-20-22-43-2_orig.jpg',
    alt: 'Séminaire sur les piliers de la foi — Décembre 2025',
    date: '2025-12-13',
    caption: 'Nouveau séminaire gratuit pour tout débutants sur les piliers de la foi. Du 22-25 décembre 2025. Cliquez pour plus de détails.',
    href: '/cours/a-la-decouverte-de-la-foi-musulmane',
  },
  {
    id: 2,
    image: '/images/fiqh-des-transactions-financieres-ecole-malikite.jpg',
    alt: 'Fiqh des transactions financières',
    date: '2025-12-01',
    caption: "Le cours n'est pas encore terminé ! Les replays disponibles sont accessibles depuis notre site.",
    href: '/cours/fiqh-des-transactions',
  },
  {
    id: 3,
    image: '/images/photo-2025-12-17-09-06-20_orig.jpg',
    alt: 'Événement Majlis al-Fatih — Décembre 2025',
    date: '2025-12-17',
  },
  {
    id: 4,
    image: '/images/photo-2025-05-27-11-36-53_orig.jpg',
    alt: 'Événement Majlis al-Fatih — Mai 2025',
    date: '2025-05-27',
  },
  {
    id: 5,
    image: '/images/photo-2025-02-06-08-13-38_orig.jpg',
    alt: 'Événement Majlis al-Fatih — Février 2025',
    date: '2025-02-06',
  },
  {
    id: 6,
    image: '/images/photo-2024-12-18-14-10-58_orig.jpg',
    alt: 'Événement Majlis al-Fatih — Décembre 2024',
    date: '2024-12-18',
  },
  {
    id: 7,
    image: '/images/photo-2024-11-30-12-58-33_orig.jpg',
    alt: 'Événement Majlis al-Fatih — Novembre 2024',
    date: '2024-11-30',
  },
  {
    id: 8,
    image: '/images/photo-2024-11-30-12-53-26_orig.jpg',
    alt: 'Événement Majlis al-Fatih — Novembre 2024',
    date: '2024-11-30',
  },
  {
    id: 9,
    image: '/images/photo-2024-10-30-15-24-46_orig.jpg',
    alt: 'Événement Majlis al-Fatih — Octobre 2024',
    date: '2024-10-30',
  },
  {
    id: 10,
    image: '/images/photo-2024-10-30-15-20-540617.jpg',
    alt: 'Événement Majlis al-Fatih — Octobre 2024',
    date: '2024-10-30',
  },
  {
    id: 11,
    image: '/images/photo-2024-10-24-22-08-09035b.jpg',
    alt: 'Événement Majlis al-Fatih — Octobre 2024',
    date: '2024-10-24',
  },
]
