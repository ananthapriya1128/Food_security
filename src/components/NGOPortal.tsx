import { useState } from 'react';
import { Link } from 'react-router-dom';
import { HandHeart, Send, MapPin, CheckCircle } from 'lucide-react';

const NGOPortal = () => {
  type NGODistribution = {
    id: string;
    item: string;
    quantity: number;
    unit: string;
    target: string;
    dispatchDate: string;
    campaign: string;
    timestamp: string;
    status?: string;
    takenTimestamp?: string;
  };
  const [formData, setFormData] = useState({
    item: '',
    quantity: '',
    unit: 'Tons',
    target: '',
    dispatchDate: '',
    campaign: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [lastId, setLastId] = useState<string | null>(null);
  const [confirmedTaken, setConfirmedTaken] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      const entry = {
        id: `NGO-${Date.now()}`,
        item: formData.item,
        quantity: Number(formData.quantity),
        unit: formData.unit,
        target: formData.target,
        dispatchDate: formData.dispatchDate,
        campaign: formData.campaign,
        timestamp: new Date().toISOString(),
        status: 'pending',
      };
      const existing = JSON.parse(localStorage.getItem('ngoDistributions') || '[]');
      localStorage.setItem('ngoDistributions', JSON.stringify([...existing, entry]));
      window.dispatchEvent(new CustomEvent('data-update', { detail: 'ngo' }));
      setLoading(false);
      setSubmitted(true);
      setLastId(entry.id);
      setConfirmedTaken(false);
      setTimeout(() => {
        setSubmitted(false);
        setFormData({
          item: '',
          quantity: '',
          unit: 'Tons',
          target: '',
          dispatchDate: '',
          campaign: ''
        });
      }, 3000);
    }, 1500);
  };

  const user = (() => { try { return JSON.parse(localStorage.getItem('user') || 'null'); } catch { return null; } })();
  const confirmTaken = () => {
    try {
      const existing: NGODistribution[] = JSON.parse(localStorage.getItem('ngoDistributions') || '[]');
      if (!existing.length) return;
      const targetId = lastId || existing[existing.length - 1]?.id;
      const updated = existing.map((e: NGODistribution) => e.id === targetId ? { ...e, status: 'taken', takenTimestamp: new Date().toISOString() } : e);
      localStorage.setItem('ngoDistributions', JSON.stringify(updated));
      window.dispatchEvent(new CustomEvent('data-update', { detail: 'ngo' }));
      setConfirmedTaken(true);
    } catch { void 0; }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-6 border-b border-gray-100 bg-blue-50/50">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-100 rounded-lg text-blue-700">
            <HandHeart className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-800">NGO Distribution Portal</h2>
            <p className="text-sm text-gray-500">Plan and log distributions to target regions</p>
          </div>
        </div>
      </div>

      <div className="p-6">
        {!user && (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <h3 className="text-xl font-bold text-gray-800 mb-2">Sign in required</h3>
            <p className="text-gray-500 mb-4">Please sign in or register to submit your NGO distribution details.</p>
            <Link to="/auth" className="px-5 py-2 rounded-lg bg-primary text-white hover:bg-green-700 transition-colors">Go to Sign In</Link>
          </div>
        )}
        {submitted ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="h-16 w-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-4">
              <CheckCircle className="h-8 w-8" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Distribution Scheduled</h3>
            <p className="text-gray-500 max-w-md">
              Your distribution has been recorded and linked to the ledger. Routing will optimize the delivery.
            </p>
            <div className="mt-6 px-4 py-2 bg-gray-100 rounded text-xs font-mono text-gray-500">
              Reference: NGO-DIST-2026
            </div>
            <div className="mt-6">
              <button
                onClick={confirmTaken}
                disabled={confirmedTaken}
                className={`px-5 py-2 rounded-lg font-medium transition-colors ${confirmedTaken ? 'bg-gray-300 text-gray-600 cursor-not-allowed' : 'bg-blue-600 text-white hover:bg-blue-700'}`}
              >
                {confirmedTaken ? 'Confirmed as Taken' : 'Confirm Product Taken'}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className={`grid grid-cols-1 md:grid-cols-2 gap-6 ${!user ? 'pointer-events-none opacity-50' : ''}`}>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Food Item</label>
                <select
                  name="item"
                  required
                  value={formData.item}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                >
                  <option value="">Select Item...</option>
                  <option value="Rice">Rice</option>
                  <option value="Wheat">Wheat</option>
                  <option value="Vegetables">Vegetables</option>
                  <option value="Pulses">Pulses</option>
                  <option value="Milk">Milk</option>
                  <option value="Oil">Oil</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Quantity</label>
                  <input
                    type="number"
                    name="quantity"
                    required
                    min="1"
                    placeholder="0"
                    value={formData.quantity}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Unit</label>
                  <select
                    name="unit"
                    value={formData.unit}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  >
                    <option value="Tons">Tons</option>
                    <option value="Kg">Kg</option>
                    <option value="Crates">Crates</option>
                    <option value="Liters">Liters</option>
                  </select>
                </div>
              </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Target Location</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    name="target"
                    required
                    placeholder="Enter region or coordinates"
                    value={formData.target}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Dispatch Date</label>
                  <input
                    type="date"
                    name="dispatchDate"
                    required
                    value={formData.dispatchDate}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Campaign Name</label>
                  <input
                    type="text"
                    name="campaign"
                    placeholder="Optional"
                    value={formData.campaign}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full flex items-center justify-center py-2.5 px-4 rounded-lg text-white font-medium transition-all ${
                    loading ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 shadow-md hover:shadow-lg'
                  }`}
                >
                  {loading ? (
                    <span className="flex items-center">
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Scheduling distribution...
                    </span>
                  ) : (
                    <span className="flex items-center">
                      <Send className="mr-2 h-5 w-5" />
                      Submit Distribution Plan
                    </span>
                  )}
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default NGOPortal;
