import {
  SiNextdotjs,
  SiReact,
  SiVite,
  SiTailwindcss,
  SiTypescript,
  SiSupabase,
  SiPython,
  SiJavascript,
  SiPostgresql,
  SiSharp,
} from 'react-icons/si';
import { FaMicrosoft, FaTerminal } from 'react-icons/fa';
import SectionHeading, { sectionClass } from '@/components/SectionHeading';

const techStack = [
  { name: 'Next.js', icon: <SiNextdotjs /> },
  { name: 'React', icon: <SiReact /> },
  { name: 'Vite', icon: <SiVite /> },
  { name: 'Tailwind CSS', icon: <SiTailwindcss /> },
  { name: 'TypeScript', icon: <SiTypescript /> },
  { name: 'JavaScript', icon: <SiJavascript /> },
  { name: 'Supabase', icon: <SiSupabase /> },
  { name: 'PostgreSQL', icon: <SiPostgresql /> },
  { name: 'C# / .NET', icon: <SiSharp /> },
  { name: 'Python', icon: <SiPython /> },
  { name: 'PowerShell', icon: <FaTerminal /> },
  { name: 'VBA', icon: <FaMicrosoft /> },
  {
    name: 'Progress ABL',
    icon: <span className="text-sm font-bold">ABL</span>,
  },
];

export default function SkillsSection() {
  return (
    <section id="skills" className={sectionClass}>
      <SectionHeading>Tech-stack</SectionHeading>

      <ul className="flex flex-wrap gap-x-8 gap-y-4">
        {techStack.map((tech) => (
          <li key={tech.name} className="flex items-center gap-2.5 hover-wiggle select-none">
            <span aria-hidden="true" className="text-xl text-[var(--link)]">
              {tech.icon}
            </span>
            {tech.name}
          </li>
        ))}
      </ul>
    </section>
  );
}
