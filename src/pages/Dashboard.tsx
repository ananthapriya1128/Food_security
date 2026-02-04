import { useState, useMemo, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { AlertTriangle, TrendingUp, Package, Truck, FileText, X } from 'lucide-react';
import InteractiveMap from '../components/InteractiveMap';
import Predictions from '../components/Predictions';
import FarmerInput from '../components/FarmerInput';
import NGOPortal from '../components/NGOPortal';
import NeedyPortal from '../components/NeedyPortal';
import StateView from '../components/StateView';
import LetterAssistant from '../components/LetterAssistant';
import VoiceAssistant from '../components/VoiceAssistant';
import Blockchain from './Blockchain';

const Dashboard = () => {
  const [lang, setLang] = useState<string>(() => {
    try { return localStorage.getItem('lang') || 'en'; } catch { return 'en'; }
  });
  useEffect(() => {
    try { localStorage.setItem('lang', lang); } catch { void 0; }
    window.dispatchEvent(new CustomEvent('lang-change', { detail: lang }));
  }, [lang]);
  const T: Record<string, Record<string, string>> = {
    en: {
      title: 'State-wise Food Security Dashboard',
      updated: 'Last updated: Just now',
      dist: 'Total Food Distributed',
      activeShip: 'Active Shipments',
      shortages: 'Critical Shortages',
      needsAttention: 'Needs immediate attention',
      surplus: 'Surplus Available',
      readyRedistribution: 'Ready for redistribution',
      shortageRegions: 'Shortage Regions',
      sortedBySeverity: 'Sorted by severity',
      foodCategories: 'Food Categories',
      highRiskAlerts: 'High Risk Alerts',
      mapTitle: 'Live Supply Chain Map',
      reportsTitle: 'Detailed Reports',
      reportsDesc: 'Generate comprehensive PDF reports on food security, wastage analysis, and supply chain efficiency.',
      genMonthly: 'Generate Monthly Report',
      onTime: '98% On Time',
      plus12: '+12% from last month'
    },
    ta: {
      title: 'மாநில அளவிலான உணவு பாதுகாப்பு பலகை',
      updated: 'கடைசியாக புதுப்பிக்கப்பட்டது: இப்போது',
      dist: 'மொத்தமாக விநியோகிக்கப்பட்ட உணவு',
      activeShip: 'செயலில் இருக்கும் போக்குவரத்து',
      shortages: 'கடுமையான பற்றாக்குறைகள்',
      needsAttention: 'உடனடி கவனம் தேவை',
      surplus: 'மீதமுள்ள உணவு',
      readyRedistribution: 'மறு விநியோகத்திற்கு தயாராக உள்ளது',
      shortageRegions: 'பற்றாக்குறை பகுதிகள்',
      sortedBySeverity: 'கடுமை அடிப்படையில் வரிசை',
      foodCategories: 'உணவு வகைகள்',
      highRiskAlerts: 'அதிக அபாய எச்சரிக்கை',
      mapTitle: 'நேரடி சப்ளை செயின் வரைபடம்',
      reportsTitle: 'விரிவான அறிக்கைகள்',
      reportsDesc: 'உணவு பாதுகாப்பு, வீணாக்கம் மற்றும் விநியோக திறன் குறித்து PDF அறிக்கைகள்.',
      genMonthly: 'மாதாந்திர அறிக்கையை உருவாக்கு',
      onTime: '98% நேரத்திற்கு',
      plus12: 'கடந்த மாதத்துடன் ஒப்பிடும் போது +12%'
    },
    hi: {
      title: 'राज्य-वार खाद्य सुरक्षा डैशबोर्ड',
      updated: 'अभी अपडेट किया गया',
      dist: 'कुल वितरित भोजन',
      activeShip: 'सक्रिय शिपमेंट',
      shortages: 'गंभीर कमी',
      needsAttention: 'तुरंत ध्यान आवश्यक',
      surplus: 'उपलब्ध अधिशेष',
      readyRedistribution: 'पुनर्वितरण के लिए तैयार',
      shortageRegions: 'कमी वाले क्षेत्र',
      sortedBySeverity: 'गंभीरता के अनुसार क्रमित',
      foodCategories: 'खाद्य श्रेणियाँ',
      highRiskAlerts: 'उच्च जोखिम चेतावनी',
      mapTitle: 'लाइव सप्लाई चेन मानचित्र',
      reportsTitle: 'विस्तृत रिपोर्ट्स',
      reportsDesc: 'खाद्य सुरक्षा, अपव्यय विश्लेषण और दक्षता पर पीडीएफ रिपोर्ट बनाएं।',
      genMonthly: 'मासिक रिपोर्ट बनाएं',
      onTime: '98% समय पर',
      plus12: 'पिछले महीने से +12%'
    }
  };
  const t = (key: string) => (T[lang] && T[lang][key]) || T.en[key] || key;
  // Mock Data (State-wise for India)
  const shortageData = useMemo(() => ([
    { state: 'Tamil Nadu', shortage: 120, surplus: 400 },
    { state: 'Maharashtra', shortage: 50, surplus: 800 },
    { state: 'West Bengal', shortage: 300, surplus: 200 },
    { state: 'Punjab', shortage: 80, surplus: 950 },
    { state: 'Rajasthan', shortage: 450, surplus: 100 },
  ]), []);

  const distributionData = [
    { name: 'Rice', value: 400 },
    { name: 'Wheat', value: 300 },
    { name: 'Vegetables', value: 300 },
    { name: 'Pulses', value: 200 },
  ];

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];
  const [showShortages, setShowShortages] = useState(false);
  const shortageList = useMemo(() => [...shortageData].sort((a, b) => b.shortage - a.shortage), [shortageData]);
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

  type FarmerHarvest = { id: string; quantity: number; unit: string };
  type NGODistribution = { id: string; quantity: number; unit: string; dispatchDate?: string };
  const farmerHarvests: FarmerHarvest[] = useMemo(() => {
    void dataVersion;
    try { return JSON.parse(localStorage.getItem('farmerHarvests') || '[]'); } catch { return []; }
  }, [dataVersion]);
  const ngoDistributions: NGODistribution[] = useMemo(() => {
    void dataVersion;
    try { return JSON.parse(localStorage.getItem('ngoDistributions') || '[]'); } catch { return []; }
  }, [dataVersion]);

  const totalHarvestKg = useMemo(() => farmerHarvests.reduce((sum: number, e) => sum + toKg(Number(e.quantity), e.unit), 0), [farmerHarvests]);
  const totalDistributedKg = useMemo(() => ngoDistributions.reduce((sum: number, e) => sum + toKg(Number(e.quantity), e.unit), 0), [ngoDistributions]);
  const surplusKg = Math.max(totalHarvestKg - totalDistributedKg, 0);
  const activeShipments = useMemo(() => {
    const today = new Date();
    return ngoDistributions.filter((e) => {
      if (!e.dispatchDate) return false;
      const d = new Date(e.dispatchDate);
      return d >= new Date(today.toDateString());
    }).length;
  }, [ngoDistributions]);

  const formatTons = (kg: number) => `${(kg / 1000).toLocaleString(undefined, { maximumFractionDigits: 1 })} Tons`;

  return (
    <div className="relative min-h-screen">
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <img
          src="https://images.unsplash.com/photo-1501004318641-b39e6451bec6?q=80&w=1920&auto=format&fit=crop"
          alt="Farmers harvesting in field"
          className="absolute left-0 top-0 h-full w-1/2 object-cover opacity-25"
          style={{ objectPosition: 'center' }}
        />
        <img
          src="https://images.unsplash.com/photo-1550592704-6c76defa28d0?q=80&w=1920&auto=format&fit=crop"
          alt="Food distribution to needy people"
          className="absolute right-0 top-0 h-full w-1/2 object-cover opacity-25"
          style={{ objectPosition: 'center' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white via-white/85 to-white"></div>
      </div>
      <div className="p-6 space-y-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">{t('title')}</h1>
        <div className="flex items-center gap-3">
          <div className="text-sm text-gray-500">{t('updated')}</div>
          <select
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            className="px-2 py-1 border border-gray-200 rounded-md text-sm"
            aria-label="Language"
            title="Language"
          >
            <option value="en">English</option>
            <option value="ta">தமிழ்</option>
            <option value="hi">हिंदी</option>
          </select>
        </div>
      </div>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-500 font-medium">{t('dist')}</p>
              <h3 className="text-2xl font-bold text-gray-800 mt-2">{formatTons(totalDistributedKg)}</h3>
            </div>
            <div className="p-2 bg-blue-50 rounded-lg">
              <Package className="h-6 w-6 text-blue-600" />
            </div>
          </div>
          <p className="text-sm text-green-600 mt-4 flex items-center">
            <TrendingUp className="h-4 w-4 mr-1" /> {t('plus12')}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-500 font-medium">{t('activeShip')}</p>
              <h3 className="text-2xl font-bold text-gray-800 mt-2">{activeShipments}</h3>
            </div>
            <div className="p-2 bg-green-50 rounded-lg">
              <Truck className="h-6 w-6 text-green-600" />
            </div>
          </div>
          <p className="text-sm text-green-600 mt-4 flex items-center">
            <TrendingUp className="h-4 w-4 mr-1" /> {t('onTime')}
          </p>
        </div>

        <div onClick={() => setShowShortages(true)} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-500 font-medium">{t('shortages')}</p>
              <h3 className="text-2xl font-bold text-red-600 mt-2">12 Regions</h3>
            </div>
            <div className="p-2 bg-red-50 rounded-lg">
              <AlertTriangle className="h-6 w-6 text-red-600" />
            </div>
          </div>
          <p className="text-sm text-red-600 mt-4 flex items-center">
            {t('needsAttention')}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-500 font-medium">Surplus Available</p>
              <h3 className="text-2xl font-bold text-gray-800 mt-2">{formatTons(surplusKg)}</h3>
            </div>
            <div className="p-2 bg-orange-50 rounded-lg">
              <Package className="h-6 w-6 text-orange-600" />
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-4">
            Ready for redistribution
          </p>
        </div>
      </div>
      {showShortages && (
        <div className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/50">
          <div className="bg-white w-full max-w-2xl mx-4 rounded-xl shadow-xl border border-gray-200">
            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-red-50 rounded-lg">
                  <AlertTriangle className="h-6 w-6 text-red-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800">{t('shortageRegions')}</h3>
                  <p className="text-sm text-gray-500">{t('sortedBySeverity')}</p>
                </div>
              </div>
              <button onClick={() => setShowShortages(false)} className="p-2 rounded hover:bg-gray-100">
                <X className="h-5 w-5 text-gray-600" />
              </button>
            </div>
            <div className="p-5">
              <div className="grid grid-cols-1 gap-3">
                {shortageList.map((item) => (
                  <div key={item.state} className="flex items-center justify-between p-4 rounded-lg border border-gray-100 hover:bg-gray-50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-full bg-red-100 flex items-center justify-center">
                        <AlertTriangle className="h-4 w-4 text-red-600" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-gray-800">{item.state}</div>
                        <div className="text-xs text-gray-500">Shortage: {item.shortage} units</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`px-2 py-0.5 rounded text-xs font-semibold ${item.shortage >= 300 ? 'bg-red-50 text-red-700' : item.shortage >= 150 ? 'bg-yellow-50 text-yellow-700' : 'bg-orange-50 text-orange-700'}`}>
                        {item.shortage >= 300 ? 'Critical' : item.shortage >= 150 ? 'High' : 'Moderate'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-3">
           <section id="farmer-input" className="scroll-mt-20">
             <FarmerInput />
           </section>
        </div>
        <div className="lg:col-span-3">
           <section id="ngo-portal" className="scroll-mt-20">
             <NGOPortal />
           </section>
        </div>
        <div className="lg:col-span-3">
           <section id="state-view" className="scroll-mt-20">
             <StateView />
           </section>
        </div>
        <div className="lg:col-span-3">
           <section id="needy-portal" className="scroll-mt-20">
             <NeedyPortal />
           </section>
        </div>
        <div className="lg:col-span-3">
           <section id="letter-assistant" className="scroll-mt-20">
             <LetterAssistant />
           </section>
        </div>
        <div className="lg:col-span-3">
           <section id="voice-assistant" className="scroll-mt-20">
             <VoiceAssistant />
           </section>
        </div>

        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Regional Supply vs Demand</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={shortageData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="state" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="shortage" fill="#EF4444" name="Shortage (Tons)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="surplus" fill="#10B981" name="Surplus (Tons)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart & Alerts */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-lg font-bold text-gray-800 mb-4">{t('foodCategories')}</h2>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={distributionData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    fill="#8884d8"
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {distributionData.map((_entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center gap-4 mt-2">
               {distributionData.map((entry, index) => (
                  <div key={index} className="flex items-center text-xs">
                    <span className="w-3 h-3 rounded-full mr-1" style={{ backgroundColor: COLORS[index % COLORS.length] }}></span>
                    {entry.name}
                  </div>
               ))}
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
              <AlertTriangle className="h-5 w-5 text-red-500 mr-2" />
              {t('highRiskAlerts')}
            </h2>
            <div className="space-y-3">
              <div className="p-3 bg-red-50 border-l-4 border-red-500 rounded-r-md">
                <p className="text-sm font-bold text-red-700">Tamil Nadu</p>
                <p className="text-xs text-red-600">Critical rice shortage predicted in 48h</p>
              </div>
              <div className="p-3 bg-yellow-50 border-l-4 border-yellow-500 rounded-r-md">
                <p className="text-sm font-bold text-yellow-700">Rajasthan</p>
                <p className="text-xs text-yellow-600">Supply chain disruption detected due to heatwave</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Map Section */}
      <section id="map" className="scroll-mt-20">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
           <div className="p-6 border-b border-gray-100">
             <h2 className="text-lg font-bold text-gray-800">{t('mapTitle')}</h2>
           </div>
           <div className="h-[500px] w-full relative z-0">
             <InteractiveMap />
           </div>
        </div>
      </section>

      {/* Predictions Section */}
      <section id="predictions" className="scroll-mt-20">
        <Predictions />
      </section>

      {/* Blockchain Section */}
      <section id="ledger" className="scroll-mt-20">
        <Blockchain />
      </section>

      {/* Reports Section (Placeholder for now, but integrated visually) */}
      <section id="reports" className="scroll-mt-20">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center">
          <div className="mx-auto w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-4">
            <FileText className="h-8 w-8 text-blue-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">{t('reportsTitle')}</h2>
          <p className="text-gray-500 max-w-md mx-auto mb-6">
            {t('reportsDesc')}
          </p>
          <a href="/reports" className="inline-block bg-primary text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors">
            {t('genMonthly')}
          </a>
        </div>
      </section>
      </div>
    </div>
  );
};

export default Dashboard;
