import { z } from "zod";

export const ZONAS = [
    "Peñalara",
    "Gredos"
];

export const DIFICULTAD = ["F", "PD", "AD", "D", "TD", "ED"];


export const formulario = z.object({
    nombre: z.string().trim().min(1, { message: "El nombre es obligatorio" }),
    zona: z.enum(ZONAS, {message: "Elige una zona de la lista"}),
    dificultad: z.enum(DIFICULTAD, {message: "Elige una dificultad de la lista"}),
    desnivel: z.coerce.number().min(50, "El desnivel minimo son 50 metros"),
    lat: z.coerce.number().min(-90, { error: "Latitud entre -90 y 90" }).max(90, { error: "Latitud entre -90 y 90" }),
    lon: z.coerce.number().min(-180, { error: "Longitud entre -180 y 180" }).max(180, { error: "Longitud entre -180 y 180" }),
    descripcion: z.string().optional()
})