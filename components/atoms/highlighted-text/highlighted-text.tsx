type HighlightedTextProps = Readonly<{
  children: string;
}>;

export default function HighlightedText({ children }: HighlightedTextProps) {
  const parts = children.split(/(\*\*[^*]+\*\*)/g);

  return (
    <>
      {parts.map((part, index) => {
        const isHighlighted = part.startsWith("**") && part.endsWith("**");

        if (!isHighlighted) {
          return part;
        }

        return (
          <strong key={index} className="font-bold text-foreground">
            {part.slice(2, -2)}
          </strong>
        );
      })}
    </>
  );
}
