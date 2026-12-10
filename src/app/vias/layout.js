export default function ViasLayout({ children }) {
  return (
    <section className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <header className="mb-8 border-b pb-4">
        <h1 className="text-3xl font-bold">Vías de alpinismo</h1>
        <p className="text-gray-600">Sierra de Guadarrama, Gredos y más</p>
      </header>
      {children}
    </section>
  );
}