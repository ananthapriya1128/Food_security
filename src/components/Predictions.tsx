import { Brain, TrendingUp, AlertTriangle, ArrowRight } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const Predictions = () => {
  const predictionData = [
    { month: 'Jan', demand: 4000, supply: 4200 },
    { month: 'Feb', demand: 3000, supply: 3800 },
    { month: 'Mar', demand: 2000, supply: 3500 },
    { month: 'Apr', demand: 2780, supply: 3000 },
    { month: 'May', demand: 1890, supply: 2500 },
    { month: 'Jun', demand: 2390, supply: 2800 },
    { month: 'Jul', demand: 3490, supply: 3000 },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 flex items-center">
            <Brain className="mr-2 h-6 w-6 text-purple-600" />
            AI Demand Predictions
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            Machine learning forecasts for food demand vs supply over the next 6 months.
          </p>
        </div>
        <div className="bg-purple-50 px-3 py-1 rounded-full text-purple-700 text-xs font-semibold border border-purple-100">
          Confidence Score: 94%
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={predictionData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#6B7280' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280' }} />
              <Tooltip 
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
              />
              <Line type="monotone" dataKey="demand" stroke="#EF4444" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} name="Predicted Demand" />
              <Line type="monotone" dataKey="supply" stroke="#10B981" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} name="Projected Supply" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="space-y-4">
          <div className="bg-red-50 p-4 rounded-lg border border-red-100">
            <h3 className="font-semibold text-red-800 flex items-center mb-2">
              <AlertTriangle className="h-4 w-4 mr-2" />
              Predicted Shortage Warning
            </h3>
            <p className="text-sm text-red-600 mb-3">
              High probability of wheat shortage in <strong>Rajasthan</strong> by late May due to expected heatwave.
            </p>
            <button className="text-xs font-semibold text-red-700 hover:text-red-800 flex items-center">
              View Mitigation Strategies <ArrowRight className="h-3 w-3 ml-1" />
            </button>
          </div>

          <div className="bg-green-50 p-4 rounded-lg border border-green-100">
            <h3 className="font-semibold text-green-800 flex items-center mb-2">
              <TrendingUp className="h-4 w-4 mr-2" />
              Optimization Opportunity
            </h3>
            <p className="text-sm text-green-600 mb-3">
              Surplus rice in <strong>Tamil Nadu</strong> can be rerouted to Maharashtra to offset pending deficit.
            </p>
            <button className="text-xs font-semibold text-green-700 hover:text-green-800 flex items-center">
              Apply Recommendation <ArrowRight className="h-3 w-3 ml-1" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Predictions;
