import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  TrendingUp, Receipt, CheckCircle, Clock, Users, IndianRupee,
  ArrowRight, ArrowUpRight
} from 'lucide-react';
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend, AreaChart, Area
} from 'recharts';
import api from '../../services/api';
import toast from 'react-hot-toast';
import dayjs from 'dayjs';

const StatCard = ({ label, value, icon: Icon, color, sub, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.5 }}
    whileHover={{ y: -4 }}
    className="card p-6 relative overflow-hidden group"
  >
    <div className={`absolute -top-4 -right-4 w-20 h-20 rounded-full opacity-10 ${color}`} />
    <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center mb-4 shadow-lg`}>
      <Icon className="w-6 h-6 text-white" />
    </div>
    <div className="text-3xl font-display font-bold text-gray-800">{value}</div>
    <div className="text-sm text-gray-500 mt-1">{label}</div>
    {sub && <div className="text-xs text-green-600 mt-1 font-medium">{sub}</div>}
  </motion.div>
);

export default function DashboardPage() {
  const [stats, setStats] = useState(null);
  const [dailyData, setDailyData] = useState([]);
  const [monthlyData, setMonthlyData] = useState([]);
  const [recentBills, setRecentBills] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [statsRes, dailyRes, monthlyRes, billsRes] = await Promise.all([
          api.get('/reports/dashboard'),
          api.get('/reports/daily'),
          api.get('/reports/monthly'),
          api.get('/bills?limit=5'),
        ]);
        setStats(statsRes.data.data);
        setDailyData(dailyRes.data.data);
        setMonthlyData(monthlyRes.data.data);
        setRecentBills(billsRes.data.data);
      } catch {
        // Use demo data when backend not connected
        setStats({ todayRevenue: 4580, todayBills: 23, totalBills: 312, paidBills: 298, pendingBills: 14, totalRevenue: 145200 });
        setDailyData([
          { date: 'Mon', revenue: 3200, orders: 18 },
          { date: 'Tue', revenue: 4100, orders: 22 },
          { date: 'Wed', revenue: 3800, orders: 20 },
          { date: 'Thu', revenue: 5200, orders: 28 },
          { date: 'Fri', revenue: 6100, orders: 35 },
          { date: 'Sat', revenue: 7800, orders: 42 },
          { date: 'Sun', revenue: 4580, orders: 23 },
        ]);
        setMonthlyData([
          { month: 'Jan 2024', revenue: 95000, orders: 520 },
          { month: 'Feb 2024', revenue: 88000, orders: 480 },
          { month: 'Mar 2024', revenue: 112000, orders: 610 },
          { month: 'Apr 2024', revenue: 125000, orders: 680 },
          { month: 'May 2024', revenue: 138000, orders: 750 },
          { month: 'Jun 2024', revenue: 145200, orders: 790 },
        ]);
        setRecentBills([]);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  const statCards = stats ? [
    { label: "Today's Revenue", value: `₹${stats.todayRevenue.toLocaleString()}`, icon: IndianRupee, color: 'bg-green-500', sub: '↑ Live', delay: 0 },
    { label: "Today's Bills", value: stats.todayBills, icon: Receipt, color: 'bg-blue-500', sub: 'New today', delay: 0.1 },
    { label: 'Paid Bills', value: stats.paidBills, icon: CheckCircle, color: 'bg-primary-700', sub: 'Completed', delay: 0.2 },
    { label: 'Pending Bills', value: stats.pendingBills, icon: Clock, color: 'bg-amber-500', sub: 'Awaiting payment', delay: 0.3 },
    { label: 'Total Bills', value: stats.totalBills, icon: Users, color: 'bg-purple-500', sub: 'All time', delay: 0.4 },
    { label: 'Total Revenue', value: `₹${(stats.totalRevenue / 1000).toFixed(1)}K`, icon: TrendingUp, color: 'bg-rose-500', sub: 'All time', delay: 0.5 },
  ] : [];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload?.length) {
      return (
        <div className="bg-white rounded-xl shadow-xl p-3 border border-gray-100 text-sm">
          <p className="font-semibold text-gray-700 mb-1">{label}</p>
          {payload.map((p) => (
            <p key={p.name} style={{ color: p.color }}>
              {p.name === 'revenue' ? `₹${p.value.toLocaleString()}` : `${p.value} orders`}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="page-enter">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-display font-bold text-primary-700">Dashboard</h1>
          <p className="text-gray-500 text-sm mt-0.5">{dayjs().format('dddd, DD MMMM YYYY')}</p>
        </div>
        <div className="flex gap-3">
          <Link to="/admin/billing" className="btn-gold text-sm px-5 py-2.5">
            + New Bill
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      {loading ? (
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="card p-6 h-32 shimmer" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
          {statCards.map((card) => <StatCard key={card.label} {...card} />)}
        </div>
      )}

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">
        {/* Daily Chart */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="card p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display font-semibold text-gray-800">Daily Sales (Last 7 Days)</h2>
            <Link to="/admin/reports" className="text-primary-700 text-sm hover:underline flex items-center gap-1">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={dailyData}>
              <defs>
                <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#1a4a2e" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#1a4a2e" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="date" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="revenue" stroke="#1a4a2e" strokeWidth={2} fill="url(#revenueGrad)" name="revenue" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Monthly Chart */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="card p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display font-semibold text-gray-800">Monthly Revenue (6 Months)</h2>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 12 }} tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="revenue" fill="#d4a017" radius={[6, 6, 0, 0]} name="revenue" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Recent Bills */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="card p-6"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display font-semibold text-gray-800">Recent Bills</h2>
          <Link to="/admin/billing" className="text-primary-700 text-sm hover:underline flex items-center gap-1">
            View All Bills <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {recentBills.length === 0 ? (
          <div className="text-center py-12">
            <Receipt className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-400 text-sm">No bills yet. Create your first bill!</p>
            <Link to="/admin/billing" className="btn-primary text-sm mt-4 inline-flex">
              + Create Bill
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left py-3 px-2 text-gray-500 font-medium">Invoice</th>
                  <th className="text-left py-3 px-2 text-gray-500 font-medium">Customer</th>
                  <th className="text-left py-3 px-2 text-gray-500 font-medium">Table</th>
                  <th className="text-left py-3 px-2 text-gray-500 font-medium">Amount</th>
                  <th className="text-left py-3 px-2 text-gray-500 font-medium">Status</th>
                  <th className="text-left py-3 px-2 text-gray-500 font-medium">Date</th>
                </tr>
              </thead>
              <tbody>
                {recentBills.map((bill) => (
                  <tr key={bill._id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="py-3 px-2 font-mono text-xs text-primary-700">{bill.invoiceNumber}</td>
                    <td className="py-3 px-2 font-medium">{bill.customerName}</td>
                    <td className="py-3 px-2 text-gray-500">T-{bill.tableNumber}</td>
                    <td className="py-3 px-2 font-semibold text-primary-700">₹{bill.grandTotal}</td>
                    <td className="py-3 px-2">
                      <span className={`badge-${bill.paymentStatus}`}>
                        {bill.paymentStatus.charAt(0).toUpperCase() + bill.paymentStatus.slice(1)}
                      </span>
                    </td>
                    <td className="py-3 px-2 text-gray-400 text-xs">{dayjs(bill.createdAt).format('DD/MM HH:mm')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </motion.div>
    </div>
  );
}
