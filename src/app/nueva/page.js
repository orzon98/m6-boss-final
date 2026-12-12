import FormularioVia from "@/components/FormularioVia";

export const metadata = {
  title: "Nueva vía",
};

export default function NuevaViaPage() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
      <h1 className="mb-2 text-3xl font-bold">Nueva vía</h1>
      <p className="mb-8 text-gray-600">Añade una vía con sus datos y coordenadas.</p>
      <FormularioVia />
    </main>
  );
}