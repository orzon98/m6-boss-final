import { getVias } from "@/lib/vias";
import Link from "next/link";

export const metadata = {title: "Vias"}

export default function ViasPage() {
  const vias = getVias();

  return (
    <ul className="grid grid-cols-1 lg:grid-cols-3">
      {vias.map((via) => (
        <li key={via.id} className="rounded-lg border p-4 m-1.5 transition hover:scale-102 hover:bg-slate-100">
          <Link href={`/vias/${via.id}`}>{via.nombre}</Link>
        </li>
      ))}
    </ul>
  );
}