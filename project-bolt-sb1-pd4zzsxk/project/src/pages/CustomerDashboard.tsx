import { useState, useEffect } from 'react';
import { Calendar, Clock, MapPin, CreditCard as Edit, Trash2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Modal from '../components/Modal';
import Toast from '../components/Toast';

interface Reservation {
  id: string;
  roomType: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  status: 'upcoming' | 'active' | 'completed' | 'cancelled';
  totalPrice: number;
}

export default function CustomerDashboard() {
  const { user } = useAuth();
  const [reservations, setReservations] = useState<Reservation[]>([
    {
      id: '1',
      roomType: 'Deluxe Single Room',
      checkIn: '2025-10-10',
      checkOut: '2025-10-15',
      guests: 1,
      status: 'upcoming',
      totalPrice: 750
    },
    {
      id: '2',
      roomType: 'Executive Suite',
      checkIn: '2025-09-01',
      checkOut: '2025-09-05',
      guests: 2,
      status: 'completed',
      totalPrice: 1400
    }
  ]);

  const [selectedReservation, setSelectedReservation] = useState<Reservation | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);

  const handleCancelReservation = async (id: string) => {
    setToast({ message: 'Reservation cancelled successfully', type: 'success' });
    setReservations(reservations.filter(r => r.id !== id));
    setShowModal(false);
  };

  const getStatusColor = (status: string) => {
    const colors = {
      upcoming: 'bg-blue-100 text-blue-800',
      active: 'bg-green-100 text-green-800',
      completed: 'bg-slate-100 text-slate-800',
      cancelled: 'bg-red-100 text-red-800'
    };
    return colors[status as keyof typeof colors] || colors.upcoming;
  };

  const upcomingReservations = reservations.filter(r => r.status === 'upcoming' || r.status === 'active');
  const pastReservations = reservations.filter(r => r.status === 'completed' || r.status === 'cancelled');

  return (
    <div className="min-h-screen bg-slate-50">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.name}!</h1>
          <p className="text-slate-300">Manage your reservations and bookings</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Upcoming Reservations</h2>
          {upcomingReservations.length === 0 ? (
            <div className="bg-white rounded-xl shadow-lg p-8 text-center">
              <Calendar className="h-12 w-12 text-slate-400 mx-auto mb-4" />
              <p className="text-slate-600">No upcoming reservations</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {upcomingReservations.map(reservation => (
                <div key={reservation.id} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 mb-1">{reservation.roomType}</h3>
                      <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(reservation.status)}`}>
                        {reservation.status.charAt(0).toUpperCase() + reservation.status.slice(1)}
                      </span>
                    </div>
                    <p className="text-2xl font-bold text-amber-600">${reservation.totalPrice}</p>
                  </div>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-slate-600">
                      <Calendar className="h-4 w-4 mr-2" />
                      <span className="text-sm">Check-in: {new Date(reservation.checkIn).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center text-slate-600">
                      <Clock className="h-4 w-4 mr-2" />
                      <span className="text-sm">Check-out: {new Date(reservation.checkOut).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center text-slate-600">
                      <MapPin className="h-4 w-4 mr-2" />
                      <span className="text-sm">{reservation.guests} Guest{reservation.guests > 1 ? 's' : ''}</span>
                    </div>
                  </div>

                  <div className="flex space-x-3">
                    <button className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-lg transition-colors">
                      <Edit className="h-4 w-4" />
                      <span>Modify</span>
                    </button>
                    <button
                      onClick={() => {
                        setSelectedReservation(reservation);
                        setShowModal(true);
                      }}
                      className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                      <span>Cancel</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Past Reservations</h2>
          {pastReservations.length === 0 ? (
            <div className="bg-white rounded-xl shadow-lg p-8 text-center">
              <Clock className="h-12 w-12 text-slate-400 mx-auto mb-4" />
              <p className="text-slate-600">No past reservations</p>
            </div>
          ) : (
            <div className="space-y-4">
              {pastReservations.map(reservation => (
                <div key={reservation.id} className="bg-white rounded-xl shadow p-6">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 mb-1">{reservation.roomType}</h3>
                      <p className="text-sm text-slate-600">
                        {new Date(reservation.checkIn).toLocaleDateString()} - {new Date(reservation.checkOut).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(reservation.status)}`}>
                        {reservation.status.charAt(0).toUpperCase() + reservation.status.slice(1)}
                      </span>
                      <p className="text-lg font-bold text-slate-900 mt-2">${reservation.totalPrice}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Cancel Reservation"
      >
        <div className="space-y-4">
          <p className="text-slate-600">
            Are you sure you want to cancel your reservation for <strong>{selectedReservation?.roomType}</strong>?
          </p>
          <div className="flex space-x-3">
            <button
              onClick={() => setShowModal(false)}
              className="flex-1 px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-lg transition-colors"
            >
              Keep Reservation
            </button>
            <button
              onClick={() => selectedReservation && handleCancelReservation(selectedReservation.id)}
              className="flex-1 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors"
            >
              Cancel Reservation
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
