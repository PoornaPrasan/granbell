import { Hotel, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Hotel className="h-6 w-6 text-amber-400" />
              <span className="text-lg font-bold">Grand Bell Hotel</span>
            </div>
            <p className="text-slate-300 text-sm">
              Experience luxury and comfort at the finest hotel in the city. Your perfect stay awaits.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-amber-400">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-sm">
                <MapPin className="h-4 w-4 text-amber-400" />
                <span className="text-slate-300">123 Luxury Avenue, City Center</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Phone className="h-4 w-4 text-amber-400" />
                <span className="text-slate-300">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Mail className="h-4 w-4 text-amber-400" />
                <span className="text-slate-300">info@grandbellhotel.com</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-amber-400">Quick Links</h3>
            <div className="space-y-2">
              <a href="#" className="block text-sm text-slate-300 hover:text-amber-400 transition-colors">
                About Us
              </a>
              <a href="#" className="block text-sm text-slate-300 hover:text-amber-400 transition-colors">
                Services
              </a>
              <a href="#" className="block text-sm text-slate-300 hover:text-amber-400 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="block text-sm text-slate-300 hover:text-amber-400 transition-colors">
                Terms & Conditions
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-slate-700 text-center text-sm text-slate-400">
          <p>&copy; {new Date().getFullYear()} Grand Bell Hotel. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
