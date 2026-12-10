import { getVias } from "@/lib/vias";
import Link from "next/link";

export const metadata = {title: "Vias"}

export default function ViasPage() {
  const vias = getVias();

  return (
    <ul>
      {vias.map((via) => (
        <li key={via.id}>
          <Link href={`/vias/${via.id}`}>{via.nombre}</Link>
        </li>
      ))}
    </ul>
  );
}