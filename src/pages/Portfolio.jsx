import PageMeta from '../components/PageMeta';
import { projects } from '../data/projects';

export default function Portfolio() {
  return (
    <>
      <PageMeta title="Portfolio | Arazyan Technologies" description="Explore Arazyan Technologies products and demonstration projects across trading, education, and business management." />
      <section className="px-5 pb-24 pt-40 md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 max-w-3xl">
            <p className="eyebrow">Selected work</p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-white md:text-5xl">Portfolio</h1>
            <p className="mt-5 leading-7 text-slate-400">Explore Arazyan Technologies products alongside demonstration projects that showcase our development capabilities.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <article key={project.title} className="glass-card overflow-hidden rounded-2xl">
                <img src={project.image} alt={project.imageAlt} loading="lazy" decoding="async" className="aspect-video w-full object-cover" />
                <div className="p-6">
                  <p className={`text-xs font-semibold ${project.type === 'showcase' ? 'text-amber-300' : 'text-blue-400'}`}>{project.category}</p>
                  <h2 className="mt-2 text-xl font-semibold text-white">{project.title}</h2>
                  <p className="mt-3 text-sm leading-7 text-slate-400">{project.description}</p>
                  {project.detail && <p className="mt-4 border-t border-white/5 pt-4 text-xs leading-6 text-slate-500">{project.detail}</p>}
                  {project.features && (
                    <ul className="mt-4 space-y-2 border-t border-white/5 pt-4 text-sm leading-6 text-slate-400">
                      {project.features.map((feature) => <li key={feature}>• {feature}</li>)}
                    </ul>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
