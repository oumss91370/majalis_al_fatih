import Link from 'next/link'
import Image from 'next/image'

export default function Footer() {
  return (
    <footer className="bg-[#3f3f3f] text-gray-300">
      <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Brand */}
        <div>
          <Image
            src="/images/logo-removebg.png"
            alt="Majlis al-Fatih"
            width={140}
            height={140}
            className="h-24 w-auto object-contain mb-4"
          />
          <p className="text-sm leading-relaxed text-gray-400">
            La porte vers les connaissances essentielles de l&rsquo;Islam.
            <br />
            Institut islamique sunnite francophone.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="font-heading text-sm font-semibold uppercase tracking-widest text-gray-200 mb-4">
            Navigation
          </h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/majlis-al-fatih" className="hover:text-white transition-colors">À propos</Link></li>
            <li><Link href="/cours" className="hover:text-white transition-colors">Cours en français</Link></li>
            <li><Link href="/services/qr-malikiyyah" className="hover:text-white transition-colors">Q&amp;R Malikiyyah</Link></li>
            <li><Link href="/services/demander-une-fatwa" className="hover:text-white transition-colors">Demander une fatwa</Link></li>
            <li><Link href="/services/zakat-fidyah-kaffarah" className="hover:text-white transition-colors">Zakat, fidyah, kaffarah…</Link></li>
            <li><Link href="/instituts-francophones" className="hover:text-white transition-colors">Instituts francophones</Link></li>
            <li><Link href="/nous-contacter" className="hover:text-white transition-colors">Nous contacter</Link></li>
          </ul>
        </div>

        {/* Teachers */}
        <div>
          <h3 className="font-heading text-sm font-semibold uppercase tracking-widest text-gray-200 mb-4">
            Enseignants
          </h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/ustadh-abdullah-gallant" className="hover:text-white transition-colors">Ustadh Abdullah Gallant</Link></li>
            <li><Link href="/autres-enseignants" className="hover:text-white transition-colors">Autres enseignants</Link></li>
          </ul>

          <h3 className="font-heading text-sm font-semibold uppercase tracking-widest text-gray-200 mb-4 mt-8">
            Suivez-nous
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="https://t.me/majlisalfatih" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center gap-2">
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.248-1.97 9.289c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L7.16 14.078l-2.95-.924c-.642-.204-.657-.642.136-.953l11.526-4.446c.537-.194 1.006.131.69.493z"/></svg>
                Telegram
              </a>
            </li>
            <li>
              <a href="https://instagram.com/majlis.al.fatih" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center gap-2">
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                Instagram
              </a>
            </li>
            <li>
              <a href="https://www.youtube.com/@majlisfatih" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center gap-2">
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="currentColor"><path d="M23.495 6.205a3.007 3.007 0 0 0-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 0 0 .527 6.205a31.247 31.247 0 0 0-.522 5.805 31.247 31.247 0 0 0 .522 5.783 3.007 3.007 0 0 0 2.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 0 0 2.088-2.088 31.247 31.247 0 0 0 .5-5.783 31.247 31.247 0 0 0-.5-5.805zM9.609 15.601V8.408l6.264 3.602z"/></svg>
                YouTube
              </a>
            </li>
            <li>
              <a href="https://x.com/majlis_alfatih" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center gap-2">
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.747l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                X (Twitter)
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-600">
        <div className="max-w-6xl mx-auto px-4 py-4 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} Majlis al-Fatih. Tous droits réservés.
        </div>
      </div>
    </footer>
  )
}
