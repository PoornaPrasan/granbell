import { useState } from 'react';
import { Building2, FileText, Calendar, DollarSign, Users } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import ReportCard from '../components/ReportCard';
import Toast from '../components/Toast';

interface BulkBooking {
  id: string;
  clientName: string;
  rooms: number;
  checkIn: string;
  checkOut: string;
  totalAmount: number;
  status: 'pending' | 'confirmed' | 'completed';
}

export default function TravelDashboard() {
  const { user } = useAuth();
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);
  const [bulkBookingForm, setbulkBookingForm] = useState({
    clientName: '',
    rooms: 1,
    checkIn: '',
    checkOut: '',
    roomType: 'deluxe'
  });

  const [bookings, setBookings] = useState<BulkBooking[]>([
    {
      id: '1',
      clientName: 'ABC Tours Group',
      rooms: 15,
      checkIn: '2025-10-15',
      checkOut: '2025-10-20',
      totalAmount: 11250,
      status: 'confirmed'
    },
    {
      id: '2',
      clientName: 'XYZ Corporate Event',
      rooms: 25,
      checkIn: '2025-11-01',
      checkOut: '2025-11-05',
      totalAmount: 22000,
      status: 'pending'
    }
  ]);

  const handleBulkBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setToast({ message: 'Bulk booking request submitted successfully', type: 'success' });
    setbulkBookingForm({ clientName: '', rooms: 1, checkIn: '', checkOut: '', roomType: 'deluxe' });
  };

  const totalRooms = bookings.reduce((sum, b) => sum + b.rooms, 0);
  const totalRevenue = bookings.reduce((sum, b) => sum + b.totalAmount, 0);
  const pendingBookings = bookings.filter(b => b.status === 'pending').length;

  return (
    <div className="min-h-screen bg-slate-50">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold mb-2">Travel Company Dashboard</h1>
          <p className="text-slate-300">Welcome, {user?.name} - Manage bulk bookings</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <ReportCard
            title="Total Bookings"
            value={bookings.length}
            icon={<Building2 className="h-6 w-6 text-amber-600" />}
            subtitle="Active bookings"
          />
          <ReportCard
            title="Total Rooms Booked"
            value={totalRooms}
            icon={<Users className="h-6 w-6 text-amber-600" />}
            subtitle="Across all bookings"
          />
          <ReportCard
            title="Total Revenue"
            value={`$${totalRevenue.toLocaleString()}`}
            icon={<DollarSign className="h-6 w-6 text-amber-600" />}
            subtitle="From all bookings"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-slate-900 mb-6">New Bulk Booking</h2>
            <form onSubmit={handleBulkBooking} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Client Name
                </label>
                <input
                  type="text"
                  value={bulkBookingForm.clientName}
                  onChange={(e) => setbulkBookingForm({ ...bulkBookingForm, clientName: e.target.value })}
                  required
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  placeholder="Company or Group Name"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Number of Rooms
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={bulkBookingForm.rooms}
                    onChange={(e) => setbulkBookingForm({ ...bulkBookingForm, rooms: parseInt(e.target.value) })}
                    required
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Room Type
                  </label>
                  <select
                    value={bulkBookingForm.roomType}
                    onChange={(e) => setbulkBookingForm({ ...bulkBookingForm, roomType: e.target.value })}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  >
                    <option value="deluxe">Deluxe</option>
                    <option value="superior">Superior</option>
                    <option value="suite">Suite</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    <Calendar className="inline h-4 w-4 mr-1" />
                    Check-in
                  </label>
                  <input
                    type="date"
                    value={bulkBookingForm.checkIn}
                    onChange={(e) => setbulkBookingForm({ ...bulkBookingForm, checkIn: e.target.value })}
                    required
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    <Calendar className="inline h-4 w-4 mr-1" />
                    Check-out
                  </label>
                  <input
                    type="date"
                    value={bulkBookingForm.checkOut}
                    onChange={(e) => setbulkBookingForm({ ...bulkBookingForm, checkOut: e.target.value })}
                    required
                    min={bulkBookingForm.checkIn || new Date().toISOString().split('T')[0]}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-lg transition-colors"
              >
                Submit Booking Request
              </button>
            </form>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-slate-900 mb-6">Booking Statistics</h2>
            <div className="space-y-4">
              <div className="p-4 bg-amber-50 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-slate-700 font-medium">Pending Approvals</span>
                  <span className="text-2xl font-bold text-amber-600">{pendingBookings}</span>
                </div>
                <div className="w-full bg-amber-200 rounded-full h-2">
                  <div
                    className="bg-amber-500 h-2 rounded-full"
                    style={{ width: `${(pendingBookings / bookings.length) * 100}%` }}
                  ></div>
                </div>
              </div>

              <div className="p-4 bg-green-50 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-slate-700 font-medium">Confirmed Bookings</span>
                  <span className="text-2xl font-bold text-green-600">
                    {bookings.filter(b => b.status === 'confirmed').length}
                  </span>
                </div>
                <div className="w-full bg-green-200 rounded-full h-2">
                  <div
                    className="bg-green-500 h-2 rounded-full"
                    style={{
                      width: `${(bookings.filter(b => b.status === 'confirmed').length / bookings.length) * 100}%`
                    }}
                  ></div>
                </div>
              </div>

              <div className="p-4 bg-blue-50 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-slate-700 font-medium">Average Rooms/Booking</span>
                  <span className="text-2xl font-bold text-blue-600">
                    {Math.round(totalRooms / bookings.length)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-slate-900 mb-6">Recent Bookings</h2>
          <div className="space-y-4">
            {bookings.map(booking => (
              <div key={booking.id} className="flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
                <div className="flex-1">
                  <h3 className="font-bold text-slate-900 mb-1">{booking.clientName}</h3>
                  <div className="flex items-center space-x-4 text-sm text-slate-600">
                    <span>{booking.rooms} rooms</span>
                    <span>•</span>
                    <span>{new Date(booking.checkIn).toLocaleDateString()} - {new Date(booking.checkOut).toLocaleDateString()}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <p className="text-lg font-bold text-slate-900">${booking.totalAmount.toLocaleString()}</p>
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                      booking.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                      booking.status === 'pending' ? 'bg-amber-100 text-amber-800' :
                      'bg-slate-100 text-slate-800'
                    }`}>
                      {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                    </span>
                  </div>
                  <button className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-lg transition-colors">
                    <FileText className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
