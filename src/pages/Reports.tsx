import { useMemo, useState, useEffect } from 'react';
import { FileText, Download, Calendar, Sprout, HandHeart, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const Reports = () => {
  const [dataVersion, setDataVersion] = useState(0);
  useEffect(() => {
    const handler = () => setDataVersion(v => v + 1);
    window.addEventListener('data-update', handler as EventListener);
    return () => window.removeEventListener('data-update', handler as EventListener);
  }, []);

  const toKg = (q: number, unit: string) => {
    switch (unit) {
      case 'Tons': return q * 1000;
      case 'Kg': return q;
      case 'Quintals': return q * 100;
      case 'Crates': return q * 25;
      case 'Liters': return q * 1;
      default: return q;
    }
  };

  type FarmerHarvest = {
    id: string;
    cropType: string;
    quantity: number;
    unit: string;
    location: string;
    harvestDate?: string;
    timestamp?: string;
    status?: string;
  };
  type NGODistribution = {
    id: string;
    item: string;
    quantity: number;
    unit: string;
    target: string;
    dispatchDate?: string;
    timestamp?: string;
    status?: string;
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
    timestamp?: string;
    status?: string;
  };

  const farmerHarvests: FarmerHarvest[] = useMemo(() => {
    void dataVersion;
    try { return JSON.parse(localStorage.getItem('farmerHarvests') || '[]'); } catch { return []; }
  }, [dataVersion]);
  const ngoDistributions: NGODistribution[] = useMemo(() => {
    void dataVersion;
    try { return JSON.parse(localStorage.getItem('ngoDistributions') || '[]'); } catch { return []; }
  }, [dataVersion]);
  const needyRegistry: NeedyEntry[] = useMemo(() => {
    void dataVersion;
    try { return JSON.parse(localStorage.getItem('needyRegistry') || '[]'); } catch { return []; }
  }, [dataVersion]);

  const monthKey = (d?: string) => {
    if (!d) return '';
    const dt = new Date(d);
    if (Number.isNaN(dt.getTime())) return '';
    const y = dt.getFullYear();
    const m = String(dt.getMonth() + 1).padStart(2, '0');
    return `${y}-${m}`;
  };
  const monthCandidates = useMemo(() => {
    const f = farmerHarvests.map(e => monthKey(e.timestamp || e.harvestDate));
    const n = ngoDistributions.map(e => monthKey(e.timestamp || e.dispatchDate));
    const r = needyRegistry.map(e => monthKey(e.timestamp));
    return Array.from(new Set([...f, ...n, ...r].filter(Boolean))).sort().reverse();
  }, [farmerHarvests, ngoDistributions, needyRegistry]);
  const [selectedMonth, setSelectedMonth] = useState<string>(monthCandidates[0] || '');

  const farmersInMonth = useMemo(() => farmerHarvests.filter(e => monthKey(e.timestamp || e.harvestDate) === selectedMonth), [farmerHarvests, selectedMonth]);
  const ngoInMonth = useMemo(() => ngoDistributions.filter(e => monthKey(e.timestamp || e.dispatchDate) === selectedMonth), [ngoDistributions, selectedMonth]);
  const needyInMonth = useMemo(() => needyRegistry.filter(e => monthKey(e.timestamp) === selectedMonth), [needyRegistry, selectedMonth]);

  const totalHarvestKg = useMemo(() => farmersInMonth.reduce((sum, e) => sum + toKg(Number(e.quantity), e.unit), 0), [farmersInMonth]);
  const totalDistributedKg = useMemo(() => ngoInMonth.reduce((sum, e) => sum + toKg(Number(e.quantity), e.unit), 0), [ngoInMonth]);
  const totalRequestedKg = useMemo(() => needyInMonth.reduce((sum, e) => sum + toKg(Number(e.quantity), e.unit), 0), [needyInMonth]);

  const formatTons = (kg: number) => `${(kg / 1000).toLocaleString(undefined, { maximumFractionDigits: 1 })} Tons`;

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
    const rows = [header, ...farmersInMonth.map(e => [e.id, e.cropType, String(e.quantity), e.unit, e.location, e.harvestDate || '', e.timestamp || '', e.status || ''])];
    downloadCSV(rows, `farmers_${selectedMonth}.csv`);
  };
  const exportNGOCSV = () => {
    const header = ['id','item','quantity','unit','target','dispatchDate','timestamp','status'];
    const rows = [header, ...ngoInMonth.map(e => [e.id, e.item, String(e.quantity), e.unit, e.target, e.dispatchDate || '', e.timestamp || '', e.status || ''])];
    downloadCSV(rows, `ngo_${selectedMonth}.csv`);
  };
  const exportNeedyCSV = () => {
    const header = ['id','name','state','contactPhone','contactEmail','needItem','quantity','unit','timestamp','status'];
    const rows = [header, ...needyInMonth.map(e => [e.id, e.name, e.state, e.contactPhone, e.contactEmail, e.needItem, String(e.quantity), e.unit, e.timestamp || '', e.status || ''])];
    downloadCSV(rows, `needy_${selectedMonth}.csv`);
  };
  const exportCombinedCSV = () => {
    const rows: string[][] = [];
    rows.push(['Section','id','field1','field2','field3','field4','field5','field6','field7','field8','field9']);
    farmersInMonth.forEach(e => rows.push(['Farmers', e.id, e.cropType, String(e.quantity), e.unit, e.location, e.harvestDate || '', e.timestamp || '', e.status || '', '', '']));
    ngoInMonth.forEach(e => rows.push(['NGO', e.id, e.item, String(e.quantity), e.unit, e.target, e.dispatchDate || '', e.timestamp || '', e.status || '', '', '']));
    needyInMonth.forEach(e => rows.push(['Needy', e.id, e.name, e.state, e.contactPhone, e.contactEmail, e.needItem, String(e.quantity), e.unit, e.timestamp || '', e.status || '']));
    downloadCSV(rows, `monthly_report_${selectedMonth}.csv`);
  };
  const printableHtml = () => {
    const fmt = (kg: number) => `${(kg / 1000).toLocaleString(undefined, { maximumFractionDigits: 1 })} Tons`;
    const section = (title: string, rows: string[][], headers: string[]) => `
      <h2>${title}</h2>
      <table>
        <thead><tr>${headers.map(h => `<th>${h}</th>`).join('')}</tr></thead>
        <tbody>
          ${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}
        </tbody>
      </table>
    `;
    const farmerRows = farmersInMonth.map(e => [e.cropType, String(e.quantity), e.unit, e.location, e.harvestDate || (e.timestamp ? new Date(e.timestamp).toLocaleDateString() : ''), e.status || '']);
    const ngoRows = ngoInMonth.map(e => [e.item, String(e.quantity), e.unit, e.target, e.dispatchDate || (e.timestamp ? new Date(e.timestamp).toLocaleDateString() : ''), e.status || '']);
    const needyRows = needyInMonth.map(e => [e.name, e.state, e.needItem, String(e.quantity), e.unit, e.contactPhone, e.contactEmail]);
    return `
      <!doctype html>
      <html>
        <head>
          <meta charset="utf-8" />
          <title>Monthly Report ${selectedMonth}</title>
          <style>
            body { font-family: system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif; color: #111827; padding: 24px; }
            h1 { font-size: 20px; margin: 0 0 4px; }
            h2 { font-size: 16px; margin: 20px 0 8px; }
            .muted { color: #6B7280; }
            .cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-top: 12px; }
            .card { border: 1px solid #E5E7EB; border-radius: 8px; padding: 12px; }
            table { width: 100%; border-collapse: collapse; margin-top: 8px; }
            th, td { border: 1px solid #E5E7EB; padding: 6px 8px; font-size: 12px; text-align: left; }
            thead th { background: #F9FAFB; }
            @page { margin: 16mm; }
          </style>
        </head>
        <body>
          <h1>Monthly Report</h1>
          <div class="muted">Month: ${selectedMonth}</div>
          <div class="cards">
            <div class="card"><div class="muted">Total Harvest</div><div><strong>${fmt(totalHarvestKg)}</strong></div></div>
            <div class="card"><div class="muted">Total Distributed</div><div><strong>${fmt(totalDistributedKg)}</strong></div></div>
            <div class="card"><div class="muted">Total Requested</div><div><strong>${fmt(totalRequestedKg)}</strong></div></div>
          </div>
          ${section('Farmer Harvests', farmerRows, ['Crop', 'Qty', 'Unit', 'Location', 'Date', 'Status'])}
          ${section('NGO Distributions', ngoRows, ['Item', 'Qty', 'Unit', 'Target', 'Date', 'Status'])}
          ${section('Needy Registrations', needyRows, ['Name', 'State', 'Item', 'Qty', 'Unit', 'Phone', 'Email'])}
        </body>
      </html>
    `;
  };
  const printPDF = () => {
    const w = window.open('', '_blank', 'noopener,noreferrer');
    if (!w) return;
    w.document.write(printableHtml());
    w.document.close();
    w.focus();
    const invoke = () => w.print();
    if (w.document.readyState === 'complete') invoke();
    else w.onload = invoke;
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-blue-50 text-blue-600">
            <FileText className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Monthly Report</h1>
            <p className="text-sm text-gray-500">Generated from local records</p>
          </div>
        </div>
        <Link to="/dashboard" className="px-4 py-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200">Back to Dashboard</Link>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Calendar className="h-5 w-5 text-gray-600" />
          <span className="text-sm text-gray-600">Month</span>
        </div>
        <select
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
          className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
        >
          {monthCandidates.length === 0 ? (
            <option value="">No data</option>
          ) : monthCandidates.map(m => (
            <option key={m} value={m}>{m}</option>
          ))}
        </select>
        <div className="flex items-center gap-2">
        <button onClick={exportCombinedCSV} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-primary text-white hover:bg-green-700">
          <Download className="h-4 w-4" />
          Export Combined CSV
        </button>
        <button onClick={printPDF} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-800 text-white hover:bg-gray-700">
          PDF
        </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sprout className="h-5 w-5 text-green-600" />
              <div className="text-sm text-gray-500">Total Harvest</div>
            </div>
            <div className="text-xl font-bold text-gray-800">{formatTons(totalHarvestKg)}</div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <HandHeart className="h-5 w-5 text-blue-600" />
              <div className="text-sm text-gray-500">Total Distributed</div>
            </div>
            <div className="text-xl font-bold text-gray-800">{formatTons(totalDistributedKg)}</div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-pink-600" />
              <div className="text-sm text-gray-500">Total Requested</div>
            </div>
            <div className="text-xl font-bold text-gray-800">{formatTons(totalRequestedKg)}</div>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-800">Farmer Harvests</h2>
          <button onClick={exportFarmersCSV} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200">
            <Download className="h-4 w-4" />
            Export CSV
          </button>
        </div>
        <div className="grid grid-cols-1 gap-3">
          {farmersInMonth.length === 0 ? (
            <div className="text-sm text-gray-500">No records for selected month.</div>
          ) : farmersInMonth.map(e => (
            <div key={e.id} className="p-3 rounded-lg border border-gray-100">
              <div className="flex justify-between">
                <div className="text-sm font-semibold text-gray-800">{e.cropType}</div>
                <div className="text-sm text-gray-600">{e.quantity} {e.unit}</div>
              </div>
              <div className="text-xs text-gray-500 mt-1">Location: {e.location}</div>
              <div className="text-xs text-gray-500">Date: {e.harvestDate || (e.timestamp ? new Date(e.timestamp).toLocaleDateString() : '')}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-800">NGO Distributions</h2>
          <button onClick={exportNGOCSV} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200">
            <Download className="h-4 w-4" />
            Export CSV
          </button>
        </div>
        <div className="grid grid-cols-1 gap-3">
          {ngoInMonth.length === 0 ? (
            <div className="text-sm text-gray-500">No records for selected month.</div>
          ) : ngoInMonth.map(e => (
            <div key={e.id} className="p-3 rounded-lg border border-gray-100">
              <div className="flex justify-between">
                <div className="text-sm font-semibold text-gray-800">{e.item}</div>
                <div className="text-sm text-gray-600">{e.quantity} {e.unit}</div>
              </div>
              <div className="text-xs text-gray-500 mt-1">Target: {e.target}</div>
              <div className="text-xs text-gray-500">Dispatch: {e.dispatchDate || (e.timestamp ? new Date(e.timestamp).toLocaleDateString() : '')}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-800">Needy Registrations</h2>
          <button onClick={exportNeedyCSV} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200">
            <Download className="h-4 w-4" />
            Export CSV
          </button>
        </div>
        <div className="grid grid-cols-1 gap-3">
          {needyInMonth.length === 0 ? (
            <div className="text-sm text-gray-500">No records for selected month.</div>
          ) : needyInMonth.map(e => (
            <div key={e.id} className="p-3 rounded-lg border border-gray-100">
              <div className="flex justify-between">
                <div className="text-sm font-semibold text-gray-800">{e.name}</div>
                <div className="text-sm text-gray-600">{e.quantity} {e.unit} {e.needItem}</div>
              </div>
              <div className="text-xs text-gray-500 mt-1">{e.contactPhone}</div>
              <div className="text-xs text-gray-500">{e.contactEmail}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Reports;
