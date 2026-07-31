import { useState } from 'react';

export interface Project {
  id: string;
  title: string;
  category: string;
  year: string;
  description: string;
  imageUrl: string;
  tags: string[];
  rotate: number;
  accent: string;
}

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="relative"
      style={{
        transform: `rotate(${project.rotate}deg)`,
        marginLeft: index % 2 === 0 ? '0' : '1.5rem',
      }}
    >
      {/* Artboard top bar with filename + zoom controls */}
      <div
        className="flex items-center justify-between bg-white border-2 border-b-0 border-black px-3 py-1.5"
        style={{ width: 420 }}
      >
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-red-400 border border-black" />
          <div className="w-2 h-2 rounded-full bg-yellow-400 border border-black" />
          <div className="w-2 h-2 rounded-full bg-green-400 border border-black" />
        </div>
        <span
          className="font-mono text-xs"
          style={{ fontFamily: 'Space Mono, monospace', fontSize: 11 }}
        >
          {project.id}.jpg
        </span>
        <span
          className="font-mono text-xs text-black/40"
          style={{ fontFamily: 'Space Mono, monospace', fontSize: 10 }}
        >
          100%
        </span>
      </div>

      {/* Card body */}
      <div
        className="bg-white border-2 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all duration-200"
        style={{ width: 420 }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Image area */}
        <div className="relative border-b-2 border-black overflow-hidden bg-gray-100" style={{ height: 260 }}>
          <img
            src={project.imageUrl}
            alt={project.title}
            className="w-full h-full object-cover"
            loading="lazy"
          />
          {/* Hover overlay */}
          <div
            className="absolute inset-0 flex items-end justify-start p-3 transition-opacity duration-200"
            style={{ opacity: hovered ? 1 : 0 }}
          >
            <span
              className={`${project.accent} border-2 border-black px-2.5 py-1 font-mono text-xs shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]`}
              style={{ fontFamily: 'Space Mono, monospace', fontSize: 11 }}
            >
              VIEW PROJECT →
            </span>
          </div>
          {/* Year tag */}
          <div className="absolute top-3 right-3 bg-white border-2 border-black px-2 py-0.5 font-mono text-xs shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]" style={{ fontFamily: 'Space Mono, monospace', fontSize: 10 }}>
            {project.year}
          </div>
        </div>

        {/* Meta */}
        <div className="p-4">
          <div className="flex items-baseline justify-between mb-1">
            <h3 className="font-bold text-2xl tracking-tight" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              {project.title}
            </h3>
          </div>
          <p
            className="text-black/50 mb-3 uppercase tracking-wider"
            style={{ fontFamily: 'Space Mono, monospace', fontSize: 11 }}
          >
            {project.category}
          </p>
          <p className="text-sm text-black/70 mb-3 leading-relaxed">{project.description}</p>
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((t) => (
              <span
                key={t}
                className="bg-[#F4F4F0] border border-black px-2 py-0.5 font-mono"
                style={{ fontFamily: 'Space Mono, monospace', fontSize: 10 }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
