import { services } from '@/app/ui/lib/placeholder-data'

export default function Services() {

  return (
    <section id="clases" className="py-16 px-6 md:px-16 border-b border-stone-100">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-baseline justify-between mb-10">
          <h2 className="text-2xl font-medium text-stone-900">Nuestas clases</h2>
          <a href="#schedule" className="text-sm text-stone-400 hover:text-stone-700 transition-colors">
            Ve el calendario completo →
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {services.map((service) => (
            <div
              key={service.id}
              className="flex flex-col gap-4 p-6 border border-stone-100 rounded-2xl hover:border-stone-300 transition-colors"
            >
              <div className={`w-40 h-10 rounded-xl ${service.category === 'pilates' ? 'bg-orange-200' : 'bg-stone-300'} flex items-center justify-center text-lg`}>
                {service.category}
              </div>

              <div className="flex-1 flex flex-col gap-2">
                <h3 className="text-sm font-medium text-stone-900">{service.name}</h3>
                <p className="text-xs text-stone-500 leading-relaxed">{service.description}</p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-stone-100">
                <span className="text-xs text-stone-400">{service.level}</span>
                <span className="text-xs font-medium text-stone-700">{service.price}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}