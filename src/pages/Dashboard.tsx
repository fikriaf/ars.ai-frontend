import React from 'react';
import { 
  Users, 
  TrendingUp, 
  Clock, 
  ArrowUpRight, 
  ArrowDownRight,
  MoreHorizontal,
  Search,
  Bell,
  Calendar,
  Filter,
  Download,
  MapPin
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { cn } from '../lib/utils';

const trafficData = [
  { name: 'Mon', value: 4000 },
  { name: 'Tue', value: 3000 },
  { name: 'Wed', value: 2000 },
  { name: 'Thu', value: 2780 },
  { name: 'Fri', value: 1890 },
  { name: 'Sat', value: 2390 },
  { name: 'Sun', value: 3490 },
];

const topPages = [
  { path: '/home', views: '12,450', bounce: '24.5%', time: '2m 45s' },
  { path: '/pricing', views: '8,210', bounce: '32.1%', time: '1m 12s' },
  { path: '/blog/ai-trends', views: '5,670', bounce: '18.9%', time: '4m 20s' },
  { path: '/docs/api', views: '4,120', bounce: '12.4%', time: '6m 10s' },
  { path: '/contact', views: '2,890', bounce: '45.2%', time: '0m 45s' },
];

const locationData = [
  { name: 'USA', value: 45, color: '#003b93' },
  { name: 'UK', value: 15, color: '#0051c3' },
  { name: 'Germany', value: 12, color: '#434653' },
  { name: 'India', value: 10, color: '#c3c6d6' },
  { name: 'Others', value: 18, color: '#f0eded' },
];

const MetricCard = ({ title, value, change, trend, icon: Icon }: any) => (
  <div className="bg-white p-6 rounded-2xl border border-outline-variant card-shadow flex flex-col gap-4">
    <div className="flex justify-between items-start">
      <div className="p-2.5 bg-surface-container rounded-xl">
        <Icon className="w-6 h-6 text-primary" />
      </div>
      <div className={cn(
        "flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full",
        trend === 'up' ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
      )}>
        {trend === 'up' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
        {change}
      </div>
    </div>
    <div>
      <p className="text-on-surface-variant text-sm font-medium">{title}</p>
      <h3 className="text-3xl font-display font-bold mt-1 tracking-tight">{value}</h3>
    </div>
  </div>
);

export const Dashboard = () => {
  return (
    <div className="flex-1 min-h-screen bg-surface p-4 md:p-8 overflow-y-auto">
      <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8 mt-12 lg:mt-0">
        <div>
          <h1 className="text-2xl md:text-3xl font-display font-bold tracking-tight">Analytics Overview</h1>
          <p className="text-on-surface-variant text-sm md:text-base font-medium">Welcome back, Vulgan. Here's what's happening today.</p>
        </div>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
          <div className="relative flex-1 sm:flex-none">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
            <input 
              type="text" 
              placeholder="Search metrics..." 
              className="w-full sm:w-64 pl-10 pr-4 py-2 bg-white border border-outline-variant rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>
          <div className="flex items-center gap-4">
            <button className="flex-1 sm:flex-none p-2.5 bg-white border border-outline-variant rounded-xl hover:bg-surface-container transition-colors relative flex justify-center">
              <Bell className="w-5 h-5 text-on-surface" />
              <span className="absolute top-2 right-2 sm:right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <button className="flex-[2] sm:flex-none bg-primary text-white px-4 py-2.5 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-primary-container transition-colors text-sm">
              <Download className="w-4 h-4" />
              Export Data
            </button>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <MetricCard 
          title="Total Traffic" 
          value="124,592" 
          change="+12.5%" 
          trend="up" 
          icon={Users} 
        />
        <MetricCard 
          title="Conversion Rate" 
          value="3.24%" 
          change="+2.1%" 
          trend="up" 
          icon={TrendingUp} 
        />
        <MetricCard 
          title="Avg. Session Time" 
          value="4m 32s" 
          change="-0.8%" 
          trend="down" 
          icon={Clock} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-4 md:p-6 rounded-2xl border border-outline-variant card-shadow">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <h3 className="font-display font-bold text-xl">Traffic Trends</h3>
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button className="flex-1 sm:flex-none px-3 py-1.5 text-sm font-semibold bg-primary/10 text-primary rounded-lg">7 Days</button>
              <button className="flex-1 sm:flex-none px-3 py-1.5 text-sm font-semibold text-on-surface-variant hover:bg-surface-container rounded-lg">30 Days</button>
              <button className="p-1.5 text-on-surface-variant hover:bg-surface-container rounded-lg">
                <Calendar className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trafficData}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#003b93" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#003b93" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0eded" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#434653', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#434653', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #c3c6d6', boxShadow: '0 4px 20px rgba(0,0,0,0.05)'}}
                  itemStyle={{color: '#003b93', fontWeight: 600}}
                />
                <Area type="monotone" dataKey="value" stroke="#003b93" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-outline-variant card-shadow">
          <div className="flex items-center gap-2 mb-6">
            <MapPin className="w-5 h-5 text-primary" />
            <h3 className="font-display font-bold text-xl">Audience Location</h3>
          </div>
          <div className="flex flex-col gap-6">
            <div className="h-[200px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={locationData} layout="vertical">
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fill: '#434653', fontSize: 12}} width={70} />
                  <Tooltip cursor={{fill: 'transparent'}} />
                  <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={20}>
                    {locationData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-4">
              {locationData.map((item) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{backgroundColor: item.color}}></div>
                    <span className="text-sm font-medium text-on-surface-variant">{item.name}</span>
                  </div>
                  <span className="text-sm font-bold">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-3 bg-white p-6 rounded-2xl border border-outline-variant card-shadow">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-display font-bold text-xl">Top Performing Pages</h3>
            <button className="text-primary font-semibold text-sm flex items-center gap-1 hover:underline">
              View All Pages <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-outline-variant">
                  <th className="text-left py-4 text-xs font-bold text-on-surface-variant uppercase tracking-wider">Page Path</th>
                  <th className="text-left py-4 text-xs font-bold text-on-surface-variant uppercase tracking-wider">Page Views</th>
                  <th className="text-left py-4 text-xs font-bold text-on-surface-variant uppercase tracking-wider">Bounce Rate</th>
                  <th className="text-left py-4 text-xs font-bold text-on-surface-variant uppercase tracking-wider">Avg. Time</th>
                  <th className="text-right py-4 text-xs font-bold text-on-surface-variant uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {topPages.map((page) => (
                  <tr key={page.path} className="hover:bg-surface-container transition-colors group">
                    <td className="py-4 font-medium text-sm text-primary group-hover:underline cursor-pointer">{page.path}</td>
                    <td className="py-4 text-sm font-bold">{page.views}</td>
                    <td className="py-4 text-sm text-on-surface-variant">{page.bounce}</td>
                    <td className="py-4 text-sm text-on-surface-variant">{page.time}</td>
                    <td className="py-4 text-right">
                      <button className="p-1.5 hover:bg-outline-variant rounded-lg transition-colors">
                        <MoreHorizontal className="w-4 h-4 text-on-surface-variant" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
