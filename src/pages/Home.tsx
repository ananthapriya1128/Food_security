import { Link } from 'react-router-dom';
import { ArrowRight, Globe, Truck, Shield, Users, Leaf, Activity, BarChart3, Database } from 'lucide-react';

const Home = () => {
  return (
    <div className="flex flex-col min-h-screen font-sans">
      
      {/* Hero Section */}
      <div className="relative h-screen min-h-[700px] w-full flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{ 
            backgroundImage: 'url("https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80")',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/30"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center">
          <div className="md:w-2/3 text-left pt-20">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-green-400 text-sm font-semibold mb-6 animate-[fadeInUp_0.5s_ease-out_forwards]">
              <span className="flex h-2 w-2 rounded-full bg-green-500 mr-2 animate-pulse"></span>
              Live Global Food Security Monitoring
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight tracking-tight animate-[fadeInUp_0.7s_ease-out_forwards]">
              Ending Hunger with <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">
                AI & Blockchain
              </span>
            </h1>
            
            <p className="text-xl text-gray-200 mb-10 max-w-2xl leading-relaxed animate-[fadeInUp_0.9s_ease-out_forwards]">
              We optimize the global food supply chain to reduce waste and ensure equitable distribution. 
              Powered by predictive analytics and immutable ledger technology.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 animate-[fadeInUp_1.1s_ease-out_forwards]">
              <Link 
                to="/dashboard" 
                className="inline-flex justify-center items-center px-8 py-4 bg-primary hover:bg-green-600 text-white font-bold text-lg rounded-full transition-all duration-300 transform hover:translate-y-[-2px] hover:shadow-lg hover:shadow-green-500/30"
              >
                Launch Platform
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <button className="inline-flex justify-center items-center px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white font-bold text-lg rounded-full transition-all duration-300">
                View Impact Report
              </button>
            </div>
          </div>
          
          {/* Floating Stats Card (Hero Graphic) */}
          <div className="hidden md:block md:w-1/3 mt-12 md:mt-0 pt-20 pl-10 animate-[float_6s_ease-in-out_infinite]">
            <div className="glass-dark p-6 rounded-2xl shadow-2xl border border-white/10 max-w-sm ml-auto">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-white font-semibold">Live System Status</h3>
                <span className="text-green-400 text-xs font-mono">● ONLINE</span>
              </div>
              <div className="space-y-4">
                <div className="bg-white/5 p-3 rounded-lg border border-white/5">
                  <div className="text-gray-400 text-xs uppercase tracking-wider mb-1">Food Saved Today</div>
                  <div className="text-2xl font-bold text-white">1,240 <span className="text-sm text-gray-400 font-normal">Tons</span></div>
                </div>
                <div className="bg-white/5 p-3 rounded-lg border border-white/5">
                  <div className="text-gray-400 text-xs uppercase tracking-wider mb-1">Active Shipments</div>
                  <div className="text-2xl font-bold text-white">8,492</div>
                </div>
                <div className="bg-white/5 p-3 rounded-lg border border-white/5">
                  <div className="text-gray-400 text-xs uppercase tracking-wider mb-1">Blockchain Height</div>
                  <div className="text-sm font-mono text-blue-300">#12,405,992</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Scroll Down Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-white rounded-full"></div>
          </div>
        </div>
      </div>

      {/* Trust Badge Section */}
      <div className="bg-white py-10 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm font-semibold text-gray-500 uppercase tracking-widest mb-6">Trusted by Global Humanitarian Organizations</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Mock Logos */}
            <div className="text-2xl font-bold text-gray-400 flex items-center gap-2"><Globe className="h-6 w-6" /> UN World Food Programme</div>
            <div className="text-2xl font-bold text-gray-400 flex items-center gap-2"><Leaf className="h-6 w-6" /> FAO</div>
            <div className="text-2xl font-bold text-gray-400 flex items-center gap-2"><Users className="h-6 w-6" /> Red Cross</div>
            <div className="text-2xl font-bold text-gray-400 flex items-center gap-2"><Activity className="h-6 w-6" /> WHO</div>
          </div>
        </div>
      </div>

      {/* Problem & Solution */}
      <div className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-primary font-bold tracking-wide uppercase text-sm mb-3">The Challenge</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              One third of all food produced is lost or wasted.
            </h3>
            <p className="text-lg text-gray-600 leading-relaxed">
              Meanwhile, 800 million people go to bed hungry every night. The problem isn't production—it's distribution. 
              Our platform bridges this gap using advanced technology.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition-shadow duration-300 group">
              <div className="w-14 h-14 bg-red-50 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Activity className="h-7 w-7 text-red-600" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">Predictive Analysis</h4>
              <p className="text-gray-600">
                We use AI to forecast regional food shortages weeks before they happen, allowing for preemptive resource allocation.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition-shadow duration-300 group">
              <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Database className="h-7 w-7 text-blue-600" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">Transparent Ledger</h4>
              <p className="text-gray-600">
                Every shipment is recorded on the TRAE AI Blockchain, ensuring funds and food reach their intended destinations without corruption.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition-shadow duration-300 group">
              <div className="w-14 h-14 bg-green-50 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Truck className="h-7 w-7 text-green-600" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">Optimized Logistics</h4>
              <p className="text-gray-600">
                Smart routing algorithms match surplus regions with deficit areas, minimizing spoilage during transit.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Feature Showcase (Dark Section) */}
      <div className="py-24 bg-gray-900 text-white overflow-hidden relative">
        {/* Background Elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-green-900/20 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-900/20 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <h2 className="text-primary font-bold tracking-wide uppercase text-sm mb-3">Technology Stack</h2>
              <h3 className="text-3xl md:text-5xl font-bold mb-6">Built on TRAE AI Blockchain</h3>
              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                Our proprietary blockchain infrastructure provides a tamper-proof record of the entire food journey. 
                Combined with real-time IoT sensor data, we ensure quality and accountability at every step.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="flex-shrink-0 p-2 bg-white/10 rounded-lg">
                    <Shield className="h-6 w-6 text-green-400" />
                  </div>
                  <div className="ml-4">
                    <h5 className="text-xl font-bold text-white">Immutable Records</h5>
                    <p className="text-gray-400 mt-1">Transactions cannot be altered or deleted once verified.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 p-2 bg-white/10 rounded-lg">
                    <BarChart3 className="h-6 w-6 text-blue-400" />
                  </div>
                  <div className="ml-4">
                    <h5 className="text-xl font-bold text-white">Real-time Auditing</h5>
                    <p className="text-gray-400 mt-1">Instant financial and inventory reconciliation for donors and NGOs.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="lg:w-1/2 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10 group">
                <img 
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80" 
                  alt="Dashboard Preview" 
                  className="w-full opacity-90 group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent"></div>
                
                {/* Floating UI Element */}
                <div className="absolute bottom-8 left-8 right-8 bg-black/60 backdrop-blur-md p-6 rounded-xl border border-white/10">
                  <div className="flex items-center justify-between mb-2">
                    <div className="text-sm text-gray-400">Transaction Verified</div>
                    <div className="text-green-400 text-xs font-mono">0x8f...3a2</div>
                  </div>
                  <div className="h-1 w-full bg-gray-700 rounded-full overflow-hidden">
                    <div className="h-full bg-green-500 w-full animate-[loading_2s_ease-in-out_infinite]"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Ready to make a difference?</h2>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            Join the network of NGOs, governments, and farmers working together to solve global hunger.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link 
              to="/dashboard" 
              className="inline-flex justify-center items-center px-10 py-5 bg-primary hover:bg-green-700 text-white font-bold text-xl rounded-full shadow-xl transition-all hover:scale-105"
            >
              Enter Platform
              <ArrowRight className="ml-2 h-6 w-6" />
            </Link>
            <button className="inline-flex justify-center items-center px-10 py-5 bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold text-xl rounded-full transition-all">
              Schedule Demo
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-50 border-t border-gray-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <Leaf className="h-6 w-6 text-primary" />
            <span className="font-bold text-lg text-gray-800">FoodSecure AI</span>
          </div>
          <div className="text-gray-500 text-sm">
            &copy; 2024 FoodSecure AI. All rights reserved. Built for the future of humanity.
          </div>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/privacy" className="text-gray-400 hover:text-gray-600">Privacy</Link>
            <Link to="/terms" className="text-gray-400 hover:text-gray-600">Terms</Link>
            <Link to="/contact" className="text-gray-400 hover:text-gray-600">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
