import { Link } from 'react-router-dom'
import type { Project } from '../data/projects'
import { Photo, ArrowRight } from './ui'

type ProjectCardProps = {
  project: Project
  tone?: 'light' | 'dark'
}

// Photo card: the project's cover on top, details underneath. Concepts link
// inside the site, client work opens the live website.
export default function ProjectCard({ project, tone = 'light' }: ProjectCardProps) {
  const dark = tone === 'dark'
  const internal = project.url?.startsWith('/')
  const body = (
    <>
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-ink/5">
        <Photo
          base={project.cover}
          alt={`${project.name}${internal ? '' : ' website'}`}
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 ease-out-expo group-hover:scale-105"
        />
      </div>
      <p className={`mt-5 text-[12px] font-medium uppercase tracking-[0.12em] ${dark ? 'text-accent-soft' : 'text-accent'}`}>{project.category}</p>
      <h3 className="mt-2 text-xl font-semibold">{project.name}</h3>
      <p className={`mt-2 text-sm leading-[1.75] ${dark ? 'text-white/65' : 'text-ink/65'}`}>{project.desc}</p>
      {project.url && (
        <span className={`mt-4 inline-flex items-center gap-2 text-sm font-medium ${dark ? 'text-white' : 'text-ink'} group-hover:text-accent`}>
          {internal ? 'Explore concept' : 'Visit website'}
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      )}
    </>
  )

  if (!project.url) return <div className="group block">{body}</div>
  if (internal)
    return (
      <Link to={project.url} className="group block">
        {body}
      </Link>
    )
  return (
    <a href={project.url} target="_blank" rel="noopener noreferrer" className="group block">
      {body}
    </a>
  )
}
