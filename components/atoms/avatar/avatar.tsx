type AvatarProps = Readonly<{
  initials: string;
}>;

export default function Avatar({ initials }: AvatarProps) {
  return (
    <span
      aria-hidden="true"
      className="flex size-10 shrink-0 items-center justify-center
                 rounded-full bg-foreground font-mono
                 text-sm font-medium text-background"
    >
      {initials}
    </span>
  );
}
