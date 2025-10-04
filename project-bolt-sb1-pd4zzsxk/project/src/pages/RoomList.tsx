import { useState, useEffect } from 'react';
import { Search, Filter, Users } from 'lucide-react';
import RoomCard from '../components/RoomCard';

export default function RoomList() {
  const [rooms, setRooms] = useState([
    {
      id: '1',
      type: 'Deluxe Single Room',
      price: 150,
      capacity: 1,
      available: true,
      description: 'Elegant single room with modern amenities and city view.'
    },
    {
      id: '2',
      type: 'Superior Double Room',
      price: 220,
      capacity: 2,
      available: true,
      description: 'Spacious double room with premium bedding and workspace.'
    },
    {
      id: '3',
      type: 'Executive Suite',
      price: 350,
      capacity: 3,
      available: true,
      description: 'Luxury suite with separate living area and stunning views.'
    },
    {
      id: '4',
      type: 'Family Room',
      price: 280,
      capacity: 4,
      available: false,
      description: 'Perfect for families with two bedrooms and extra space.'
    },
    {
      id: '5',
      type: 'Presidential Suite',
      price: 550,
      capacity: 4,
      available: true,
      description: 'Ultimate luxury with multiple rooms and exclusive amenities.'
    },
    {
      id: '6',
      type: 'Standard Twin Room',
      price: 180,
      capacity: 2,
      available: true,
      description: 'Comfortable twin beds with all essential amenities.'
    }
  ]);

  const [filters, setFilters] = useState({
    search: '',
    minPrice: '',
    maxPrice: '',
    capacity: '',
    available: 'all'
  });

  const filteredRooms = rooms.filter(room => {
    const matchesSearch = room.type.toLowerCase().includes(filters.search.toLowerCase());
    const matchesMinPrice = !filters.minPrice || room.price >= parseInt(filters.minPrice);
    const matchesMaxPrice = !filters.maxPrice || room.price <= parseInt(filters.maxPrice);
    const matchesCapacity = !filters.capacity || room.capacity >= parseInt(filters.capacity);
    const matchesAvailable = filters.available === 'all' ||
      (filters.available === 'available' && room.available) ||
      (filters.available === 'booked' && !room.available);

    return matchesSearch && matchesMinPrice && matchesMaxPrice && matchesCapacity && matchesAvailable;
  });

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">Available Rooms</h1>
          <p className="text-xl text-slate-300">
            Find your perfect room for an unforgettable stay
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex items-center mb-4">
            <Filter className="h-5 w-5 text-amber-600 mr-2" />
            <h2 className="text-lg font-semibold text-slate-900">Filter Rooms</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="lg:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                <Search className="inline h-4 w-4 mr-1" />
                Search by room type
              </label>
              <input
                type="text"
                value={filters.search}
                onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                placeholder="e.g., Deluxe, Suite..."
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Min Price
              </label>
              <input
                type="number"
                value={filters.minPrice}
                onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
                placeholder="$0"
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Max Price
              </label>
              <input
                type="number"
                value={filters.maxPrice}
                onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
                placeholder="$999"
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                <Users className="inline h-4 w-4 mr-1" />
                Capacity
              </label>
              <select
                value={filters.capacity}
                onChange={(e) => setFilters({ ...filters, capacity: e.target.value })}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              >
                <option value="">Any</option>
                <option value="1">1 Guest</option>
                <option value="2">2+ Guests</option>
                <option value="3">3+ Guests</option>
                <option value="4">4+ Guests</option>
              </select>
            </div>
          </div>

          <div className="mt-4 flex items-center space-x-4">
            <label className="text-sm font-medium text-slate-700">Availability:</label>
            <div className="flex space-x-4">
              <label className="flex items-center">
                <input
                  type="radio"
                  value="all"
                  checked={filters.available === 'all'}
                  onChange={(e) => setFilters({ ...filters, available: e.target.value })}
                  className="mr-2"
                />
                <span className="text-sm text-slate-700">All</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  value="available"
                  checked={filters.available === 'available'}
                  onChange={(e) => setFilters({ ...filters, available: e.target.value })}
                  className="mr-2"
                />
                <span className="text-sm text-slate-700">Available</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  value="booked"
                  checked={filters.available === 'booked'}
                  onChange={(e) => setFilters({ ...filters, available: e.target.value })}
                  className="mr-2"
                />
                <span className="text-sm text-slate-700">Booked</span>
              </label>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <p className="text-slate-600">
            Showing <span className="font-semibold text-slate-900">{filteredRooms.length}</span> rooms
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRooms.map(room => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>

        {filteredRooms.length === 0 && (
          <div className="text-center py-12">
            <p className="text-slate-600 text-lg">No rooms found matching your criteria.</p>
            <button
              onClick={() => setFilters({ search: '', minPrice: '', maxPrice: '', capacity: '', available: 'all' })}
              className="mt-4 px-6 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-lg transition-colors"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
