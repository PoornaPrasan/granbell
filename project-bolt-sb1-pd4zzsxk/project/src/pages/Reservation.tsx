import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import ReservationForm, { ReservationData } from '../components/ReservationForm';
import Toast from '../components/Toast';

export default function Reservation() {
  const [searchParams] = useSearchParams();
  const roomId = searchParams.get('roomId') || '';
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);
  const navigate = useNavigate();

  const handleSubmit = async (data: ReservationData) => {
    setLoading(true);

    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/reservations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(data)
      });

      if (!response.ok) throw new Error('Reservation failed');

      setToast({ message: 'Reservation created successfully!', type: 'success' });
      setTimeout(() => navigate('/dashboard/customer'), 2000);
    } catch (error) {
      setToast({ message: 'Failed to create reservation. Please try again.', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">Make a Reservation</h1>
          <p className="text-xl text-slate-300">
            Book your perfect stay at Grand Bell Hotel
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <ReservationForm roomId={roomId} onSubmit={handleSubmit} loading={loading} />
      </div>
    </div>
  );
}
