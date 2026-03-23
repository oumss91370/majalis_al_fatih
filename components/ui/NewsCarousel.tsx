'use client'

import Image from 'next/image'
import Link from 'next/link'
import { type NewsItem } from '@/lib/data/news'

export default function NewsCarousel({ items }: { items: NewsItem[] }) {
  // Duplicate for infinite loop
  const doubled = [...items, ...items]

  return (
    <div className="overflow-hidden w-full">
      <style>{`
        @keyframes marquee {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .marquee-track {
          display: flex;
          width: max-content;
          animation: marquee 30s linear infinite;
        }
        .marquee-track:hover {
          animation-play-state: paused;
        }
      `}</style>

      <div className="marquee-track">
        {doubled.map((item, i) => {
          const card = (
            <div className="flex flex-col w-72 flex-shrink-0 mx-3">
              <div className="w-72 h-72 overflow-hidden border-2 border-white shadow-md bg-[#c89361]">
                <Image
                  src={item.image}
                  alt={item.alt}
                  width={288}
                  height={288}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              {item.caption && (
                <p className="text-xs text-[#3f3f3f] mt-2 leading-snug line-clamp-3 max-w-72">
                  {item.caption}
                </p>
              )}
            </div>
          )

          return item.href ? (
            <Link key={i} href={item.href}>
              {card}
            </Link>
          ) : (
            <div key={i}>{card}</div>
          )
        })}
      </div>
    </div>
  )
}
