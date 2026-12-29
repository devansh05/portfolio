import type { ReactNode } from "react";
type ContainerProps = Readonly<{
  children: ReactNode;
}>;

export default function Container({ children }: ContainerProps) {
  return (
    <div className="px-gutter">
      <div className="mx-auto w-full max-w-content pb-5">{children}</div>
    </div>
  );
}
