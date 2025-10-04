import { Link } from 'react-router-dom';
import { Hotel, Star, Shield, Clock } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen">
      <section className="relative h-[600px] bg-gradient-to-br from-slate-900 via-slate-800 to-amber-900 flex items-center">
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Welcome to Grand Bell Hotel
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-slate-200">
            Experience luxury, comfort, and exceptional service in the heart of the city
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/rooms"
              className="px-8 py-4 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-lg transition-colors text-lg"
            >
              Explore Rooms
            </Link>
            <Link
              to="/register"
              className="px-8 py-4 bg-white hover:bg-slate-100 text-slate-900 font-semibold rounded-lg transition-colors text-lg"
            >
              Get Started
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-slate-900 mb-12">
            Why Choose Grand Bell Hotel?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-500 rounded-full mb-6">
                <Star className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Luxury Experience</h3>
              <p className="text-slate-600">
                Enjoy premium amenities, elegant rooms, and world-class service that exceeds expectations.
              </p>
            </div>

            <div className="text-center p-8 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-500 rounded-full mb-6">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Secure Booking</h3>
              <p className="text-slate-600">
                Book with confidence using our secure payment system and flexible cancellation policy.
              </p>
            </div>

            <div className="text-center p-8 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-500 rounded-full mb-6">
                <Clock className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">24/7 Support</h3>
              <p className="text-slate-600">
                Our dedicated team is always available to assist you with any needs or questions.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-8 md:mb-0">
              <Hotel className="h-24 w-24 text-amber-400 mb-4" />
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready for Your Perfect Stay?
              </h2>
              <p className="text-xl text-slate-300">
                Browse our available rooms and book your reservation today.
              </p>
            </div>
            <Link
              to="/rooms"
              className="px-8 py-4 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-lg transition-colors text-lg"
            >
              View Available Rooms
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-4xl font-bold text-amber-600 mb-2">150+</p>
              <p className="text-slate-600 font-medium">Luxury Rooms</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-amber-600 mb-2">25K+</p>
              <p className="text-slate-600 font-medium">Happy Guests</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-amber-600 mb-2">15</p>
              <p className="text-slate-600 font-medium">Years Experience</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-amber-600 mb-2">98%</p>
              <p className="text-slate-600 font-medium">Satisfaction Rate</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
