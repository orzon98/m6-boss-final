export default async function Tiempo({lat, lon}){
    const respuesta = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,wind_speed_10m_max&timezone=Europe/Madrid&forecast_days=3`);

    if(!respuesta.ok){
        throw new Error("Error al obtener el tiempo");
    }

    const {daily} = await respuesta.json();
   return (
    <ul className="grid gap-4 sm:grid-cols-3">
        {daily.time.map((fecha, i) => (
        <li key={fecha} className="rounded-lg border p-4">
            <p className="font-semibold">{fecha}</p>
            <p>Temperatura: {daily.temperature_2m_min[i]}° / {daily.temperature_2m_max[i]}°</p>
            <p>Precipitación: {daily.precipitation_sum[i]} mm</p>
            <p>Viento: {daily.wind_speed_10m_max[i]} km/h</p>
        </li>
        ))}
    </ul>
    );  
}