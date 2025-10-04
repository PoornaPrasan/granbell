import { DollarSign, Users, Bed, TrendingUp, Calendar, PieChart } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import ReportCard from '../components/ReportCard';

export default function ManagerDashboard() {
  const { user } = useAuth();

  const occupancyData = [
    { day: 'Mon', occupancy: 85 },
    { day: 'Tue', occupancy: 92 },
    { day: 'Wed', occupancy: 78 },
    { day: 'Thu', occupancy: 88 },
    { day: 'Fri', occupancy: 95 },
    { day: 'Sat', occupancy: 98 },
    { day: 'Sun', occupancy: 90 }
  ];

  const revenueByRoomType = [
    { type: 'Deluxe Single', revenue: 12500, bookings: 45 },
    { type: 'Superior Double', revenue: 18700, bookings: 38 },
    { type: 'Executive Suite', revenue: 24000, bookings: 28 },
    { type: 'Family Room', revenue: 15200, bookings: 22 },
    { type: 'Presidential Suite', revenue: 22000, bookings: 15 }
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold mb-2">Manager Dashboard</h1>
          <p className="text-slate-300">Welcome, {user?.name} - Hotel Performance Overview</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <ReportCard
            title="Total Revenue"
            value="$92,400"
            icon={<DollarSign className="h-6 w-6 text-amber-600" />}
            trend={{ value: 12, isPositive: true }}
            subtitle="This month"
          />
          <ReportCard
            title="Occupancy Rate"
            value="89%"
            icon={<Bed className="h-6 w-6 text-amber-600" />}
            trend={{ value: 5, isPositive: true }}
            subtitle="Current occupancy"
          />
          <ReportCard
            title="Total Bookings"
            value="148"
            icon={<Calendar className="h-6 w-6 text-amber-600" />}
            trend={{ value: 8, isPositive: true }}
            subtitle="This month"
          />
          <ReportCard
            title="Active Guests"
            value="67"
            icon={<Users className="h-6 w-6 text-amber-600" />}
            subtitle="Currently checked in"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-slate-900">Weekly Occupancy</h2>
              <TrendingUp className="h-5 w-5 text-green-600" />
            </div>
            <div className="space-y-4">
              {occupancyData.map((data, index) => (
                <div key={index}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-slate-700">{data.day}</span>
                    <span className="text-sm font-bold text-slate-900">{data.occupancy}%</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div
                      className="bg-amber-500 h-2 rounded-full transition-all"
                      style={{ width: `${data.occupancy}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-slate-900">Revenue by Room Type</h2>
              <PieChart className="h-5 w-5 text-amber-600" />
            </div>
            <div className="space-y-4">
              {revenueByRoomType.map((data, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                  <div className="flex-1">
                    <h3 className="font-semibold text-slate-900">{data.type}</h3>
                    <p className="text-sm text-slate-600">{data.bookings} bookings</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-amber-600">${data.revenue.toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-slate-900 mb-6">Performance Summary</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-green-50 rounded-lg">
              <p className="text-3xl font-bold text-green-600 mb-2">4.8/5</p>
              <p className="text-slate-700 font-medium">Average Rating</p>
              <p className="text-sm text-slate-600 mt-1">From 487 reviews</p>
            </div>
            <div className="text-center p-6 bg-blue-50 rounded-lg">
              <p className="text-3xl font-bold text-blue-600 mb-2">92%</p>
              <p className="text-slate-700 font-medium">Booking Conversion</p>
              <p className="text-sm text-slate-600 mt-1">Visitors to bookings</p>
            </div>
            <div className="text-center p-6 bg-amber-50 rounded-lg">
              <p className="text-3xl font-bold text-amber-600 mb-2">$624</p>
              <p className="text-slate-700 font-medium">Avg Revenue/Room</p>
              <p className="text-sm text-slate-600 mt-1">Per night</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
