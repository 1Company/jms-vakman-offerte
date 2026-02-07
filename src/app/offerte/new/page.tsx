'use client';

import { useState } from 'react';

interface LineItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
}

const TEMPLATES = {
  loodgieter: {
    name: 'Loodgieter',
    icon: '🔧',
    items: [
      { description: 'Voorrijkosten', unitPrice: 35 },
      { description: 'Arbeid per uur', unitPrice: 55 },
      { description: 'Sifon vervangen', unitPrice: 25 },
      { description: 'Kraan vervangen', unitPrice: 85 },
      { description: 'Leiding reparatie', unitPrice: 45 },
    ]
  },
  elektricien: {
    name: 'Elektricien',
    icon: '⚡',
    items: [
      { description: 'Voorrijkosten', unitPrice: 35 },
      { description: 'Arbeid per uur', unitPrice: 60 },
      { description: 'Stopcontact plaatsen', unitPrice: 35 },
      { description: 'Schakelaar vervangen', unitPrice: 25 },
      { description: 'Lamp aansluiten', unitPrice: 40 },
    ]
  },
  schilder: {
    name: 'Schilder',
    icon: '🎨',
    items: [
      { description: 'Voorrijkosten', unitPrice: 25 },
      { description: 'Arbeid per uur', unitPrice: 45 },
      { description: 'Muur schilderen per m²', unitPrice: 18 },
      { description: 'Kozijn schilderen', unitPrice: 65 },
      { description: 'Deur schilderen', unitPrice: 55 },
    ]
  },
};

