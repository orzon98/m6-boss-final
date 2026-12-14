import Link from "next/link";
import { getVias } from "../lib/vias"

export const metadata = {title: "Inicio"}

export default function Home() {
  const destacadas = getVias().slice(0, 3);
  return (
    <main>
      <div className="mx-auto w-full max-w-2xl flex-col items-center m-4 p-4 border rounded-2xl border-gray-200">
        <h1 className="text-2xl font-bold ">Bienvenido a la web de ascension alpinas de España</h1>
        <p className="mt-4">En esta pagina encontraras todo tipo de ascensiones, ya sea de escalada o alpinismo por los diferentes parques de España</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {destacadas.map((via) => (
        <Link
          key={via.id}
          href={`/vias/${via.id}`}
          className="block rounded-xl border border-gray-200 p-5 shadow-sm transition hover:shadow-md focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          <div className="mb-2 flex items-center justify-between">
            <span className="text-sm text-gray-600">{via.zona}</span>
            <span className="rounded-full bg-blue-100 px-2 py-0.5 text-sm font-semibold text-blue-800">
              {via.dificultad}
            </span>
          </div>
          <h3 className="text-lg font-bold">{via.nombre}</h3>
          <p className="text-gray-600">{via.desnivel} m de desnivel</p>
        </Link>
      ))}
    </div>
    </main>
  );
}
