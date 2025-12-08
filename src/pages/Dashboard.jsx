import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6 mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                Welcome, {user?.name}!
              </h1>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                This is your personal dashboard
              </p>
            </div>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              Logout
            </button>
          </div>
        </div>

        {/* User Info Card */}
        <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Account Information
          </h2>
          <div className="space-y-3">
            <div className="flex border-b border-gray-200 dark:border-gray-700 pb-3">
              <span className="font-medium text-gray-700 dark:text-gray-300 w-32">
                Name:
              </span>
              <span className="text-gray-900 dark:text-white">{user?.name}</span>
            </div>
            <div className="flex border-b border-gray-200 dark:border-gray-700 pb-3">
              <span className="font-medium text-gray-700 dark:text-gray-300 w-32">
                Email:
              </span>
              <span className="text-gray-900 dark:text-white">{user?.email}</span>
            </div>
            <div className="flex border-b border-gray-200 dark:border-gray-700 pb-3">
              <span className="font-medium text-gray-700 dark:text-gray-300 w-32">
                Role:
              </span>
              <span className="text-gray-900 dark:text-white capitalize">
                {user?.role}
              </span>
            </div>
            <div className="flex">
              <span className="font-medium text-gray-700 dark:text-gray-300 w-32">
                Member Since:
              </span>
              <span className="text-gray-900 dark:text-white">
                {user?.createdAt
                  ? new Date(user.createdAt).toLocaleDateString()
                  : 'N/A'}
              </span>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6 text-center">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Favorites
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              View your favorite anime
            </p>
            <button
              onClick={() => navigate('/favorites')}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              Go to Favorites
            </button>
          </div>

          <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6 text-center">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Browse Genres
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Explore anime by genre
            </p>
            <button
              onClick={() => navigate('/genres')}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              Browse Genres
            </button>
          </div>

          <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6 text-center">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Home
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Return to homepage
            </p>
            <button
              onClick={() => navigate('/')}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              Go Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
