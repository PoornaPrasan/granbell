import { useState } from 'react';
import { Calendar, Users, CreditCard } from 'lucide-react';

interface ReservationFormProps {
  roomId?: string;
  onSubmit: (data: ReservationData) => void;
  loading?: boolean;
}

export interface ReservationData {
  roomId: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  specialRequests?: string;
  paymentMethod: string;
}

export default function ReservationForm({ roomId = '', onSubmit, loading = false }: ReservationFormProps) {
  const [formData, setFormData] = useState<ReservationData>({
    roomId,
    checkIn: '',
    checkOut: '',
    guests: 1,
    specialRequests: '',
    paymentMethod: 'credit_card'
  });

  const [errors, setErrors] = useState<Partial<Record<keyof ReservationData, string>>>({});

  const validate = () => {
    const newErrors: Partial<Record<keyof ReservationData, string>> = {};

    if (!formData.roomId) newErrors.roomId = 'Please select a room';
    if (!formData.checkIn) newErrors.checkIn = 'Check-in date is required';
    if (!formData.checkOut) newErrors.checkOut = 'Check-out date is required';
    if (formData.guests < 1) newErrors.guests = 'At least 1 guest is required';

    if (formData.checkIn && formData.checkOut) {
      const checkIn = new Date(formData.checkIn);
      const checkOut = new Date(formData.checkOut);
      if (checkOut <= checkIn) {
        newErrors.checkOut = 'Check-out must be after check-in';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold text-slate-900 mb-6">Reservation Details</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            <Calendar className="inline h-4 w-4 mr-1" />
            Check-in Date
          </label>
          <input
            type="date"
            value={formData.checkIn}
            onChange={(e) => setFormData({ ...formData, checkIn: e.target.value })}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
            min={new Date().toISOString().split('T')[0]}
          />
          {errors.checkIn && <p className="text-red-600 text-sm mt-1">{errors.checkIn}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            <Calendar className="inline h-4 w-4 mr-1" />
            Check-out Date
          </label>
          <input
            type="date"
            value={formData.checkOut}
            onChange={(e) => setFormData({ ...formData, checkOut: e.target.value })}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
            min={formData.checkIn || new Date().toISOString().split('T')[0]}
          />
          {errors.checkOut && <p className="text-red-600 text-sm mt-1">{errors.checkOut}</p>}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          <Users className="inline h-4 w-4 mr-1" />
          Number of Guests
        </label>
        <input
          type="number"
          min="1"
          max="10"
          value={formData.guests}
          onChange={(e) => setFormData({ ...formData, guests: parseInt(e.target.value) })}
          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
        />
        {errors.guests && <p className="text-red-600 text-sm mt-1">{errors.guests}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Special Requests
        </label>
        <textarea
          value={formData.specialRequests}
          onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
          rows={3}
          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
          placeholder="Any special requests or requirements..."
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          <CreditCard className="inline h-4 w-4 mr-1" />
          Payment Method
        </label>
        <select
          value={formData.paymentMethod}
          onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
        >
          <option value="credit_card">Credit Card</option>
          <option value="debit_card">Debit Card</option>
          <option value="cash">Cash at Hotel</option>
        </select>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-lg transition-colors disabled:bg-slate-400"
      >
        {loading ? 'Processing...' : 'Confirm Reservation'}
      </button>
    </form>
  );
}
