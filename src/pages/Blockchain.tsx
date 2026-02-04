import { CheckCircle, Clock, Truck, Shield } from 'lucide-react';

const Blockchain = () => {
  const exportLedgerJSON = () => {
    const data = {
      farmerHarvests: (() => { try { return JSON.parse(localStorage.getItem('farmerHarvests') || '[]'); } catch { return []; } })(),
      ngoDistributions: (() => { try { return JSON.parse(localStorage.getItem('ngoDistributions') || '[]'); } catch { return []; } })(),
      needyRegistry: (() => { try { return JSON.parse(localStorage.getItem('needyRegistry') || '[]'); } catch { return []; } })(),
      user: (() => { try { return JSON.parse(localStorage.getItem('user') || 'null'); } catch { return null; } })(),
      exportedAt: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ledger_export.json';
    a.click();
    URL.revokeObjectURL(url);
  };
  const shipments = [
    { id: 'BLK-9283', source: 'Farm A - Midwest', destination: 'Warehouse 4 - Chicago', quantity: '500 Tons Wheat', timestamp: '2023-10-24 10:30 AM', status: 'Verified', hash: '0x8f...3a2' },
    { id: 'BLK-9284', source: 'Processing Plant B', destination: 'Distribution Center NYC', quantity: '200 Tons Corn', timestamp: '2023-10-24 11:15 AM', status: 'In Transit', hash: '0x7b...9c1' },
    { id: 'BLK-9285', source: 'Import Dock 2', destination: 'Regional Hub - Texas', quantity: '1000 Units Rice', timestamp: '2023-10-24 11:45 AM', status: 'Pending', hash: '0x3c...2d9' },
    { id: 'BLK-9286', source: 'Farm C - California', destination: 'Local Market - LA', quantity: '50 Tons Avocados', timestamp: '2023-10-24 12:00 PM', status: 'Verified', hash: '0x1a...4f5' },
    { id: 'BLK-9287', source: 'Dairy Farm X', destination: 'Processing Plant Y', quantity: '3000 Gallons Milk', timestamp: '2023-10-24 12:30 PM', status: 'Verified', hash: '0x9e...8b7' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Verified': return 'bg-green-100 text-green-800';
      case 'In Transit': return 'bg-blue-100 text-blue-800';
      case 'Pending': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Verified': return <CheckCircle className="w-4 h-4 mr-1" />;
      case 'In Transit': return <Truck className="w-4 h-4 mr-1" />;
      case 'Pending': return <Clock className="w-4 h-4 mr-1" />;
      default: return null;
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 flex items-center">
            <Shield className="mr-3 h-8 w-8 text-primary" />
            TRAE AI Blockchain Ledger
          </h1>
          <p className="text-gray-500 mt-2">Immutable record of all food supply chain transactions secured by TRAE AI Consensus.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-green-50 px-4 py-2 rounded-lg border border-green-100 text-green-700 font-mono text-sm">
            Network Status: Active • Block Height: #12,405,992
          </div>
          <button onClick={exportLedgerJSON} className="px-3 py-2 rounded-lg bg-primary text-white hover:bg-green-700 text-sm font-medium">
            Export Ledger JSON
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Transaction ID</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Source</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Destination</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Quantity</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Timestamp</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Hash</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {shipments.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap font-mono text-sm text-gray-600">{item.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800 font-medium">{item.source}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{item.destination}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{item.quantity}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.timestamp}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(item.status)}`}>
                      {getStatusIcon(item.status)}
                      {item.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap font-mono text-xs text-gray-400 truncate max-w-[100px]">{item.hash}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Blockchain;
