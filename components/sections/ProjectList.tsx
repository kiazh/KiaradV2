'use client'

import { ScrambleText } from '@/components/ScrambleText'
import type { Project } from '@/lib/content'

export function ProjectList({ projects }: { projects: Project[] }) {
  return (
    <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 'var(--s5)' }}>
      {projects.map((p, i) => (
        <li
          key={p.name}
          className="project-item"
          style={{ animationDelay: `${0.12 + i * 0.07}s` }}
        >
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px', marginBottom: '6px' }}>
            <a
              href={p.github}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline"
              style={{ fontSize: '16px', fontWeight: 500 }}
            >
              <ScrambleText text={p.name} />
            </a>
            <span className="font-mono-accent project-year" style={{ fontSize: '12px' }}>
              {p.year}
            </span>
          </div>
          <p className="project-desc" style={{ fontSize: '15px', lineHeight: 1.7, margin: 0, maxWidth: '560px' }}>
            {p.description}
          </p>
        </li>
      ))}
    </ul>
  )
}
