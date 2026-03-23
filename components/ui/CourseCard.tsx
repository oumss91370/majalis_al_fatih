import Link from 'next/link'
import Image from 'next/image'
import type { Course } from '@/lib/data/courses'
import Badge from './Badge'

interface CourseCardProps {
  course: Course
}

export default function CourseCard({ course }: CourseCardProps) {
  return (
    <Link
      href={`/cours/${course.slug}`}
      className="group flex flex-col bg-white border border-[#e5e5e5] rounded-lg overflow-hidden hover:shadow-md hover:border-accent transition-all duration-200"
    >
      {/* Image */}
      {course.image ? (
        <div className="relative h-36 bg-[#f8f8f8] overflow-hidden">
          <Image
            src={course.image}
            alt={course.title}
            fill
            style={{ objectFit: 'cover' }}
            className="group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      ) : (
        <div className="h-36 bg-gradient-to-br from-[#569abd]/10 to-[#569abd]/20 flex items-center justify-center">
          <span className="text-3xl opacity-40">📖</span>
        </div>
      )}

      {/* Content */}
      <div className="p-4 flex flex-col flex-1 gap-2">
        <div className="flex flex-wrap gap-1.5">
          <Badge label={course.categoryLabel} category={course.category} />
          <Badge label={course.price} variant="price" />
        </div>

        <h3 className="font-heading font-semibold text-[#3f3f3f] text-sm leading-snug group-hover:text-accent transition-colors">
          {course.title}
        </h3>

        {course.titleAr && (
          <p className="arabic text-sm text-[#4f4f4e]/70">{course.titleAr}</p>
        )}

        <p className="text-xs text-[#4f4f4e]/80 line-clamp-2 mt-auto">{course.description}</p>

        <div className="flex items-center justify-between mt-2 pt-2 border-t border-[#e5e5e5]">
          <span className="text-xs text-[#888888] font-body">{course.professor}</span>
          {course.lessons && (
            <span className="text-xs text-[#888888]">{course.lessons} leçons</span>
          )}
        </div>
      </div>
    </Link>
  )
}
