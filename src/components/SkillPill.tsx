interface SkillPillProps {
  label: string;
  color: 'yellow' | 'teal' | 'magenta' | 'cream' | 'lime';
  onClick?: () => void;
}

const COLORS: Record<SkillPillProps['color'], string> = {
  yellow: 'bg-yellow-300',
  teal: 'bg-teal-400',
  magenta: 'bg-fuchsia-400',
  cream: 'bg-[#F4F4F0]',
  lime: 'bg-lime-300',
};

export default function SkillPill({ label, color, onClick }: SkillPillProps) {
  return (
    <button
      onClick={onClick}
      className={`${COLORS[color]} inline-flex items-center gap-2 px-4 py-2 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] transition-all duration-150 cursor-pointer font-mono text-sm`}
      style={{ fontFamily: 'Space Mono, monospace' }}
    >
      {label}
    </button>
  );
}
