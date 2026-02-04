import { Shield } from 'lucide-react';

const Privacy = () => {
  return (
    <div className="max-w-3xl mx-auto px-6 py-12 bg-white rounded-xl shadow-sm border border-gray-100">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-green-50 rounded-lg text-primary">
          <Shield className="h-6 w-6" />
        </div>
        <h1 className="text-2xl font-bold text-gray-800">Privacy Policy</h1>
      </div>
      <p className="text-gray-600 mb-4">
        We respect your privacy. This policy explains what data we collect, why we collect it, and how we protect it.
      </p>
      <h2 className="text-lg font-semibold text-gray-800 mt-6 mb-2">Data We Collect</h2>
      <ul className="list-disc pl-6 text-gray-600 space-y-1">
        <li>Account information (name, role, basic contact details)</li>
        <li>Submitted entries (farmer harvests, NGO distributions, needy registrations)</li>
        <li>Usage metadata (non-identifiable analytics to improve service)</li>
      </ul>
      <h2 className="text-lg font-semibold text-gray-800 mt-6 mb-2">How We Use Data</h2>
      <ul className="list-disc pl-6 text-gray-600 space-y-1">
        <li>Coordinate food distribution between farmers, NGOs, and needy registrants</li>
        <li>Provide state-level visibility for resource planning</li>
        <li>Maintain a transparent ledger of operations</li>
      </ul>
      <h2 className="text-lg font-semibold text-gray-800 mt-6 mb-2">Storage & Security</h2>
      <p className="text-gray-600">
        Data is stored locally in your browser for demo purposes. In production, data would be encrypted at rest and in transit.
      </p>
      <h2 className="text-lg font-semibold text-gray-800 mt-6 mb-2">Your Choices</h2>
      <ul className="list-disc pl-6 text-gray-600 space-y-1">
        <li>You can edit or delete your entries from the platform interface</li>
        <li>You can request export of your data via the ledger export</li>
      </ul>
      <p className="text-xs text-gray-400 mt-8">Last updated: Feb 2026</p>
    </div>
  );
};

export default Privacy;
