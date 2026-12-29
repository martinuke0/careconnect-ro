export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">
          CareConnect RO
        </h1>
        <p className="text-xl text-slate-600 mb-8">
          Găsește îngrijitori verificați pentru părinți și bunici. Fără agenții scumpe, fără grupuri de Facebook haotice.
        </p>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <a href="/familie" className="block p-6 bg-white rounded-xl shadow-sm border hover:shadow-md transition">
            <h2 className="text-2xl font-semibold mb-2">Sunt familie</h2>
            <p className="text-slate-600">Postez ce am nevoie și primesc propuneri de la îngrijitori verificați.</p>
          </a>
          <a href="/ingrijitor" className="block p-6 bg-white rounded-xl shadow-sm border hover:shadow-md transition">
            <h2 className="text-2xl font-semibold mb-2">Sunt îngrijitor</h2>
            <p className="text-slate-600">Înscriu profilul, aleg joburi bune, sunt plătit direct.</p>
          </a>
        </div>

        <div className="bg-white p-6 rounded-xl border">
          <h3 className="font-semibold mb-3">De ce existăm</h3>
          <ul className="space-y-2 text-slate-700">
            <li>• Peste 4 milioane de seniori în România. Serviciile formale acoperă sub 7% din nevoie.</li>
            <li>• Copiii lucrează în alt oraș sau în străinătate. Nu pot fi acolo zilnic.</li>
            <li>• Familiile plătesc mult și au zero control asupra calității.</li>
          </ul>
        </div>
      </div>
    </main>
  )
}
