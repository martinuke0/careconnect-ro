'use client'

import { useState } from 'react'

export default function IngrijitorPage() {
  const [submitted, setSubmitted] = useState(false)

  if (submitted) {
    return (
      <div className="max-w-xl mx-auto p-8 text-center">
        <h1 className="text-2xl font-bold mb-4">Profilul a fost trimis</h1>
        <p>Te verificăm și te contactăm când apar cazuri potrivite în zona ta.</p>
      </div>
    )
  }

  return (
    <div className="max-w-xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">Devino îngrijitor</h1>
      <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true) }} className="space-y-4">
        <div>
          <label className="block text-sm font-medium">Nume</label>
          <input required className="w-full border rounded px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium">Orașe în care lucrezi</label>
          <input required className="w-full border rounded px-3 py-2" placeholder="București, Ilfov, Ploiești" />
        </div>
        <div>
          <label className="block text-sm font-medium">Experiență (ani)</label>
          <input type="number" className="w-full border rounded px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium">Tarif orientativ / oră (RON)</label>
          <input type="number" className="w-full border rounded px-3 py-2" placeholder="35-50" />
        </div>
        <div>
          <label className="block text-sm font-medium">Telefon</label>
          <input required type="tel" className="w-full border rounded px-3 py-2" />
        </div>
        <button type="submit" className="w-full bg-green-600 text-white py-3 rounded font-medium">
          Trimite profilul
        </button>
      </form>
    </div>
  )
}
