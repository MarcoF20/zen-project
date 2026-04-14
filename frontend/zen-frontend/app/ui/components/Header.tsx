import Link from 'next/link'

const links = [
  { href: '/#clases', label: 'Clases' },
  { href: '/#maestros', label: 'Maestros' },
  { href: '/calendario', label: 'Calendario' },
  { href: '/#about', label: 'Acerca de nosotros' },
]

export default function Navbar({ studioName = 'Zen Studio' }: { studioName?: string }) {
  return (
    <header className="sticky top-0 z-50  backdrop-blur-sm border-b border-stone-100">
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="/#" className="text-sm font-medium tracking-widest uppercase text-stone-800">
          {studioName}
        </a >
        <ul className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm text-stone-500 hover:text-stone-900 transition-colors"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>


        <Link
          href="https://book.stripe.com/test_8x28wPexXbjwbKZfZA0gw01"
          className="text-sm px-4 py-2 border border-stone-800 rounded-lg text-stone-800 hover:bg-stone-800 hover:text-white transition-colors"
        >
          Reserva una clase
        </Link>
      </nav>
    </header>
  )
}