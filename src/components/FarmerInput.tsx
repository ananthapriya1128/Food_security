import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Sprout, Save, MapPin, CheckCircle } from 'lucide-react';

const FarmerInput = () => {
  const [formData, setFormData] = useState({
    cropType: '',
    quantity: '',
    unit: 'Tons',
    location: '',
    harvestDate: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [lastId, setLastId] = useState<string | null>(null);
  const [confirmedTaken, setConfirmedTaken] = useState(false);

  useEffect(() => {
    const applyDraft = () => {
      try {
        const d = JSON.parse(localStorage.getItem('farmerDraft') || 'null');
        if (d && typeof d === 'object') {
          setFormData(prev => ({
            cropType: String(d.cropType ?? prev.cropType),
            quantity: String(d.quantity ?? prev.quantity),
            unit: String(d.unit ?? prev.unit),
            location: String(d.location ?? prev.location),
            harvestDate: String(d.harvestDate ?? prev.harvestDate),
          }));
        }
      } catch { void 0; }
    };
    applyDraft();
    const handler = () => applyDraft();
    window.addEventListener('draft-update', handler as EventListener);
    return () => window.removeEventListener('draft-update', handler as EventListener);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call to Blockchain
    setTimeout(() => {
      const entry = {
        id: `FARM-${Date.now()}`,
        cropType: formData.cropType,
        quantity: Number(formData.quantity),
        unit: formData.unit,
        location: formData.location,
        harvestDate: formData.harvestDate,
        timestamp: new Date().toISOString(),
        status: 'pending',
      };
      const existing = JSON.parse(localStorage.getItem('farmerHarvests') || '[]');
      localStorage.setItem('farmerHarvests', JSON.stringify([...existing, entry]));
      window.dispatchEvent(new CustomEvent('data-update', { detail: 'farmer' }));
      setLoading(false);
      setSubmitted(true);
      setLastId(entry.id);
      setConfirmedTaken(false);
      
      // Reset after 3 seconds
      setTimeout(() => {
        setSubmitted(false);
        setFormData({
          cropType: '',
          quantity: '',
          unit: 'Tons',
          location: '',
          harvestDate: ''
        });
        try { localStorage.removeItem('farmerDraft'); } catch { void 0; }
      }, 3000);
    }, 1500);
  };

  const user = (() => { try { return JSON.parse(localStorage.getItem('user') || 'null'); } catch { return null; } })();
  type FarmerEntry = {
    id: string;
    cropType: string;
    quantity: number;
    unit: string;
    location: string;
    harvestDate: string;
    timestamp: string;
    status?: string;
    takenTimestamp?: string;
  };
  const confirmTaken = () => {
    try {
      const existing: FarmerEntry[] = JSON.parse(localStorage.getItem('farmerHarvests') || '[]');
      if (!existing.length) return;
      const targetId = lastId || existing[existing.length - 1]?.id;
      const updated = existing.map((e) => e.id === targetId ? { ...e, status: 'taken', takenTimestamp: new Date().toISOString() } : e);
      localStorage.setItem('farmerHarvests', JSON.stringify(updated));
      window.dispatchEvent(new CustomEvent('data-update', { detail: 'farmer' }));
      setConfirmedTaken(true);
    } catch { void 0; }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-6 border-b border-gray-100 bg-green-50/50">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-green-100 rounded-lg text-green-700">
            <Sprout className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-800">Farmer Contribution Portal</h2>
            <p className="text-sm text-gray-500">Log your harvest directly to the TRAE AI Supply Chain</p>
          </div>
        </div>
      </div>

      <div className="p-6">
        {!user && (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <h3 className="text-xl font-bold text-gray-800 mb-2">Sign in required</h3>
            <p className="text-gray-500 mb-4">Please sign in or register to submit your harvest details.</p>
            <Link to="/auth" className="px-5 py-2 rounded-lg bg-primary text-white hover:bg-green-700 transition-colors">Go to Sign In</Link>
          </div>
        )}
        {submitted ? (
          <div className="flex flex-col items-center justify-center py-12 text-center animate-fade-in">
            <div className="h-16 w-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
              <CheckCircle className="h-8 w-8" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Harvest Recorded!</h3>
            <p className="text-gray-500 max-w-md">
              Your data has been successfully verified and added to the blockchain ledger. 
              Smart contracts will now optimize distribution.
            </p>
            <div className="mt-6 px-4 py-2 bg-gray-100 rounded text-xs font-mono text-gray-500">
              Transaction Hash: 0x8f...3a2
            </div>
            <div className="mt-6">
              <button
                onClick={confirmTaken}
                disabled={confirmedTaken}
                className={`px-5 py-2 rounded-lg font-medium transition-colors ${confirmedTaken ? 'bg-gray-300 text-gray-600 cursor-not-allowed' : 'bg-green-600 text-white hover:bg-green-700'}`}
              >
                {confirmedTaken ? 'Confirmed as Taken' : 'Confirm Product Taken'}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className={`grid grid-cols-1 md:grid-cols-2 gap-6 ${!user ? 'pointer-events-none opacity-50' : ''}`}>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Crop Type</label>
                <select 
                  name="cropType" 
                  required
                  value={formData.cropType}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                >
                  <option value="">Select Crop...</option>
                  <option value="Wheat">Wheat</option>
                  <option value="Rice">Rice</option>
                  <option value="Corn">Corn</option>
                  <option value="Soybeans">Soybeans</option>
                  <option value="Potatoes">Potatoes</option>
                  <option value="Tomatoes">Tomatoes</option>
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
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Unit</label>
                  <select 
                    name="unit"
                    value={formData.unit}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                  >
                    <option value="Tons">Tons</option>
                    <option value="Kg">Kg</option>
                    <option value="Quintals">Quintals</option>
                    <option value="Crates">Crates</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Farm Location</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                  <input 
                    type="text" 
                    name="location"
                    required
                    placeholder="Enter region or coordinates"
                    value={formData.location}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Harvest Date</label>
                <input 
                  type="date" 
                  name="harvestDate"
                  required
                  value={formData.harvestDate}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                />
              </div>

              <div className="pt-2">
                <button 
                  type="submit" 
                  disabled={loading}
                  className={`w-full flex items-center justify-center py-2.5 px-4 rounded-lg text-white font-medium transition-colors ${
                    loading ? 'bg-green-400 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700 shadow-md hover:shadow-lg'
                  }`}
                >
                  {loading ? (
                    <span className="flex items-center">
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Verifying on Blockchain...
                    </span>
                  ) : (
                    <span className="flex items-center">
                      <Save className="mr-2 h-5 w-5" />
                      Submit Harvest Log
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

export default FarmerInput;
