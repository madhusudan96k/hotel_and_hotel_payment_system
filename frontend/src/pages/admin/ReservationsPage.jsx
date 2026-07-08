import { useEffect, useMemo, useState } from 'react';
import { RefreshCw, Search, CalendarDays } from 'lucide-react';
import api from '../../services/api';
import toast from 'react-hot-toast';
import dayjs from 'dayjs';

const statusStyles = {
  new: 'bg-blue-100 text-blue-700',
  confirmed: 'bg-green-100 text-green-700',
  declined: 'bg-red-100 text-red-700',
};

export default function ReservationsPage() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState('');

  const fetchRequests = async () => {
    setRefreshing(true);
    try {
      const res = await api.get('/reservations');
      setRequests(res.data.data || []);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Unable to load reservation requests.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const filteredRequests = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return requests;
    return requests.filter((request) =>
      request.name.toLowerCase().includes(query)
      || request.phone.toLowerCase().includes(query)
      || request.email?.toLowerCase().includes(query)
      || request.message?.toLowerCase().includes(query)
      || request.guests?.toLowerCase().includes(query)
      || request.date?.toLowerCase().includes(query)
    );
  }, [requests, search]);

  const summary = {
    total: requests.length,
    newRequests: requests.filter((request) => request.status === 'new').length,
    confirmed: requests.filter((request) => request.status === 'confirmed').length,
    declined: requests.filter((request) => request.status === 'declined').length,
  };

  return (
    <div className="page-enter">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-6">
        <div>
          <h1 className="text-2xl font-display font-bold text-primary-700">Reservation Requests</h1>
          <p className="text-gray-500 text-sm">View all client reservation requests submitted from the contact page.</p>
        </div>
        <button onClick={fetchRequests} disabled={refreshing} className="btn-outline text-sm py-2.5 px-5 self-start sm:self-auto">
          <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} /> Refresh
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Total Requests', value: summary.total, color: 'bg-primary-700', icon: CalendarDays },
          { label: 'New', value: summary.newRequests, color: 'bg-blue-500', icon: CalendarDays },
          { label: 'Confirmed', value: summary.confirmed, color: 'bg-green-500', icon: CalendarDays },
          { label: 'Declined', value: summary.declined, color: 'bg-red-500', icon: CalendarDays },
        ].map((item) => (
          <div key={item.label} className="card p-4 flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl ${item.color} flex items-center justify-center`}>
              <item.icon className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-800">{item.value}</div>
              <div className="text-xs text-gray-500">{item.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search requests by name, phone, email, date or message..."
          className="input pl-10 text-sm"
        />
      </div>

      {loading ? (
        <div className="card overflow-hidden">
          {Array.from({ length: 6 }).map((_, i) => <div key={i} className="h-14 shimmer border-b border-gray-50" />)}
        </div>
      ) : filteredRequests.length === 0 ? (
        <div className="card p-12 text-center">
          <CalendarDays className="w-14 h-14 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-400 text-lg font-display">No reservation requests found.</p>
        </div>
      ) : (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50">
                  <th className="text-left py-3 px-4 text-gray-500 font-medium">Name</th>
                  <th className="text-left py-3 px-4 text-gray-500 font-medium">Phone</th>
                  <th className="text-left py-3 px-4 text-gray-500 font-medium">Email</th>
                  <th className="text-left py-3 px-4 text-gray-500 font-medium">Guests</th>
                  <th className="text-left py-3 px-4 text-gray-500 font-medium">Date</th>
                  <th className="text-left py-3 px-4 text-gray-500 font-medium">Message</th>
                  <th className="text-left py-3 px-4 text-gray-500 font-medium">Status</th>
                  <th className="text-left py-3 px-4 text-gray-500 font-medium">Received</th>
                </tr>
              </thead>
              <tbody>
                {filteredRequests.map((request) => (
                  <tr key={request._id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="py-3 px-4 font-medium text-gray-800">{request.name}</td>
                    <td className="py-3 px-4 text-gray-500">{request.phone}</td>
                    <td className="py-3 px-4 text-gray-500">{request.email || '-'}</td>
                    <td className="py-3 px-4 text-gray-700">{request.guests}</td>
                    <td className="py-3 px-4 text-gray-700">{request.date || '-'}</td>
                    <td className="py-3 px-4 text-gray-500 line-clamp-2">{request.message || '-'}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${statusStyles[request.status] || 'bg-gray-100 text-gray-700'}`}>
                        {request.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-gray-500">{dayjs(request.createdAt).format('DD MMM YYYY, HH:mm')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
