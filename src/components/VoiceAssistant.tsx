import { useState, useMemo, useContext } from 'react';
import { Mic, Check, Save, Users, Sprout, AlertTriangle } from 'lucide-react';
import { LanguageContext } from '../context/LanguageContext';

type Mode = 'farmer' | 'needy';

const VoiceAssistant = () => {
  const { lang } = useContext(LanguageContext);
  const [mode, setMode] = useState<Mode>('farmer');
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [copied, setCopied] = useState(false);

  const [farmer, setFarmer] = useState({
    cropType: '',
    quantity: '',
    unit: 'Kg',
    location: '',
    harvestDate: ''
  });
  const [needy, setNeedy] = useState({
    name: '',
    state: '',
    contactPhone: '',
    contactEmail: '',
    needItem: '',
    quantity: '',
    unit: 'Kg'
  });
  const allowedUnits = useMemo(() => ['Kg','Tons','Quintals','Crates','Liters'], []);
  const isPosNum = (s: string) => /^\d+(\.\d+)?$/.test(s) && Number(s) > 0;
  const validEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  const validPhone = (v: string) => /^\+?\d{7,}$/.test(v);
  const validDate = (v: string) => {
    if (!v) return false;
    const d = new Date(v);
    return !Number.isNaN(d.getTime());
  };
  const farmerIssues = useMemo(() => {
    const issues: string[] = [];
    if (!farmer.cropType.trim()) issues.push('Crop is required');
    if (!isPosNum(farmer.quantity)) issues.push('Quantity must be a positive number');
    if (!allowedUnits.includes(farmer.unit)) issues.push('Unit must be valid');
    if (!farmer.location.trim()) issues.push('Location is required');
    if (!validDate(farmer.harvestDate)) issues.push('Harvest date must be valid');
    return issues;
  }, [farmer, allowedUnits]);
  const needyIssues = useMemo(() => {
    const issues: string[] = [];
    if (!needy.name.trim()) issues.push('Name is required');
    if (!needy.state.trim()) issues.push('State is required');
    if (!validPhone(needy.contactPhone)) issues.push('Phone must be valid');
    if (!validEmail(needy.contactEmail)) issues.push('Email must be valid');
    if (!needy.needItem.trim()) issues.push('Need item is required');
    if (!isPosNum(needy.quantity)) issues.push('Quantity must be a positive number');
    if (!allowedUnits.includes(needy.unit)) issues.push('Unit must be valid');
    return issues;
  }, [needy, allowedUnits]);

  const srLang = useMemo(() => {
    if (lang === 'ta') return 'ta-IN';
    if (lang === 'hi') return 'hi-IN';
    return 'en-IN';
  }, [lang]);

  type SpeechRecCtor = new () => any;
  type SRWindow = Window & typeof globalThis & { SpeechRecognition?: SpeechRecCtor; webkitSpeechRecognition?: SpeechRecCtor };
  type Alt = { transcript: string };
  type Result = { 0: Alt };
  type Evt = { results: ArrayLike<Result> };
  const startVoice = () => {
    const SR = (window as SRWindow).SpeechRecognition || (window as SRWindow).webkitSpeechRecognition;
    if (!SR) return;
    const rec = new SR();
    rec.lang = srLang;
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    setListening(true);
    rec.onresult = (e: Evt) => {
      const txt = Array.from(e.results).map((r) => r[0].transcript).join(' ');
      setTranscript(txt);
      parse(txt);
    };
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    rec.start();
  };

  const parse = (t: string) => {
    const s = t.toLowerCase();
    const qtyMatch = s.match(/(\d+(\.\d+)?)\s?(kg|kilograms|tons|tonnes|quintals|crates|liters|litres)/);
    const unitFrom = (u?: string) => {
      if (!u) return undefined;
      if (u.includes('kg') || u.includes('kilogram')) return 'Kg';
      if (u.includes('ton')) return 'Tons';
      if (u.includes('quintal')) return 'Quintals';
      if (u.includes('crate')) return 'Crates';
      if (u.includes('lit')) return 'Liters';
      return undefined;
    };
    if (mode === 'farmer') {
      const crop = s.match(/(rice|wheat|vegetable|pulses|corn|cotton)/);
      const loc = s.match(/(from|at)\s+([a-zA-Z\s]+)/);
      const date = s.match(/(\d{4}-\d{2}-\d{2})/);
      setFarmer(f => ({
        cropType: crop ? crop[1] : f.cropType,
        quantity: qtyMatch ? qtyMatch[1] : f.quantity,
        unit: qtyMatch ? (unitFrom(qtyMatch[3]) || f.unit) : f.unit,
        location: loc ? loc[2].trim() : f.location,
        harvestDate: date ? date[1] : f.harvestDate
      }));
    } else {
      const name = s.match(/name\s+is\s+([a-zA-Z\s]+)/);
      const state = s.match(/state\s+is\s+([a-zA-Z\s]+)/);
      const phone = s.match(/(\+?\d{7,})/);
      const email = s.match(/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/);
      const item = s.match(/(need|require)\s+([a-zA-Z\s]+)/);
      setNeedy(n => ({
        name: name ? name[1].trim() : n.name,
        state: state ? state[1].trim() : n.state,
        contactPhone: phone ? phone[1] : n.contactPhone,
        contactEmail: email ? email[0] : n.contactEmail,
        needItem: item ? item[2].trim() : n.needItem,
        quantity: qtyMatch ? qtyMatch[1] : n.quantity,
        unit: qtyMatch ? (unitFrom(qtyMatch[3]) || n.unit) : n.unit
      }));
    }
  };

  const saveFarmer = () => {
    const entry = {
      id: `F-${Date.now()}`,
      cropType: farmer.cropType,
      quantity: Number(farmer.quantity || 0),
      unit: farmer.unit,
      location: farmer.location,
      harvestDate: farmer.harvestDate,
      timestamp: new Date().toISOString()
    };
    try {
      const existing = JSON.parse(localStorage.getItem('farmerHarvests') || '[]');
      existing.push(entry);
      localStorage.setItem('farmerHarvests', JSON.stringify(existing));
      window.dispatchEvent(new CustomEvent('data-update', { detail: 'farmer' }));
    } catch { void 0; }
  };

  const saveNeedy = () => {
    const entry = {
      id: `N-${Date.now()}`,
      name: needy.name,
      state: needy.state,
      contactPhone: needy.contactPhone,
      contactEmail: needy.contactEmail,
      needItem: needy.needItem,
      quantity: Number(needy.quantity || 0),
      unit: needy.unit,
      timestamp: new Date().toISOString()
    };
    try {
      const existing = JSON.parse(localStorage.getItem('needyRegistry') || '[]');
      existing.push(entry);
      localStorage.setItem('needyRegistry', JSON.stringify(existing));
      window.dispatchEvent(new CustomEvent('data-update', { detail: 'needy' }));
    } catch { void 0; }
  };

  const copyText = async () => {
    try {
      await navigator.clipboard.writeText(transcript);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch { void 0; }
  };
  const applyFarmerDraft = () => {
    const draft = {
      cropType: farmer.cropType,
      quantity: farmer.quantity,
      unit: farmer.unit,
      location: farmer.location,
      harvestDate: farmer.harvestDate
    };
    try {
      localStorage.setItem('farmerDraft', JSON.stringify(draft));
    } catch { void 0; }
    window.dispatchEvent(new CustomEvent('draft-update', { detail: 'farmer' }));
    window.location.hash = '#farmer-input';
  };
  const applyNeedyDraft = () => {
    const draft = {
      name: needy.name,
      state: needy.state,
      contactPhone: needy.contactPhone,
      contactEmail: needy.contactEmail,
      needItem: needy.needItem,
      quantity: needy.quantity,
      unit: needy.unit
    };
    try {
      localStorage.setItem('needyDraft', JSON.stringify(draft));
    } catch { void 0; }
    window.dispatchEvent(new CustomEvent('draft-update', { detail: 'needy' }));
    window.location.hash = '#needy-portal';
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-6 border-b border-gray-100 bg-indigo-50/50">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-100 rounded-lg text-indigo-700">
            <Mic className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-800">Voice Assistant</h2>
            <p className="text-sm text-gray-500">Speak details in your selected language</p>
          </div>
        </div>
      </div>

      <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setMode('farmer')}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg border ${mode === 'farmer' ? 'bg-green-50 border-green-200 text-green-700' : 'bg-white border-gray-200 text-gray-700'}`}
            >
              <Sprout className="h-4 w-4" /> Farmer
            </button>
            <button
              onClick={() => setMode('needy')}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg border ${mode === 'needy' ? 'bg-pink-50 border-pink-200 text-pink-700' : 'bg-white border-gray-200 text-gray-700'}`}
            >
              <Users className="h-4 w-4" /> Needy
            </button>
          </div>
          <div className="space-y-3">
            {mode === 'farmer' ? (
              <>
                <input value={farmer.cropType} onChange={e => setFarmer({ ...farmer, cropType: e.target.value })} placeholder="Crop" className="w-full px-3 py-2 border border-gray-200 rounded-lg" />
                <div className="grid grid-cols-2 gap-3">
                  <input value={farmer.quantity} onChange={e => setFarmer({ ...farmer, quantity: e.target.value })} placeholder="Quantity" className="w-full px-3 py-2 border border-gray-200 rounded-lg" />
                  <select value={farmer.unit} onChange={e => setFarmer({ ...farmer, unit: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-lg">
                    <option>Kg</option><option>Tons</option><option>Quintals</option><option>Crates</option><option>Liters</option>
                  </select>
                </div>
                <input value={farmer.location} onChange={e => setFarmer({ ...farmer, location: e.target.value })} placeholder="Location" className="w-full px-3 py-2 border border-gray-200 rounded-lg" />
                <input type="date" value={farmer.harvestDate} onChange={e => setFarmer({ ...farmer, harvestDate: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-lg" />
                {farmerIssues.length > 0 && (
                  <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
                    <div className="flex items-center gap-2 mb-1"><AlertTriangle className="h-4 w-4" /> {farmerIssues.length} issue(s) to fix</div>
                    <ul className="list-disc pl-5">
                      {farmerIssues.map((i, idx) => (<li key={idx}>{i}</li>))}
                    </ul>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <button onClick={applyFarmerDraft} disabled={farmerIssues.length > 0} className={`flex items-center gap-2 px-3 py-2 rounded-lg ${farmerIssues.length > 0 ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
                    Send to Farmer Portal
                  </button>
                  <button onClick={saveFarmer} disabled={farmerIssues.length > 0} className={`flex items-center gap-2 px-3 py-2 rounded-lg ${farmerIssues.length > 0 ? 'bg-green-300 text-white cursor-not-allowed' : 'bg-primary text-white hover:bg-green-700'}`}>
                    <Save className="h-4 w-4" /> Save Farmer Entry
                  </button>
                </div>
              </>
            ) : (
              <>
                <input value={needy.name} onChange={e => setNeedy({ ...needy, name: e.target.value })} placeholder="Name" className="w-full px-3 py-2 border border-gray-200 rounded-lg" />
                <input value={needy.state} onChange={e => setNeedy({ ...needy, state: e.target.value })} placeholder="State" className="w-full px-3 py-2 border border-gray-200 rounded-lg" />
                <input value={needy.contactPhone} onChange={e => setNeedy({ ...needy, contactPhone: e.target.value })} placeholder="Phone" className="w-full px-3 py-2 border border-gray-200 rounded-lg" />
                <input value={needy.contactEmail} onChange={e => setNeedy({ ...needy, contactEmail: e.target.value })} placeholder="Email" className="w-full px-3 py-2 border border-gray-200 rounded-lg" />
                <input value={needy.needItem} onChange={e => setNeedy({ ...needy, needItem: e.target.value })} placeholder="Need Item" className="w-full px-3 py-2 border border-gray-200 rounded-lg" />
                <div className="grid grid-cols-2 gap-3">
                  <input value={needy.quantity} onChange={e => setNeedy({ ...needy, quantity: e.target.value })} placeholder="Quantity" className="w-full px-3 py-2 border border-gray-200 rounded-lg" />
                  <select value={needy.unit} onChange={e => setNeedy({ ...needy, unit: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-lg">
                    <option>Kg</option><option>Tons</option><option>Quintals</option><option>Crates</option><option>Liters</option>
                  </select>
                </div>
                {needyIssues.length > 0 && (
                  <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
                    <div className="flex items-center gap-2 mb-1"><AlertTriangle className="h-4 w-4" /> {needyIssues.length} issue(s) to fix</div>
                    <ul className="list-disc pl-5">
                      {needyIssues.map((i, idx) => (<li key={idx}>{i}</li>))}
                    </ul>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <button onClick={applyNeedyDraft} disabled={needyIssues.length > 0} className={`flex items-center gap-2 px-3 py-2 rounded-lg ${needyIssues.length > 0 ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
                    Send to Needy Portal
                  </button>
                  <button onClick={saveNeedy} disabled={needyIssues.length > 0} className={`flex items-center gap-2 px-3 py-2 rounded-lg ${needyIssues.length > 0 ? 'bg-green-300 text-white cursor-not-allowed' : 'bg-primary text-white hover:bg-green-700'}`}>
                    <Save className="h-4 w-4" /> Save Needy Entry
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Mic className="h-4 w-4 text-indigo-600" />
              <span className="text-sm text-gray-700">Recognition language: {srLang}</span>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={startVoice} className={`flex items-center gap-2 px-3 py-2 rounded-lg ${listening ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
                <Mic className="h-4 w-4" />
                {listening ? 'Listening…' : 'Voice Fill'}
              </button>
              <button onClick={copyText} className={`flex items-center gap-2 px-3 py-2 rounded-lg ${copied ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
                {copied ? <Check className="h-4 w-4" /> : <Check className="h-4 w-4" />}
                {copied ? 'Copied' : 'Copy Transcript'}
              </button>
            </div>
          </div>
          <textarea value={transcript} readOnly className="w-full h-[300px] font-mono text-sm p-4 border border-gray-200 rounded-lg bg-gray-50" />
        </div>
      </div>
    </div>
  );
};

export default VoiceAssistant;
