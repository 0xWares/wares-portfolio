import { marquee } from "@/lib/data";
import { StarIcon } from "./Logos";

const Group = ({ hidden = false }: { hidden?: boolean }) => (
  <ul aria-hidden={hidden || undefined} aria-label={hidden ? undefined : "Skills and tools"}>
    {marquee.map((m) => <li key={m}><span>{m}</span><StarIcon className="star" /></li>)}
  </ul>
);

/** Normal-flow marquee: two identical groups, each translated by -100% for a seamless loop. */
export default function Ribbon() {
  return <div id="ribbon" className="ribbon"><Group /><Group hidden /></div>;
}
