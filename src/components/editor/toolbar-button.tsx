import { type LucideIcon } from "lucide-react";

interface IToolbarButtonProps {
  label: string;
  shortcut: string;
  icon: LucideIcon;
  onClick: () => void;
}

export function ToolbarButton({ label, shortcut, icon: Icon, onClick }: IToolbarButtonProps) {
  return (
    <button
      type="button"
      title={`${label} (${shortcut})`}
      aria-label={label}
      onClick={onClick}
      className="flex h-9 items-center gap-2 rounded-lg px-2 text-sm font-medium text-zinc-200 transition-colors duration-200 hover:bg-overlay/10"
    >
      <Icon size={18} aria-hidden="true" className="text-zinc-300" />
      <span className="max-[800px]:hidden">{label}</span>
    </button>
  );
}
