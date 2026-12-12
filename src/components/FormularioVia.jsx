"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { formulario, DIFICULTAD, ZONAS } from "@/lib/schemas";
import { crearViaApi } from "@/services/vias";

const estiloInput = "w-full rounded border border-gray-300 px-3 py-2 focus-visible:outline-2 focus-visible:outline-blue-500";
const estiloError = "mt-1 text-sm text-red-700";

export default function FormularioVia() {
  const router = useRouter();
  const [errorServidor, setErrorServidor] = useState("");

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(formulario),
    defaultValues: {
      nombre: "",
      zona: ZONAS[0],
      dificultad: DIFICULTAD[0],
      desnivel: "",
      lat: "",
      lon: "",
      descripcion: "",
    },
  });

  async function onSubmit(datos) {
    setErrorServidor("");
    try {
      const via = await crearViaApi(datos);
      router.push(`/vias/${via.id}`);
    } catch (e) {
      setErrorServidor(e.message);
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div>
        <label htmlFor="nombre" className="block font-medium">Nombre</label>
        <input
          id="nombre"
          {...register("nombre")}
          aria-invalid={!!errors.nombre}
          aria-describedby={errors.nombre ? "error-nombre" : undefined}
          className={estiloInput}
        />
        {errors.nombre && <p id="error-nombre" role="alert" className={estiloError}>{errors.nombre.message}</p>}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="zona" className="block font-medium">Zona</label>
          <select
            id="zona"
            {...register("zona")}
            aria-invalid={!!errors.zona}
            aria-describedby={errors.zona ? "error-zona" : undefined}
            className={estiloInput}
          >
            {ZONAS.map((z) => <option key={z} value={z}>{z}</option>)}
          </select>
          {errors.zona && <p id="error-zona" role="alert" className={estiloError}>{errors.zona.message}</p>}
        </div>

        <div>
          <label htmlFor="dificultad" className="block font-medium">Dificultad</label>
          <select
            id="dificultad"
            {...register("dificultad")}
            aria-invalid={!!errors.dificultad}
            aria-describedby={errors.dificultad ? "error-dificultad" : undefined}
            className={estiloInput}
          >
            {DIFICULTAD.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
          {errors.dificultad && <p id="error-dificultad" role="alert" className={estiloError}>{errors.dificultad.message}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="desnivel" className="block font-medium">Desnivel (m)</label>
        <input
          id="desnivel"
          type="number"
          {...register("desnivel")}
          aria-invalid={!!errors.desnivel}
          aria-describedby={errors.desnivel ? "error-desnivel" : undefined}
          className={estiloInput}
        />
        {errors.desnivel && <p id="error-desnivel" role="alert" className={estiloError}>{errors.desnivel.message}</p>}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="lat" className="block font-medium">Latitud</label>
          <input
            id="lat"
            type="number"
            step="any"
            {...register("lat")}
            aria-invalid={!!errors.lat}
            aria-describedby={errors.lat ? "error-lat" : undefined}
            className={estiloInput}
          />
          {errors.lat && <p id="error-lat" role="alert" className={estiloError}>{errors.lat.message}</p>}
        </div>

        <div>
          <label htmlFor="lon" className="block font-medium">Longitud</label>
          <input
            id="lon"
            type="number"
            step="any"
            {...register("lon")}
            aria-invalid={!!errors.lon}
            aria-describedby={errors.lon ? "error-lon" : undefined}
            className={estiloInput}
          />
          {errors.lon && <p id="error-lon" role="alert" className={estiloError}>{errors.lon.message}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="descripcion" className="block font-medium">Descripción</label>
        <textarea
          id="descripcion"
          rows={4}
          {...register("descripcion")}
          aria-invalid={!!errors.descripcion}
          aria-describedby={errors.descripcion ? "error-descripcion" : undefined}
          className={estiloInput}
        />
        {errors.descripcion && <p id="error-descripcion" role="alert" className={estiloError}>{errors.descripcion.message}</p>}
      </div>

      {errorServidor && <p role="alert" className="text-red-700">{errorServidor}</p>}

      <button
        disabled={isSubmitting}
        className="cursor-pointer rounded-lg bg-blue-700 px-4 py-2 font-semibold text-white hover:bg-blue-800 focus-visible:ring-2 focus-visible:ring-blue-500 disabled:opacity-50"
      >
        {isSubmitting ? "Creando…" : "Crear vía"}
      </button>
    </form>
  );
}