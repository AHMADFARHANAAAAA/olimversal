import {
  Atom,
  Binary,
  ChartLine,
  Dna,
  FlaskConical,
  Globe,
  Sigma,
  Telescope,
  type LucideIcon,
} from "lucide-react";

/** Maps the icon names stored in data files to Lucide components. */
const map: Record<string, LucideIcon> = {
  Sigma,
  Atom,
  FlaskConical,
  Dna,
  Binary,
  Telescope,
  Globe,
  ChartLine,
};

export function FieldIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Comp = map[name] ?? Atom;
  return <Comp className={className} aria-hidden />;
}
