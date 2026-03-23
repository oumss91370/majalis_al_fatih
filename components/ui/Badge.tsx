const categoryColors: Record<string, string> = {
  fiqh: 'bg-blue-50 text-blue-700 border-blue-200',
  aqidah: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  tasawwuf: 'bg-purple-50 text-purple-700 border-purple-200',
  sirah: 'bg-amber-50 text-amber-700 border-amber-200',
  fondamentaux: 'bg-gray-50 text-gray-600 border-gray-200',
}

interface BadgeProps {
  label: string
  category?: string
  variant?: 'price' | 'level' | 'category'
}

export default function Badge({ label, category, variant = 'category' }: BadgeProps) {
  if (variant === 'price') {
    const isFree = label.toLowerCase() === 'gratuit'
    return (
      <span
        className={`inline-flex items-center px-2.5 py-0.5 text-xs font-semibold rounded-full border ${
          isFree
            ? 'bg-green-50 text-green-700 border-green-200'
            : 'bg-amber-50 text-amber-700 border-amber-200'
        }`}
      >
        {isFree ? '✓ ' : ''}
        {label}
      </span>
    )
  }

  if (variant === 'level') {
    return (
      <span className="inline-flex items-center px-2.5 py-0.5 text-xs font-medium rounded-full border bg-gray-50 text-gray-600 border-gray-200">
        Niveau {label}
      </span>
    )
  }

  const colorClass = category ? (categoryColors[category] ?? categoryColors.fondamentaux) : categoryColors.fondamentaux
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 text-xs font-semibold rounded-full border ${colorClass}`}>
      {label}
    </span>
  )
}
