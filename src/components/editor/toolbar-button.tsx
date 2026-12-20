import { type LucideIcon } from "lucide-react"

interface IToolbarButtonProps {
  label: string;
  icon: LucideIcon;
  onClick: () => void;
}

export function ToolbarButton({ label, onClick, icon: Icon }: IToolbarButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex h-9 items-center gap-2 rounded-lg px-2 font-medium text-sm text-zinc-200 hover:bg-white/10 transition-colors duration-200"
    >
      <Icon size={18} aria-hidden="true" className="text-zinc-300" />
      {label}
    </button>
  )
}

