import { useEffect, useMemo, useState } from 'react';
import { RefreshCw, Search, Users, Receipt, IndianRupee, Clock } from 'lucide-react';
import api from '../../services/api';
import toast from 'react-hot-toast';
import dayjs from 'dayjs';

const money = (value) => `Rs ${Number(value || 0).toLocaleString('en-IN')}`;

const StatCard = ({ label, value, icon: Icon, color }) => (
  <div className="card p-4 flex items-center gap-3">
    <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center`}>
      <Icon className="w-5 h-5 text-white" />
    </div>
    <div>
      <div className="text-2xl font-bold text-gray-800">{value}</div>
      <div className="text-xs text-gray-500">{label}</div>
    </div>
  </div>
);

export default function CustomersPage() {
  const [customers, setCustomers] = useState([]);
  const [summary, setSummary] = useState({
    totalCustomers: 0,
    totalVisits: 0,
    totalRevenue: 0,
    pendingAmount: 0,
  });
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchCustomers = async () => {
    setRefreshing(true);
    try {
      const res = await api.get('/customers');
      setCustomers(res.data.data || []);
      setSummary(res.data.summary || {});
    } catch (err) {
      toast.error(err.response?.data?.message || 'Customer data failed to load');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return customers;
    return customers.filter((customer) =>
      customer.name.toLowerCase().includes(query) ||
      customer.mobileNumber?.toLowerCase().includes(query) ||
      String(customer.lastTable || '').includes(query)
    );
  }, [customers, search]);

  return (
    <div className="page-enter">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-6">
        <div>
          <h1 className="text-2xl font-display font-bold text-primary-700">Customer Data</h1>
          <p className="text-gray-500 text-sm">{filtered.length} customers from live orders and bills</p>
        </div>
        <button onClick={fetchCustomers} disabled={refreshing} className="btn-outline text-sm py-2.5 px-5 self-start sm:self-auto">
          <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} /> Refresh
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Customers" value={summary.totalCustomers || 0} icon={Users} color="bg-primary-700" />
        <StatCard label="Visits" value={summary.totalVisits || 0} icon={Receipt} color="bg-blue-500" />
        <StatCard label="Paid Revenue" value={money(summary.totalRevenue)} icon={IndianRupee} color="bg-green-500" />
        <StatCard label="Pending" value={money(summary.pendingAmount)} icon={Clock} color="bg-amber-500" />
      </div>

      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name, mobile, or table..."
          className="input pl-10 text-sm"
        />
      </div>

      {loading ? (
        <div className="card overflow-hidden">
          {Array.from({ length: 6 }).map((_, i) => <div key={i} className="h-14 shimmer border-b border-gray-50" />)}
        </div>
      ) : filtered.length === 0 ? (
        <div className="card p-12 text-center">
          <Users className="w-14 h-14 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-400 text-lg font-display">No customer records found</p>
        </div>
      ) : (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50">
                  <th className="text-left py-3 px-4 text-gray-500 font-medium">Customer</th>
                  <th className="text-left py-3 px-4 text-gray-500 font-medium">Mobile</th>
                  <th className="text-left py-3 px-4 text-gray-500 font-medium">Orders</th>
                  <th className="text-left py-3 px-4 text-gray-500 font-medium">Bills</th>
                  <th className="text-left py-3 px-4 text-gray-500 font-medium">Paid</th>
                  <th className="text-left py-3 px-4 text-gray-500 font-medium">Pending</th>
                  <th className="text-left py-3 px-4 text-gray-500 font-medium">Last Visit</th>
                  <th className="text-left py-3 px-4 text-gray-500 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((customer) => (
                  <tr key={customer.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="py-3 px-4 font-medium text-gray-800">{customer.name}</td>
                    <td className="py-3 px-4 text-gray-500">{customer.mobileNumber || '-'}</td>
                    <td className="py-3 px-4 text-gray-700">{customer.orders}</td>
                    <td className="py-3 px-4 text-gray-700">{customer.bills}</td>
                    <td className="py-3 px-4 font-semibold text-green-700">{money(customer.totalSpent)}</td>
                    <td className="py-3 px-4 font-semibold text-amber-700">{money(customer.pendingAmount)}</td>
                    <td className="py-3 px-4 text-gray-500">
                      {customer.lastVisit ? dayjs(customer.lastVisit).format('DD MMM YYYY, HH:mm') : '-'}
                    </td>
                    <td className="py-3 px-4">
                      <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-primary-50 text-primary-700 capitalize">
                        {customer.latestStatus || 'active'}
                      </span>
                    </td>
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
