export default function SectionDivider() {
  return (
    <div aria-hidden="true" className="flex items-center justify-center gap-2">
      <span className="size-2 rounded-full bg-divider-red" />
      <span className="size-2 rounded-full bg-divider-yellow" />
      <span className="size-2 rounded-full bg-divider-green" />
    </div>
  );
}
