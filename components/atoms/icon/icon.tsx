import type { LucideIcon } from "lucide-react";

type IconProps = Readonly<{
  icon: LucideIcon;
  size?: string | number;
  strokeWidth?: number;
  className?: string;
}>;

export default function Icon({
  icon: IconComponent,
  size = "1rem",
  strokeWidth = 1.5,
  className,
}: IconProps) {
  return (
    <IconComponent
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      aria-hidden="true"
      focusable="false"
    />
  );
}