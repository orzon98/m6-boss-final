'use client'

export default function Error({error, reset}){
    return(
        <div className="flex flex-col items-center">
            <h2>Algo ha fallado</h2>
            <button onClick={reset} className="transition hover:scale-102 cursor-pointer bg-gray-300 rounded-2xl px-4 py-2 mt-3">Reintentar</button>
        </div>
    )
}