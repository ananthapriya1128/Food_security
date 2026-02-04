import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Users, Sprout, Phone, Mail } from 'lucide-react';

const StateView = () => {
  const user = (() => { try { return JSON.parse(localStorage.getItem('user') || 'null'); } catch { return null; } })();
  type FarmerHarvest = {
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
  type NeedyEntry = {
    id: string;
    name: string;
    state: string;
    contactPhone: string;
    contactEmail: string;
    needItem: string;
    quantity: number;
    unit: string;
    timestamp: string;
    status?: string;
  };
  const farmerHarvests: FarmerHarvest[] = useMemo(() => {
    try { return JSON.parse(localStorage.getItem('farmerHarvests') || '[]'); } catch { return []; }
  }, []);
  const needyRegistry: NeedyEntry[] = useMemo(() => {
    try { return JSON.parse(localStorage.getItem('needyRegistry') || '[]'); } catch { return []; }
  }, []);

  const allStates = useMemo(() => {
    const fromFarmers = farmerHarvests.map((e) => (e.location || '').trim());
    const fromNeedy = needyRegistry.map((e) => (e.state || '').trim());
    const merged = [...fromFarmers, ...fromNeedy].filter(Boolean);
    const uniq = Array.from(new Set(merged));
    return uniq.sort((a, b) => a.localeCompare(b));
  }, [farmerHarvests, needyRegistry]);
  const [selectedState, setSelectedState] = useState<string>(allStates[0] || '');
  const [cropFilter, setCropFilter] = useState<string>('');
  const [needFilter, setNeedFilter] = useState<string>('');

  const farmersInState = useMemo(() => farmerHarvests.filter((e) => (e.location || '').toLowerCase().includes((selectedState || '').toLowerCase())), [farmerHarvests, selectedState]);
  const needyInState = useMemo(() => needyRegistry.filter((e) => (e.state || '').toLowerCase() === (selectedState || '').toLowerCase()), [needyRegistry, selectedState]);
  const farmersFiltered = useMemo(() => farmersInState.filter(e => (e.cropType || '').toLowerCase().includes(cropFilter.toLowerCase())), [farmersInState, cropFilter]);
  const needyFiltered = useMemo(() => needyInState.filter(e => (e.needItem || '').toLowerCase().includes(needFilter.toLowerCase())), [needyInState, needFilter]);

  const toKg = (q: number, unit: string) => {
    switch (unit) {
      case 'Tons': return q * 1000;
      case 'Kg': return q;
      case 'Quintals': return q * 100;
      case 'Crates': return q * 25;
      default: return q;
    }
  };
  const totalFarmerKg = farmersInState.reduce((sum: number, e: FarmerHarvest) => sum + toKg(Number(e.quantity), e.unit), 0);
  const downloadCSV = (rows: string[][], filename: string) => {
    const csv = rows.map(r => r.map(f => `"${String(f).replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };
  const exportFarmersCSV = () => {
    const header = ['id','cropType','quantity','unit','location','harvestDate','timestamp','status'];
    const rows = [header, ...farmersFiltered.map(e => [e.id, e.cropType, String(e.quantity), e.unit, e.location, e.harvestDate, e.timestamp, e.status || ''])];
    downloadCSV(rows, `farmers_${(selectedState || 'all').replace(/\\s+/g,'_')}.csv`);
  };
  const exportNeedyCSV = () => {
    const header = ['id','name','state','contactPhone','contactEmail','needItem','quantity','unit','timestamp','status'];
    const rows = [header, ...needyFiltered.map(e => [e.id, e.name, e.state, e.contactPhone, e.contactEmail, e.needItem, String(e.quantity), e.unit, e.timestamp, e.status || ''])];
    downloadCSV(rows, `needy_${(selectedState || 'all').replace(/\\s+/g,'_')}.csv`);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-6 border-b border-gray-100 bg-indigo-50/50">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-100 rounded-lg text-indigo-700">
            <MapPin className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-800">NGO State View</h2>
            <p className="text-sm text-gray-500">View farmers and needy registered in a state</p>
          </div>
        </div>
      </div>

      <div className="p-6">
        {(!user || user.role !== 'ngo') && (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <h3 className="text-xl font-bold text-gray-800 mb-2">Sign in as NGO</h3>
            <p className="text-gray-500 mb-4">Please sign in or register with the NGO role to access state view.</p>
            <Link to="/auth" className="px-5 py-2 rounded-lg bg-primary text-white hover:bg-green-700 transition-colors">Go to Sign In</Link>
          </div>
        )}

        <div className={`space-y-6 ${(!user || user.role !== 'ngo') ? 'pointer-events-none opacity-50' : ''}`}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Select State</label>
              <input
                list="states"
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
                placeholder="Enter or choose state"
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
              />
              <datalist id="states">
                {allStates.map((s) => <option key={s} value={s} />)}
              </datalist>
            </div>
            <div className="md:col-span-2">
              <div className="flex items-center gap-3">
                <div className="flex-1 bg-indigo-50 border border-indigo-100 rounded-lg p-3 text-sm text-indigo-700">
                  Total farmer registered amount: <span className="font-bold">{(totalFarmerKg/1000).toLocaleString(undefined, { maximumFractionDigits: 1 })} Tons</span>
                </div>
                <button onClick={exportFarmersCSV} className="px-3 py-2 rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 text-xs font-medium">Export Farmers CSV</button>
                <button onClick={exportNeedyCSV} className="px-3 py-2 rounded-lg text-white bg-pink-600 hover:bg-pink-700 text-xs font-medium">Export Needy CSV</button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border border-gray-100 rounded-lg p-4">
              <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center">
                <Sprout className="h-5 w-5 text-green-600 mr-2" />
                Farmers in {selectedState || '—'}
              </h3>
              <div className="mb-3">
                <input
                  value={cropFilter}
                  onChange={(e) => setCropFilter(e.target.value)}
                  placeholder="Filter by crop type"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                />
              </div>
              <div className="space-y-3">
                {farmersFiltered.length === 0 ? (
                  <div className="text-sm text-gray-500">No farmer harvests recorded for this state yet.</div>
                ) : farmersFiltered.map((e) => (
                  <div key={e.id} className="p-3 rounded-lg border border-gray-100">
                    <div className="flex justify-between">
                      <div className="text-sm font-semibold text-gray-800">{e.cropType}</div>
                      <div className="text-sm text-gray-600">{e.quantity} {e.unit}</div>
                    </div>
                    <div className="text-xs text-gray-500 mt-1">Location: {e.location}</div>
                    <div className="text-xs text-gray-500">Harvest Date: {e.harvestDate}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white border border-gray-100 rounded-lg p-4">
              <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center">
                <Users className="h-5 w-5 text-pink-600 mr-2" />
                Needy in {selectedState || '—'}
              </h3>
              <div className="mb-3">
                <input
                  value={needFilter}
                  onChange={(e) => setNeedFilter(e.target.value)}
                  placeholder="Filter by need item"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none transition-all"
                />
              </div>
              <div className="space-y-3">
                {needyFiltered.length === 0 ? (
                  <div className="text-sm text-gray-500">No needy registrations recorded for this state yet.</div>
                ) : needyFiltered.map((e) => (
                  <div key={e.id} className="p-3 rounded-lg border border-gray-100">
                    <div className="flex justify-between">
                      <div className="text-sm font-semibold text-gray-800">{e.name}</div>
                      <div className="text-sm text-gray-600">{e.quantity} {e.unit} {e.needItem}</div>
                    </div>
                    <div className="text-xs text-gray-500 mt-1 flex items-center"><Phone className="h-3 w-3 mr-1" /> <a href={`tel:${e.contactPhone}`} className="hover:underline">{e.contactPhone}</a></div>
                    <div className="text-xs text-gray-500 flex items-center"><Mail className="h-3 w-3 mr-1" /> <a href={`mailto:${e.contactEmail}`} className="hover:underline">{e.contactEmail}</a></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StateView;
