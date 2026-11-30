import clsx from "clsx";
import { Reveal } from "./Reveal";

interface Props {
  id?: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  children?: React.ReactNode;
}

export function SectionHeading({ id, eyebrow, title, description, align = "left", className, children }: Props) {
  return (
    <Reveal className={clsx("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <p className="eyebrow flex items-center gap-3">
        <span aria-hidden className={clsx("h-px w-8 bg-accent", align === "center" && "hidden")} />
        {eyebrow}
      </p>
      <h2 id={id} className="mt-5 text-[2.1rem] leading-[1.06] font-semibold sm:text-5xl lg:text-[3.6rem]">
        {title}
      </h2>
      {description && <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{description}</p>}
      {children}
    </Reveal>
  );
}
