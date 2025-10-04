import { useState } from 'react';
import { UserCheck, LogOut as LogOutIcon, DollarSign, Clock, CheckCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import ReportCard from '../components/ReportCard';
import Toast from '../components/Toast';

interface CheckInOut {
  id: string;
  guestName: string;
  roomNumber: string;
  roomType: string;
  checkInDate: string;
  checkOutDate: string;
  status: 'pending' | 'checked-in' | 'checked-out';
  amount: number;
}

export default function ClerkDashboard() {
  const { user } = useAuth();
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);
  const [tasks, setTasks] = useState<CheckInOut[]>([
    {
      id: '1',
      guestName: 'John Smith',
      roomNumber: '205',
      roomType: 'Deluxe Single',
      checkInDate: '2025-10-04',
      checkOutDate: '2025-10-08',
      status: 'pending',
      amount: 600
    },
    {
      id: '2',
      guestName: 'Sarah Johnson',
      roomNumber: '312',
      roomType: 'Executive Suite',
      checkInDate: '2025-10-03',
      checkOutDate: '2025-10-05',
      status: 'checked-in',
      amount: 700
    },
    {
      id: '3',
      guestName: 'Michael Brown',
      roomNumber: '108',
      roomType: 'Superior Double',
      checkInDate: '2025-10-01',
      checkOutDate: '2025-10-04',
      status: 'checked-in',
      amount: 660
    }
  ]);

  const handleCheckIn = (id: string) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, status: 'checked-in' as const } : task
    ));
    setToast({ message: 'Guest checked in successfully', type: 'success' });
  };

  const handleCheckOut = (id: string) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, status: 'checked-out' as const } : task
    ));
    setToast({ message: 'Guest checked out successfully', type: 'success' });
  };

  const pendingCheckIns = tasks.filter(t => t.status === 'pending');
  const activeCheckOuts = tasks.filter(t => t.status === 'checked-in');
  const completedToday = tasks.filter(t => t.status === 'checked-out');

  return (
    <div className="min-h-screen bg-slate-50">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold mb-2">Clerk Dashboard</h1>
          <p className="text-slate-300">Welcome, {user?.name} - Manage check-ins and check-outs</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <ReportCard
            title="Pending Check-ins"
            value={pendingCheckIns.length}
            icon={<UserCheck className="h-6 w-6 text-amber-600" />}
            subtitle="Guests arriving today"
          />
          <ReportCard
            title="Active Check-outs"
            value={activeCheckOuts.length}
            icon={<LogOutIcon className="h-6 w-6 text-amber-600" />}
            subtitle="Guests departing today"
          />
          <ReportCard
            title="Completed Today"
            value={completedToday.length}
            icon={<CheckCircle className="h-6 w-6 text-amber-600" />}
            subtitle="Processed tasks"
          />
        </div>

        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Pending Check-ins</h2>
          {pendingCheckIns.length === 0 ? (
            <div className="bg-white rounded-xl shadow-lg p-8 text-center">
              <UserCheck className="h-12 w-12 text-slate-400 mx-auto mb-4" />
              <p className="text-slate-600">No pending check-ins</p>
            </div>
          ) : (
            <div className="space-y-4">
              {pendingCheckIns.map(task => (
                <div key={task.id} className="bg-white rounded-xl shadow-lg p-6 flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-slate-900 mb-1">{task.guestName}</h3>
                    <div className="flex items-center space-x-4 text-sm text-slate-600">
                      <span>Room {task.roomNumber} - {task.roomType}</span>
                      <span>•</span>
                      <span>Check-in: {new Date(task.checkInDate).toLocaleDateString()}</span>
                      <span>•</span>
                      <span className="font-semibold text-amber-600">${task.amount}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCheckIn(task.id)}
                    className="px-6 py-2 bg-green-500 hover:bg-green-600 text-white font-medium rounded-lg transition-colors"
                  >
                    Check In
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Active Check-outs</h2>
          {activeCheckOuts.length === 0 ? (
            <div className="bg-white rounded-xl shadow-lg p-8 text-center">
              <LogOutIcon className="h-12 w-12 text-slate-400 mx-auto mb-4" />
              <p className="text-slate-600">No active check-outs</p>
            </div>
          ) : (
            <div className="space-y-4">
              {activeCheckOuts.map(task => (
                <div key={task.id} className="bg-white rounded-xl shadow-lg p-6 flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-slate-900 mb-1">{task.guestName}</h3>
                    <div className="flex items-center space-x-4 text-sm text-slate-600">
                      <span>Room {task.roomNumber} - {task.roomType}</span>
                      <span>•</span>
                      <span>Check-out: {new Date(task.checkOutDate).toLocaleDateString()}</span>
                      <span>•</span>
                      <span className="font-semibold text-amber-600">${task.amount}</span>
                    </div>
                  </div>
                  <div className="flex space-x-3">
                    <button className="px-6 py-2 bg-amber-500 hover:bg-amber-600 text-white font-medium rounded-lg transition-colors">
                      View Bill
                    </button>
                    <button
                      onClick={() => handleCheckOut(task.id)}
                      className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-lg transition-colors"
                    >
                      Check Out
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
