import { Link, useNavigate } from 'react-router-dom';
import { Hotel, LogOut, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getDashboardLink = () => {
    if (!user) return null;

    const dashboardMap = {
      customer: '/dashboard/customer',
      clerk: '/dashboard/clerk',
      manager: '/dashboard/manager',
      travel_company: '/dashboard/travel'
    };

    return dashboardMap[user.role];
  };

  return (
    <nav className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-3 group">
            <Hotel className="h-8 w-8 text-amber-400 group-hover:text-amber-300 transition-colors" />
            <span className="text-xl font-bold tracking-wide">Grand Bell Hotel</span>
          </Link>

          <div className="flex items-center space-x-6">
            <Link to="/rooms" className="hover:text-amber-400 transition-colors font-medium">
              Rooms
            </Link>

            {user ? (
              <>
                {getDashboardLink() && (
                  <Link
                    to={getDashboardLink()!}
                    className="hover:text-amber-400 transition-colors font-medium"
                  >
                    Dashboard
                  </Link>
                )}
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2 px-3 py-1 bg-slate-700 rounded-full">
                    <User className="h-4 w-4 text-amber-400" />
                    <span className="text-sm">{user.name}</span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-2 px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Logout</span>
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-4">
                <Link
                  to="/login"
                  className="px-4 py-2 hover:text-amber-400 transition-colors font-medium"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-900 rounded-lg transition-colors font-medium"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
