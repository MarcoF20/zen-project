export default function Footer({
  studioName = 'Zen Studio',
  instagramHandle = 'zenstudio',
  email = 'hello@zenstudio.com',
}: {
  studioName?: string
  instagramHandle?: string
  email?: string
}) {
  return (
    <footer className="border-t border-stone-100 py-10 px-6 md:px-16">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <p className="text-sm font-medium tracking-widest uppercase text-stone-800 mb-1">
            {studioName}
          </p>
          <p className="text-xs text-stone-400">© {new Date().getFullYear()} {studioName}. All rights reserved.</p>
        </div>

        <div className="flex gap-6">
          <a
            href={`https://instagram.com/${instagramHandle}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-stone-500 hover:text-stone-800 transition-colors"
          >
            Instagram
          </a>
          <a
            href={`mailto:${email}`}
            className="text-xs text-stone-500 hover:text-stone-800 transition-colors"
          >
            Contact
          </a>
          <a href="/privacy" className="text-xs text-stone-500 hover:text-stone-800 transition-colors">
            Privacy
          </a>
        </div>
      </div>
    </footer>
  )
}