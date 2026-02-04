import { useMemo, useState } from 'react';
import { PencilLine, Copy, Check, Mic } from 'lucide-react';

const LetterAssistant = () => {
  const [name, setName] = useState('');
  const [role, setRole] = useState('Farmer');
  const [location, setLocation] = useState('');
  const [authority, setAuthority] = useState('Local Food Authority');
  const [purpose, setPurpose] = useState<'assistance'|'surplus'|'distribution'|'quality'|'custom'>('assistance');
  const [crop, setCrop] = useState('');
  const [quantity, setQuantity] = useState('');
  const [unit, setUnit] = useState('Kg');
  const [date, setDate] = useState('');
  const [customLine, setCustomLine] = useState('');
  const [copied, setCopied] = useState(false);
  const [listening, setListening] = useState(false);

  const today = useMemo(() => new Date().toLocaleDateString(), []);

  const opening = useMemo(() => {
    return `To,\n${authority}\n${location}\nDate: ${date || today}\n\nSubject: ${purpose === 'assistance' ? 'Request for Assistance' : purpose === 'surplus' ? 'Offer of Surplus Supply' : purpose === 'distribution' ? 'Request for Distribution Support' : purpose === 'quality' ? 'Quality Issue Report' : 'Request Letter'}\n`;
  }, [authority, location, date, today, purpose]);

  const body = useMemo(() => {
    const who = `${name || '—'} (${role})`;
    const qty = quantity ? `${quantity} ${unit}` : '';
    switch (purpose) {
      case 'assistance':
        return `I, ${who}, from ${location || '—'}, seek assistance for ${crop || 'the current harvest'}. The available quantity is ${qty || '—'}. Kindly support with storage, transport, and fair distribution to nearby needy regions.`;
      case 'surplus':
        return `I, ${who}, wish to offer surplus ${crop || 'produce'} amounting to ${qty || '—'} from ${location || '—'}. Please advise on collection and routing to appropriate distribution centers.`;
      case 'distribution':
        return `I, ${who}, request distribution support for ${crop || 'essential items'} totaling ${qty || '—'} to vulnerable households in ${location || '—'}. Kindly allocate transport and scheduling.`;
      case 'quality':
        return `I, ${who}, report a quality concern related to ${crop || 'the latest batch'} of ${qty || '—'} at ${location || '—'}. Please arrange inspection and guidance on safe handling.`;
      default:
        return customLine || `I, ${who}, request your kind support as per the above details.`;
    }
  }, [purpose, name, role, location, crop, quantity, unit, customLine]);

  const closing = useMemo(() => {
    return `\n\nThank you for your prompt support.\n\nSincerely,\n${name || '—'}\n${role}\n${location || ''}`;
  }, [name, role, location]);

  const letter = `${opening}\n${body}\n${closing}`;

  const copyText = async () => {
    try {
      await navigator.clipboard.writeText(letter);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch { void 0; }
  };

  const parseTranscript = (t: string) => {
    const s = t.toLowerCase();
    const nameMatch = s.match(/name is ([a-zA-Z\s]+)/);
    if (nameMatch) setName(nameMatch[1].trim());
    const locMatch = s.match(/location is ([a-zA-Z\s]+)/) || s.match(/from ([a-zA-Z\s]+)/);
    if (locMatch) setLocation(locMatch[1].trim());
    const authMatch = s.match(/authority is ([a-zA-Z\s]+)/);
    if (authMatch) setAuthority(authMatch[1].trim());
    if (s.includes('purpose assistance')) setPurpose('assistance');
    if (s.includes('purpose surplus')) setPurpose('surplus');
    if (s.includes('purpose distribution')) setPurpose('distribution');
    if (s.includes('purpose quality')) setPurpose('quality');
    const cropMatch = s.match(/crop is ([a-zA-Z\s]+)/) || s.match(/item is ([a-zA-Z\s]+)/);
    if (cropMatch) setCrop(cropMatch[1].trim());
    const qtyMatch = s.match(/quantity is (\d+(\.\d+)?)\s?(kg|kilograms|tons|tonnes|quintals|crates|liters|litres)/);
    if (qtyMatch) {
      setQuantity(qtyMatch[1]);
      const u = qtyMatch[3];
      if (u.includes('kg') || u.includes('kilogram')) setUnit('Kg');
      else if (u.includes('ton')) setUnit('Tons');
      else if (u.includes('quintal')) setUnit('Quintals');
      else if (u.includes('crate')) setUnit('Crates');
      else if (u.includes('lit')) setUnit('Liters');
    }
    const dateMatch = s.match(/date is (\d{4}-\d{2}-\d{2})/) || s.match(/on (\d{4}-\d{2}-\d{2})/);
    if (dateMatch) setDate(dateMatch[1]);
    const customMatch = s.match(/note (.+)$/);
    if (customMatch) setCustomLine(customMatch[1].trim());
  };

  type SpeechRecCtor = new () => any;
  type SRWindow = Window & typeof globalThis & { SpeechRecognition?: SpeechRecCtor; webkitSpeechRecognition?: SpeechRecCtor };
  type Alt = { transcript: string };
  type Result = { 0: Alt };
  type Evt = { results: ArrayLike<Result> };
  const startVoice = () => {
    const SR = (window as SRWindow).SpeechRecognition || (window as SRWindow).webkitSpeechRecognition;
    if (!SR) return;
    const rec = new SR();
    rec.lang = 'en-IN';
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    setListening(true);
    rec.onresult = (e: Evt) => {
      const txt = Array.from(e.results).map((r) => r[0].transcript).join(' ');
      parseTranscript(txt);
    };
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    rec.start();
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-6 border-b border-gray-100 bg-green-50/50">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-green-100 rounded-lg text-green-700">
            <PencilLine className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-800">Letter Assistant</h2>
            <p className="text-sm text-gray-500">Generate a ready-to-send request letter</p>
          </div>
        </div>
      </div>

      <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="space-y-4 lg:col-span-1">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
            <input value={name} onChange={e => setName(e.target.value)} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
            <select value={role} onChange={e => setRole(e.target.value)} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all">
              <option>Farmer</option>
              <option>NGO Representative</option>
              <option>Community Member</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
            <input value={location} onChange={e => setLocation(e.target.value)} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Authority</label>
            <input value={authority} onChange={e => setAuthority(e.target.value)} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Purpose</label>
            <select value={purpose} onChange={e => setPurpose(e.target.value as 'assistance'|'surplus'|'distribution'|'quality'|'custom')} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all">
              <option value="assistance">Request Assistance</option>
              <option value="surplus">Offer Surplus</option>
              <option value="distribution">Request Distribution</option>
              <option value="quality">Report Quality Issue</option>
              <option value="custom">Custom</option>
            </select>
          </div>
          {purpose === 'custom' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Custom Line</label>
              <input value={customLine} onChange={e => setCustomLine(e.target.value)} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all" />
            </div>
          )}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Crop / Item</label>
              <input value={crop} onChange={e => setCrop(e.target.value)} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Quantity</label>
              <input value={quantity} onChange={e => setQuantity(e.target.value)} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Unit</label>
              <select value={unit} onChange={e => setUnit(e.target.value)} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all">
                <option>Kg</option>
                <option>Tons</option>
                <option>Quintals</option>
                <option>Crates</option>
                <option>Liters</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
              <input type="date" value={date} onChange={e => setDate(e.target.value)} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all" />
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-bold text-gray-800">Generated Letter</h3>
            <div className="flex items-center gap-2">
              <button onClick={startVoice} className={`flex items-center gap-2 px-3 py-2 rounded-lg ${listening ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
                <Mic className="h-4 w-4" />
                {listening ? 'Listening…' : 'Voice Fill'}
              </button>
              <button onClick={copyText} className={`flex items-center gap-2 px-3 py-2 rounded-lg ${copied ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>
          <textarea value={letter} readOnly className="w-full h-[380px] font-mono text-sm p-4 border border-gray-200 rounded-lg bg-gray-50" />
        </div>
      </div>
    </div>
  );
};

export default LetterAssistant;
