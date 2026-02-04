import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Phone, Mail, CheckCircle } from 'lucide-react';

const NeedyPortal = () => {
  const [formData, setFormData] = useState({
    name: '',
    state: '',
    contactPhone: '',
    contactEmail: '',
    needItem: '',
    quantity: '',
    unit: 'Kg',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [emailError, setEmailError] = useState<string>('');

  const user = (() => { try { return JSON.parse(localStorage.getItem('user') || 'null'); } catch { return null; } })();
  const isValidEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

  useEffect(() => {
    const applyDraft = () => {
      try {
        const d = JSON.parse(localStorage.getItem('needyDraft') || 'null');
        if (d && typeof d === 'object') {
          const next = {
            name: String(d.name ?? ''),
            state: String(d.state ?? ''),
            contactPhone: String(d.contactPhone ?? ''),
            contactEmail: String(d.contactEmail ?? ''),
            needItem: String(d.needItem ?? ''),
            quantity: String(d.quantity ?? ''),
            unit: String(d.unit ?? 'Kg'),
          };
          setFormData(next);
          if (next.contactEmail) setEmailError(isValidEmail(next.contactEmail) ? '' : 'Invalid email');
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
    if (name === 'contactEmail') {
      setEmailError(isValidEmail(value) ? '' : 'Invalid email');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidEmail(formData.contactEmail)) {
      setEmailError('Invalid email');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      const entry = {
        id: `NEEDY-${Date.now()}`,
        ...formData,
        quantity: Number(formData.quantity),
        timestamp: new Date().toISOString(),
        status: 'active',
      };
      const existing = JSON.parse(localStorage.getItem('needyRegistry') || '[]');
      localStorage.setItem('needyRegistry', JSON.stringify([...existing, entry]));
      window.dispatchEvent(new CustomEvent('data-update', { detail: 'needy' }));
      setLoading(false);
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormData({ name: '', state: '', contactPhone: '', contactEmail: '', needItem: '', quantity: '', unit: 'Kg' });
        try { localStorage.removeItem('needyDraft'); } catch { void 0; }
      }, 3000);
    }, 1200);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-6 border-b border-gray-100 bg-pink-50/50">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-pink-100 rounded-lg text-pink-700">
            <Heart className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-800">Needy Registration Portal</h2>
            <p className="text-sm text-gray-500">Register needs so NGOs can reach you</p>
          </div>
        </div>
      </div>

      <div className="p-6">
        {(!user || user.role !== 'needy') && (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <h3 className="text-xl font-bold text-gray-800 mb-2">Sign in as Needy</h3>
            <p className="text-gray-500 mb-4">Please sign in or register with the Needy role to enter your details.</p>
            <Link to="/auth" className="px-5 py-2 rounded-lg bg-primary text-white hover:bg-green-700 transition-colors">Go to Sign In</Link>
          </div>
        )}
        {submitted ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="h-16 w-16 bg-pink-100 text-pink-600 rounded-full flex items-center justify-center mb-4">
              <CheckCircle className="h-8 w-8" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Registered Successfully</h3>
            <p className="text-gray-500 max-w-md">Your request is visible to NGOs in your state.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className={`grid grid-cols-1 md:grid-cols-2 gap-6 ${(!user || user.role !== 'needy') ? 'pointer-events-none opacity-50' : ''}`}>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
                <input
                  type="text"
                  name="state"
                  required
                  placeholder="e.g., Tamil Nadu"
                  value={formData.state}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none transition-all"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Contact Phone</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                    <input
                      type="tel"
                      name="contactPhone"
                      required
                      value={formData.contactPhone}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none transition-all"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Contact Email</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                    <input
                      type="email"
                      name="contactEmail"
                      required
                      value={formData.contactEmail}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none transition-all"
                    />
                  </div>
                {emailError && <div className="text-xs text-red-600 mt-1">{emailError}</div>}
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Needed Item</label>
                <input
                  type="text"
                  name="needItem"
                  required
                  value={formData.needItem}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none transition-all"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Quantity</label>
                  <input
                    type="number"
                    name="quantity"
                    required
                    min="1"
                    value={formData.quantity}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Unit</label>
                  <select
                    name="unit"
                    value={formData.unit}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none transition-all"
                  >
                    <option value="Kg">Kg</option>
                    <option value="Tons">Tons</option>
                    <option value="Crates">Crates</option>
                  </select>
                </div>
              </div>
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full flex items-center justify-center py-2.5 px-4 rounded-lg text-white font-medium transition-all ${loading ? 'bg-pink-400 cursor-not-allowed' : 'bg-pink-600 hover:bg-pink-700 shadow-md hover:shadow-lg'}`}
                >
                  {loading ? 'Submitting...' : 'Submit Need'}
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default NeedyPortal;
