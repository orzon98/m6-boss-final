import Link from "next/link";

export default function ViaNotFound(){
    return(
        <div className="flex flex-col items-center bg-gray-300 p-4">
            <h2>La vía seleccionada no existe</h2>
            <Link href="/vias" className="hover:text-blue-600 hover:underline text-slate-600">← Volver a vías</Link>
        </div>
    )
}