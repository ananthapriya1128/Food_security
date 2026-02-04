import { FileText } from 'lucide-react';

const Terms = () => {
  return (
    <div className="max-w-3xl mx-auto px-6 py-12 bg-white rounded-xl shadow-sm border border-gray-100">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
          <FileText className="h-6 w-6" />
        </div>
        <h1 className="text-2xl font-bold text-gray-800">Terms of Service</h1>
      </div>
      <p className="text-gray-600 mb-4">
        By using FoodSecure AI, you agree to the following terms which govern the use of the platform.
      </p>
      <h2 className="text-lg font-semibold text-gray-800 mt-6 mb-2">Acceptable Use</h2>
      <ul className="list-disc pl-6 text-gray-600 space-y-1">
        <li>Provide accurate information when registering and submitting entries</li>
        <li>Use the platform for legitimate food security coordination purposes</li>
        <li>Respect privacy and do not misuse contact information</li>
      </ul>
      <h2 className="text-lg font-semibold text-gray-800 mt-6 mb-2">Liability</h2>
      <p className="text-gray-600">
        This demo platform is provided “as-is”. We are not liable for any direct or indirect damages resulting from the use of the platform.
      </p>
      <h2 className="text-lg font-semibold text-gray-800 mt-6 mb-2">Changes</h2>
      <p className="text-gray-600">
        We may update these terms from time to time. Continued use indicates acceptance of the updated terms.
      </p>
      <p className="text-xs text-gray-400 mt-8">Last updated: Feb 2026</p>
    </div>
  );
};

export default Terms;
