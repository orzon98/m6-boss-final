import { notFound } from "next/navigation";
import Link from "next/link";
import { getVia } from "@/lib/vias";



export default async function ViaPage({ params }) {
  const { id } = await params;
  const via = getVia(id);

  if (!via) notFound();

  return (
    <article>
      {/* nombre, zona, dificultad, desnivel, descripción */}
      {/* enlace "← Volver a vías" */}
    </article>
  );
}