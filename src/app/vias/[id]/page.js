import { notFound } from "next/navigation";
import Link from "next/link";
import { getVia } from "@/lib/vias";
import Tiempo from "@/components/Tiempo";
import { Suspense } from "react";



export default async function ViaPage({ params }) {
  const { id } = await params;
  const via = getVia(id);

  if (!via) notFound();

  return (
    <article className="space-y-6">
        <Link href="/vias" className="text-sm text-blue-700 hover:underline focus-visible:underline">
            ← Volver a vías
        </Link>

        <header>
            <h2 className="text-3xl font-bold">{via.nombre}</h2>
            <p className="text-gray-600">{via.zona}</p>
        </header>

        <dl className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            <div className="rounded-lg border p-4">
            <dt className="text-sm text-gray-600">Dificultad</dt>
            <dd className="text-xl font-semibold">{via.dificultad}</dd>
            </div>
            <div className="rounded-lg border p-4">
            <dt className="text-sm text-gray-600">Desnivel</dt>
            <dd className="text-xl font-semibold">{via.desnivel} m</dd>
            </div>
            <div className="rounded-lg border p-4">
            <dt className="text-sm text-gray-600">Coordenadas</dt>
            <dd className="text-xl font-semibold">{via.lat}, {via.lon}</dd>
            </div>
        </dl>

        <p className="leading-relaxed">{via.descripcion}</p>
        <h3 className="text-2xl font-bold">Pronóstico</h3>
        <Suspense fallback={<p>Cargando previsión…</p>}>
            <Tiempo lat={via.lat} lon={via.lon} />
        </Suspense>

    </article>
  );
}