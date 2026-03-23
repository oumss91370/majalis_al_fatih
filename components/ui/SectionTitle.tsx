interface SectionTitleProps {
  title: string
  subtitle?: string
  centered?: boolean
  light?: boolean
}

export default function SectionTitle({ title, subtitle, centered = false, light = false }: SectionTitleProps) {
  return (
    <div className={`mb-10 ${centered ? 'text-center' : ''}`}>
      <h2
        className={`font-heading text-2xl md:text-3xl font-bold uppercase tracking-widest ${
          light ? 'text-white' : 'text-[#3f3f3f]'
        }`}
      >
        {title}
      </h2>
      <div className={`mt-3 h-0.5 w-14 bg-accent ${centered ? 'mx-auto' : ''}`} />
      {subtitle && (
        <p className={`mt-4 text-base md:text-lg ${light ? 'text-gray-300' : 'text-[#4f4f4e]'}`}>
          {subtitle}
        </p>
      )}
    </div>
  )
}
