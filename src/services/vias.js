

export async function crearViaApi(datos) {
    const respuesta = await fetch("/api/vias", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(datos),
    });

    const cuerpo = await respuesta.json();

    if (!respuesta.ok) {
        throw new Error(cuerpo.error ?? "No se pudo crear la vía");
    }

    return cuerpo;
}