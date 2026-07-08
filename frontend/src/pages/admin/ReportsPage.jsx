import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, LineChart, Line
} from 'recharts';
import { TrendingUp, Download, Calendar } from 'lucide-react';
import api from '../../services/api';
import toast from 'react-hot-toast';
import dayjs from 'dayjs';

const DEMO = {
  daily: [
    { date: 'Mon', revenue: 3200, orders: 18 }, { date: 'Tue', revenue: 4100, orders: 22 },
    { date: 'Wed', revenue: 3800, orders: 20 }, { date: 'Thu', revenue: 5200, orders: 28 },
    { date: 'Fri', revenue: 6100, orders: 35 }, { date: 'Sat', revenue: 7800, orders: 42 },
    { date: 'Sun', revenue: 4580, orders: 23 },
  ],
  weekly: [
    { week: 'Week 1', revenue: 28000, orders: 148 }, { week: 'Week 2', revenue: 32000, orders: 172 },
    { week: 'Week 3', revenue: 29500, orders: 155 }, { week: 'Week 4', revenue: 38000, orders: 200 },
  ],
  monthly: [
    { month: 'Jan', revenue: 95000, orders: 520 }, { month: 'Feb', revenue: 88000, orders: 480 },
    { month: 'Mar', revenue: 112000, orders: 610 }, { month: 'Apr', revenue: 125000, orders: 680 },
    { month: 'May', revenue: 138000, orders: 750 }, { month: 'Jun', revenue: 145200, orders: 790 },
  ],
};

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

export default function ReportsPage() {
  const [activeTab, setActiveTab] = useState('daily');
  const [data, setData] = useState(DEMO);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [d, w, m] = await Promise.all([
          api.get('/reports/daily'),
          api.get('/reports/weekly'),
          api.get('/reports/monthly'),
        ]);
        const daily = d.data.data.map(r => ({ date: r.date, revenue: r.revenue, orders: r.orders }));
        const weekly = w.data.data.map(r => ({ week: r.week, revenue: r.revenue, orders: r.orders }));
        const monthly = m.data.data.map(r => ({ month: r.month, revenue: r.revenue, orders: r.orders }));
        if (daily.some(d => d.revenue > 0 || d.orders > 0)) setData({ daily, weekly, monthly });
      } catch {}
    };
    fetchAll();
  }, []);

  const currentData = data[activeTab];
  const xKey = activeTab === 'daily' ? 'date' : activeTab === 'weekly' ? 'week' : 'month';
  const totalRevenue = currentData.reduce((s, r) => s + r.revenue, 0);
  const totalOrders = currentData.reduce((s, r) => s + r.orders, 0);
  const avgOrder = totalOrders > 0 ? (totalRevenue / totalOrders).toFixed(0) : 0;

  const handleExport = () => {
    const csv = [
      [xKey.charAt(0).toUpperCase() + xKey.slice(1), 'Revenue (₹)', 'Orders'].join(','),
      ...currentData.map(r => [r[xKey], r.revenue, r.orders].join(',')),
    ].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vrundavan-${activeTab}-report-${dayjs().format('YYYYMMDD')}.csv`;
    a.click();
    toast.success('Report exported as CSV!');
  };

  return (
    <div className="page-enter">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-display font-bold text-primary-700">Reports & Analytics</h1>
          <p className="text-gray-500 text-sm">Sales performance overview</p>
        </div>
        <button onClick={handleExport} className="btn-primary text-sm py-2.5 px-5">
          <Download className="w-4 h-4" /> Export CSV
        </button>
      </div>

      {/* Period Tabs */}
      <div className="flex gap-2 mb-6">
        {['daily', 'weekly', 'monthly'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-2.5 rounded-xl text-sm font-medium transition-all ${activeTab === tab ? 'bg-primary-700 text-white shadow-lg shadow-primary-700/25' : 'bg-white border border-gray-200 text-gray-600 hover:border-primary-300'}`}
          >
            <Calendar className="w-4 h-4 inline mr-1.5 -mt-0.5" />
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {[
          { label: 'Total Revenue', value: `₹${totalRevenue.toLocaleString()}`, sub: `${activeTab} total`, color: 'bg-primary-700' },
          { label: 'Total Orders', value: totalOrders, sub: `${activeTab} count`, color: 'bg-gold-500' },
          { label: 'Avg Order Value', value: `₹${avgOrder}`, sub: 'per bill', color: 'bg-blue-600' },
        ].map(({ label, value, sub, color }) => (
          <motion.div key={label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card p-5">
            <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center mb-3`}>
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <div className="text-2xl font-display font-bold text-gray-800">{value}</div>
            <div className="text-sm text-gray-500 mt-0.5">{label}</div>
            <div className="text-xs text-gray-400">{sub}</div>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="card p-6">
          <h2 className="font-display font-semibold text-gray-800 mb-5">
            Revenue — {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
          </h2>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={currentData}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#1a4a2e" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#1a4a2e" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey={xKey} tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="revenue" stroke="#1a4a2e" strokeWidth={2.5} fill="url(#revGrad)" name="revenue" dot={{ fill: '#1a4a2e', r: 4 }} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Orders Chart */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="card p-6">
          <h2 className="font-display font-semibold text-gray-800 mb-5">Orders Count</h2>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={currentData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey={xKey} tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="orders" fill="#d4a017" radius={[6, 6, 0, 0]} name="orders" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Revenue vs Orders Line */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card p-6 xl:col-span-2">
          <h2 className="font-display font-semibold text-gray-800 mb-5">Revenue vs Orders Comparison</h2>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={currentData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey={xKey} tick={{ fontSize: 11 }} />
              <YAxis yAxisId="left" tick={{ fontSize: 11 }} tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
              <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11 }} />
              <Tooltip content={<CustomTooltip />} />
              <Line yAxisId="left" type="monotone" dataKey="revenue" stroke="#1a4a2e" strokeWidth={2.5} dot={{ r: 4 }} name="revenue" />
              <Line yAxisId="right" type="monotone" dataKey="orders" stroke="#d4a017" strokeWidth={2.5} dot={{ r: 4 }} name="orders" strokeDasharray="5 5" />
            </LineChart>
          </ResponsiveContainer>
          <div className="flex gap-6 mt-4 justify-center">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <div className="w-4 h-0.5 bg-primary-700" /><span>Revenue</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <div className="w-4 h-0.5 bg-gold-500 border-dashed" style={{ borderTop: '2px dashed' }} /><span>Orders</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
