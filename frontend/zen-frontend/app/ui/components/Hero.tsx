import Image from 'next/image'
import Link from 'next/link'

interface HeroProps {
  title?: string
  subtitle?: string
}

export default function Hero({
  title = 'Muevete con intencion.\nSiente cada respiracion.',
  subtitle = 'Un estudio diseñado para la concentracion profunda, movimiento con intencion y una comunidad unida.',
}: HeroProps) {
  return (
    <section className="grid md:grid-cols-2 min-h-130 border-b border-stone-100 p-5">
      <div className="flex flex-col justify-center gap-6 px-8 md:px-16 py-16 border-r border-stone-100 slideInL">
        <span className="text-xs font-medium tracking-widest uppercase text-stone-400">
          Pilates &amp; Barre — Now Open
        </span>

        <h1 className="text-4xl md:text-5xl font-medium leading-tight text-stone-900 whitespace-pre-line">
          {title}
        </h1>

        <p className="text-base text-stone-500 leading-relaxed max-w-sm">
          {subtitle}
        </p>

        <div className="flex gap-3 pt-2 flex-wrap">
          <Link
            href="#classes"
            className="px-6 py-3 bg-stone-400 text-stone-900 text-sm rounded-lg hover:bg-stone-300 transition-colors whitespace-nowrap "
          >
            Reserva tu primera clase
          </Link>
          <Link
            href="#classes"
            className="px-6 py-3 border border-stone-200 text-stone-800 text-sm rounded-lg hover:bg-stone-50 transition-colors whitespace-nowrap"
          >
            Conoce nuestras clases
          </Link>
        </div>
      </div>

      <div className="hidden md:flex-nowrap md:flex items-center justify-center">
          <Image
          className='rounded slideInR' 
            src={"https://images.ctfassets.net/ipjoepkmtnha/5nTW9GvNYKtjJukcotDgji/c9cffb3fb04dfe4e7407153f371054dd/TG_REFORM_TechnoGym_Classe_-_12_1198_ADV__1_.jpg"} 
            alt='A pilates image'
            width={1000}
            height={1000}
            />
      </div>
    </section>
  )
}