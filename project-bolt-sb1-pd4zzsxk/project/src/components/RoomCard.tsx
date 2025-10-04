import { Users, Bed, Wifi, Coffee } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface RoomCardProps {
  room: {
    id: string;
    type: string;
    price: number;
    capacity: number;
    available: boolean;
    description: string;
    image?: string;
  };
}

export default function RoomCard({ room }: RoomCardProps) {
  const navigate = useNavigate();

  const handleBookNow = () => {
    navigate(`/reservation?roomId=${room.id}`);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
      <div className="h-48 bg-gradient-to-br from-amber-100 to-slate-200 flex items-center justify-center">
        <Bed className="h-24 w-24 text-amber-600 opacity-50" />
      </div>

      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-bold text-slate-900">{room.type}</h3>
          <span className="text-2xl font-bold text-amber-600">${room.price}</span>
        </div>

        <p className="text-slate-600 text-sm mb-4">{room.description}</p>

        <div className="flex items-center space-x-4 mb-4 text-sm text-slate-600">
          <div className="flex items-center space-x-1">
            <Users className="h-4 w-4" />
            <span>{room.capacity} Guests</span>
          </div>
          <div className="flex items-center space-x-1">
            <Wifi className="h-4 w-4" />
            <span>Free WiFi</span>
          </div>
          <div className="flex items-center space-x-1">
            <Coffee className="h-4 w-4" />
            <span>Breakfast</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
            room.available
              ? 'bg-green-100 text-green-800'
              : 'bg-red-100 text-red-800'
          }`}>
            {room.available ? 'Available' : 'Booked'}
          </span>

          <button
            onClick={handleBookNow}
            disabled={!room.available}
            className={`px-6 py-2 rounded-lg font-medium transition-colors ${
              room.available
                ? 'bg-amber-500 hover:bg-amber-600 text-white'
                : 'bg-slate-300 text-slate-500 cursor-not-allowed'
            }`}
          >
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
}
