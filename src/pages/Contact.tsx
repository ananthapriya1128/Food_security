import { Mail, Phone, MapPin } from 'lucide-react';

const Contact = () => {
  return (
    <div className="max-w-3xl mx-auto px-6 py-12 bg-white rounded-xl shadow-sm border border-gray-100">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Contact</h1>
        <p className="text-gray-600 mt-2">Reach out to the FoodSecure AI team for support, partnerships, or feedback.</p>
      </div>
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <Phone className="h-5 w-5 text-green-600" />
          <a href="tel:+18001234567" className="text-gray-800 hover:underline">+1 800 123 4567</a>
        </div>
        <div className="flex items-center gap-3">
          <Mail className="h-5 w-5 text-indigo-600" />
          <a href="mailto:support@foodsecure.ai" className="text-gray-800 hover:underline">support@foodsecure.ai</a>
        </div>
        <div className="flex items-center gap-3">
          <MapPin className="h-5 w-5 text-pink-600" />
          <span className="text-gray-800">Chennai, Tamil Nadu • Global Operations</span>
        </div>
      </div>
      <div className="mt-8">
        <h2 className="text-lg font-semibold text-gray-800 mb-2">Office Hours</h2>
        <p className="text-gray-600">Mon–Fri, 9:00 AM – 5:00 PM (IST)</p>
      </div>
    </div>
  );
};

export default Contact;
