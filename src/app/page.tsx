'use client';

import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <div className="bg-gradient-to-br from-green-600 to-emerald-700 text-white">
        <div className="max-w-6xl mx-auto px-4 py-20 text-center">
          <h1 className="text-5xl font-bold mb-6">⚡ SnelOfferte</h1>
          <p className="text-xl mb-8 text-green-100">
            Professionele offertes in 5 minuten.
            <br />Templates per vakgebied. Direct delen via WhatsApp.
          </p>
          <div className="flex gap-4 justify-center">
            <Link 
              href="/offerte/new"
              className="bg-white text-green-700 px-8 py-3 rounded-lg font-semibold hover:bg-green-50"
            >
              Nieuwe Offerte
            </Link>
            <Link 
              href="/admin"
              className="border-2 border-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10"
            >
              Mijn Offertes
            </Link>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Van 2 uur naar 5 minuten</h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="text-4xl mb-4">📝</div>
            <h3 className="text-xl font-semibold mb-2">Slimme Templates</h3>
            <p className="text-gray-600">
              Kant-en-klare templates voor loodgieters, elektriciens, schilders en meer.
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="text-4xl mb-4">📦</div>
            <h3 className="text-xl font-semibold mb-2">Materiaalbibliotheek</h3>
            <p className="text-gray-600">
              Standaard prijzen voor veelgebruikt materiaal. Snel toevoegen.
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="text-4xl mb-4">📲</div>
            <h3 className="text-xl font-semibold mb-2">Direct Delen</h3>
            <p className="text-gray-600">
              Verstuur via WhatsApp, email of deel de link. Klant accepteert online.
            </p>
          </div>
        </div>
      </div>

      {/* Templates Preview */}
      <div className="bg-gray-100 py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">Templates per Vakgebied</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: '🔧', name: 'Loodgieter' },
              { icon: '⚡', name: 'Elektricien' },
              { icon: '🎨', name: 'Schilder' },
              { icon: '🪚', name: 'Timmerman' },
              { icon: '🏠', name: 'Dakdekker' },
              { icon: '🌡️', name: 'CV Monteur' },
              { icon: '🧱', name: 'Metselaar' },
              { icon: '🔩', name: 'Algemeen' },
            ].map(t => (
              <div key={t.name} className="bg-white p-4 rounded-lg text-center border hover:shadow-md transition">
                <div className="text-3xl mb-2">{t.icon}</div>
                <div className="font-medium">{t.name}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pricing */}
      <div className="py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Simpele Prijzen</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm border">
              <h3 className="text-xl font-semibold mb-2">Basis</h3>
              <div className="text-4xl font-bold text-green-600 mb-4">€19<span className="text-lg text-gray-500">/mnd</span></div>
              <ul className="space-y-2 text-gray-600">
                <li>✓ Onbeperkt offertes</li>
                <li>✓ Alle templates</li>
                <li>✓ PDF export</li>
                <li>✓ WhatsApp delen</li>
              </ul>
            </div>
            <div className="bg-green-600 text-white p-8 rounded-xl shadow-lg">
              <h3 className="text-xl font-semibold mb-2">Pro</h3>
              <div className="text-4xl font-bold mb-4">€39<span className="text-lg text-green-200">/mnd</span></div>
              <ul className="space-y-2 text-green-100">
                <li>✓ Alles van Basis</li>
                <li>✓ Eigen materiaallijst</li>
                <li>✓ Online acceptatie</li>
                <li>✓ Digitale handtekening</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <footer className="bg-gray-800 text-gray-400 py-8">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p>© 2026 SnelOfferte - Een JMS Product</p>
        </div>
      </footer>
    </main>
  );
}
