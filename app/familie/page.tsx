'use client'

import { useState } from 'react'

export default function FamiliePage() {
  const [submitted, setSubmitted] = useState(false)

  if (submitted) {
    return (
      <div className="max-w-xl mx-auto p-8 text-center">
        <h1 className="text-2xl font-bold mb-4">Cererea a fost trimisă</h1>
        <p>Te contactăm în maxim 24h cu 2-3 propuneri de îngrijitori. Verifică telefonul și emailul.</p>
      </div>
    )
  }

  return (
    <div className="max-w-xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">Am nevoie de îngrijitor</h1>
      <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true) }} className="space-y-4">
        <div>
          <label className="block text-sm font-medium">Oraș / Județ</label>
          <input required className="w-full border rounded px-3 py-2" placeholder="București, Sector 3" />
        </div>
        <div>
          <label className="block text-sm font-medium">Câte ore pe săptămână?</label>
          <select className="w-full border rounded px-3 py-2">
            <option>10-20</option>
            <option>20-40</option>
            <option>40+ (zilnic)</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium">Ce ai nevoie?</label>
          <textarea required className="w-full border rounded px-3 py-2" rows={4} placeholder="Companie, cumpărături, gătit, igienă ușoară, administrare medicamente..." />
        </div>
        <div>
          <label className="block text-sm font-medium">Telefon</label>
          <input required type="tel" className="w-full border rounded px-3 py-2" />
        </div>
        <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded font-medium">
          Trimite cererea
        </button>
      </form>
    </div>
  )
}
