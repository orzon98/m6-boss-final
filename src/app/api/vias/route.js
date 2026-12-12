import { NextResponse } from "next/server";
import { z } from "zod";
import { formulario } from "@/lib/schemas";
import { getVias, getVia, crearVia, generarId } from "@/lib/vias";

export async function GET(){
    const vias = getVias();
    return NextResponse.json(vias);
}

export async function POST(request) {
    let body;
    try{
        body = await request.json();
    }catch{
        return NextResponse.json({error: "JSON invalido"}, {status: 400});
    }

    const resultado = formulario.safeParse(body);
    if(!resultado.success){
        return NextResponse.json({
            errores: z.flattenError(resultado.error).fieldErrors},
            {status: 400}
        );
    }

    const id = generarId(resultado.data.nombre);
    if (!id) {
        return NextResponse.json({ error: "El nombre debe tener letras o números" }, { status: 400 });
    }
    if (getVia(id)) {
        return NextResponse.json({ error: "Ya existe una vía con ese nombre" }, { status: 409 });
    }

    // 4. Guardar y devolver
    const via = crearVia({ id, ...resultado.data });
    return NextResponse.json(via, { status: 201 });
}