export default function NewOffertePage() {
  const [step, setStep] = useState(1);
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    projectDescription: '',
    validDays: 14,
  });
  const [items, setItems] = useState<LineItem[]>([]);
  const [isComplete, setIsComplete] = useState(false);

  const subtotal = items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
  const vat = subtotal * 0.21;
  const total = subtotal + vat;

  const addItem = (desc: string, price: number) => {
    setItems([...items, { id: Date.now().toString(), description: desc, quantity: 1, unitPrice: price }]);
  };

  const updateItem = (id: string, field: string, value: number) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    ));
  };

  const removeItem = (id: string) => {
    setItems(items.filter(item => item.id !== id));
  };

  const handleShare = (method: 'whatsapp' | 'email' | 'copy') => {
    const text = `Offerte voor ${formData.customerName}\n\nProject: ${formData.projectDescription}\nTotaal: €${total.toFixed(2)} incl. BTW\n\nBekijk offerte: https://example.com/offerte/demo`;
    
    if (method === 'whatsapp') {
      window.open(`https://wa.me/${formData.customerPhone.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`);
    } else if (method === 'email') {
      window.open(`mailto:${formData.customerEmail}?subject=Offerte&body=${encodeURIComponent(text)}`);
    } else {
      navigator.clipboard.writeText(text);
      alert('Link gekopieerd!');
    }
  };

  if (isComplete) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-lg p-8 max-w-md w-full text-center">
          <div className="text-6xl mb-4">✅</div>
          <h1 className="text-2xl font-bold mb-2">Offerte Aangemaakt!</h1>
          <p className="text-gray-600 mb-4">OFF-2026-0001</p>
          <div className="bg-green-50 rounded-lg p-4 text-left mb-6">
            <p className="font-semibold">{formData.customerName}</p>
            <p className="text-gray-600">{formData.projectDescription}</p>
            <p className="text-green-600 font-bold mt-2">€{total.toFixed(2)} incl. BTW</p>
          </div>
          <p className="text-sm text-gray-500 mb-4">Deel de offerte:</p>
          <div className="flex gap-2">
            <button 
              onClick={() => handleShare('whatsapp')}
              className="flex-1 py-2 bg-green-500 text-white rounded-lg"
            >
              📱 WhatsApp
            </button>
            <button 
              onClick={() => handleShare('email')}
              className="flex-1 py-2 bg-blue-500 text-white rounded-lg"
            >
              📧 Email
            </button>
            <button 
              onClick={() => handleShare('copy')}
              className="py-2 px-4 border rounded-lg"
            >
              🔗
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-green-600 text-white py-4 sticky top-0 z-10">
        <div className="max-w-lg mx-auto px-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">⚡ Nieuwe Offerte</h1>
          <span className="text-green-200">Stap {step}/3</span>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 py-6">
        {/* Step 1: Template & Customer */}
        {step === 1 && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-semibold mb-4">Kies je vakgebied</h2>
              <div className="grid grid-cols-3 gap-3">
                {Object.entries(TEMPLATES).map(([key, template]) => (
                  <button
                    key={key}
                    onClick={() => setSelectedTemplate(key)}
                    className={`p-4 rounded-lg border-2 text-center transition ${
                      selectedTemplate === key 
                        ? 'border-green-500 bg-green-50' 
                        : 'border-gray-200 hover:border-green-200'
                    }`}
                  >
                    <div className="text-2xl mb-1">{template.icon}</div>
                    <div className="text-sm font-medium">{template.name}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6 space-y-4">
              <h2 className="text-lg font-semibold">Klantgegevens</h2>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Naam *</label>
                <input
                  type="text"
                  value={formData.customerName}
                  onChange={e => setFormData({...formData, customerName: e.target.value})}
                  className="w-full px-3 py-2 border rounded-lg"
                  placeholder="Jan Jansen"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input
                    type="email"
                    value={formData.customerEmail}
                    onChange={e => setFormData({...formData, customerEmail: e.target.value})}
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Telefoon</label>
                  <input
                    type="tel"
                    value={formData.customerPhone}
                    onChange={e => setFormData({...formData, customerPhone: e.target.value})}
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Projectomschrijving *</label>
                <textarea
                  value={formData.projectDescription}
                  onChange={e => setFormData({...formData, projectDescription: e.target.value})}
                  className="w-full px-3 py-2 border rounded-lg"
                  rows={2}
                  placeholder="Badkamer renovatie, nieuwe kranen installeren"
                />
              </div>
            </div>

            <button
              onClick={() => setStep(2)}
              disabled={!selectedTemplate || !formData.customerName || !formData.projectDescription}
              className="w-full py-3 bg-green-600 text-white rounded-lg font-semibold disabled:opacity-50"
            >
              Verder → Offerte items
            </button>
          </div>
        )}

        {/* Step 2: Items */}
        {step === 2 && selectedTemplate && (
          <div className="space-y-4">
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-semibold mb-4">Snel toevoegen</h2>
              <div className="flex flex-wrap gap-2">
                {TEMPLATES[selectedTemplate as keyof typeof TEMPLATES].items.map((item, i) => (
                  <button
                    key={i}
                    onClick={() => addItem(item.description, item.unitPrice)}
                    className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm hover:bg-green-200"
                  >
                    + {item.description}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-semibold mb-4">Offerte regels</h2>
              
              {items.length === 0 ? (
                <p className="text-gray-500 text-center py-4">Voeg items toe hierboven</p>
              ) : (
                <div className="space-y-3">
                  {items.map(item => (
                    <div key={item.id} className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                      <div className="flex-1">
                        <div className="font-medium text-sm">{item.description}</div>
                      </div>
                      <input
                        type="number"
                        value={item.quantity}
                        onChange={e => updateItem(item.id, 'quantity', parseInt(e.target.value) || 1)}
                        className="w-16 px-2 py-1 border rounded text-center text-sm"
                        min="1"
                      />
                      <span className="text-gray-500 text-sm">×</span>
                      <input
                        type="number"
                        value={item.unitPrice}
                        onChange={e => updateItem(item.id, 'unitPrice', parseFloat(e.target.value) || 0)}
                        className="w-20 px-2 py-1 border rounded text-sm"
                      />
                      <span className="font-medium w-20 text-right">
                        €{(item.quantity * item.unitPrice).toFixed(2)}
                      </span>
                      <button onClick={() => removeItem(item.id)} className="text-red-500 p-1">✕</button>
                    </div>
                  ))}
                </div>
              )}

              {/* Totals */}
              {items.length > 0 && (
                <div className="mt-4 pt-4 border-t space-y-2">
                  <div className="flex justify-between">
                    <span>Subtotaal</span>
                    <span>€{subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-500">
                    <span>BTW 21%</span>
                    <span>€{vat.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg">
                    <span>Totaal</span>
                    <span className="text-green-600">€{total.toFixed(2)}</span>
                  </div>
                </div>
              )}
            </div>

            <div className="flex gap-2">
              <button onClick={() => setStep(1)} className="flex-1 py-3 border rounded-lg">
                ← Terug
              </button>
              <button 
                onClick={() => setStep(3)}
                disabled={items.length === 0}
                className="flex-1 py-3 bg-green-600 text-white rounded-lg font-semibold disabled:opacity-50"
              >
                Verder → Controleren
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Review & Send */}
        {step === 3 && (
          <div className="bg-white rounded-xl shadow-sm p-6 space-y-4">
            <h2 className="text-lg font-semibold">Controleer je offerte</h2>
            
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="font-semibold">{formData.customerName}</p>
              <p className="text-gray-600">{formData.projectDescription}</p>
            </div>

            <div className="space-y-2">
              {items.map(item => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span>{item.quantity}× {item.description}</span>
                  <span>€{(item.quantity * item.unitPrice).toFixed(2)}</span>
                </div>
              ))}
              <hr />
              <div className="flex justify-between font-bold">
                <span>Totaal incl. BTW</span>
                <span className="text-green-600">€{total.toFixed(2)}</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Geldig tot</label>
              <select
                value={formData.validDays}
                onChange={e => setFormData({...formData, validDays: parseInt(e.target.value)})}
                className="w-full px-3 py-2 border rounded-lg"
              >
                <option value={7}>7 dagen</option>
                <option value={14}>14 dagen</option>
                <option value={30}>30 dagen</option>
              </select>
            </div>

            <div className="flex gap-2">
              <button onClick={() => setStep(2)} className="flex-1 py-3 border rounded-lg">
                ← Terug
              </button>
              <button 
                onClick={() => setIsComplete(true)}
                className="flex-1 py-3 bg-green-600 text-white rounded-lg font-semibold"
              >
                ✓ Maak Offerte
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
