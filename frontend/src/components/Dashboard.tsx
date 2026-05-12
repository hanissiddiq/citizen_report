import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  BarChart3, 
  MessageSquarePlus, 
  ChevronRight,
  MapPin,
  Clock,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { cn } from '../lib/utils';

const Dashboard = () => (
  <motion.div 
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    className="space-y-6"
  >
    <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">City Overview</h1>
        <p className="text-slate-500">Real-time governance and infrastructure metrics.</p>
      </div>
      <div className="flex items-center gap-2 bg-white p-1 rounded-lg border border-slate-200 shadow-sm self-start">
        <button className="px-3 py-1.5 text-sm font-medium rounded-md bg-civic-50 text-civic-700">Today</button>
        <button className="px-3 py-1.5 text-sm font-medium rounded-md text-slate-600 hover:bg-slate-50">Week</button>
        <button className="px-3 py-1.5 text-sm font-medium rounded-md text-slate-600 hover:bg-slate-50">Month</button>
      </div>
    </header>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {[
        { label: 'Active Issues', value: '1,284', change: '+12%', icon: AlertCircle, color: 'text-amber-600', bg: 'bg-amber-50' },
        { label: 'Resolved (24h)', value: '432', change: '+8%', icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
        { label: 'Citizen Reports', value: '89', change: '-5%', icon: MessageSquarePlus, color: 'text-civic-600', bg: 'bg-civic-50' },
        { label: 'Services Rating', value: '4.8', change: '+2%', icon: BarChart3, color: 'text-indigo-600', bg: 'bg-indigo-50' },
      ].map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="flex items-center justify-between mb-4">
            <div className={cn("p-2 rounded-xl", stat.bg)}>
              <stat.icon className={cn("w-6 h-6", stat.color)} />
            </div>
            <span className={cn("text-xs font-bold px-2 py-1 rounded-full", 
              stat.change.startsWith('+') ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"
            )}>
              {stat.change}
            </span>
          </div>
          <p className="text-sm font-medium text-slate-500">{stat.label}</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</p>
        </motion.div>
      ))}
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold">Recent Reports</h3>
          <Link to="/issues" className="text-sm font-semibold text-civic-600 hover:text-civic-700 flex items-center gap-1">
            View all <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="space-y-4">
          {[
            { title: 'Broken Street Light', location: 'Elm St, West District', status: 'Pending', time: '2h ago', level: 'Medium' },
            { title: 'Water Leakage', location: 'Oak Avenue, Central', status: 'In Progress', time: '4h ago', level: 'High' },
            { title: 'Pothole Repair', location: 'Marina Bay Road', status: 'Resolved', time: '1d ago', level: 'Low' },
          ].map((issue, i) => (
            <div key={i} className="flex items-center justify-between p-4 rounded-xl border border-slate-100 hover:bg-slate-50 transition-colors cursor-pointer group">
              <div className="flex items-center gap-4">
                <div className={cn("w-2 h-10 rounded-full", 
                  issue.status === 'Resolved' ? 'bg-emerald-400' : issue.status === 'In Progress' ? 'bg-civic-400' : 'bg-amber-400'
                )} />
                <div>
                  <h4 className="font-bold group-hover:text-civic-600 transition-colors">{issue.title}</h4>
                  <div className="flex items-center gap-3 mt-1 text-sm text-slate-500">
                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {issue.location}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {issue.time}</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <span className={cn("text-xs font-bold px-3 py-1 rounded-full border", 
                  issue.status === 'Resolved' ? 'border-emerald-200 text-emerald-700 bg-emerald-50' : 
                  issue.status === 'In Progress' ? 'border-civic-200 text-civic-700 bg-civic-50' : 
                  'border-amber-200 text-amber-700 bg-amber-50'
                )}>
                  {issue.status}
                </span>
                <p className="text-[10px] uppercase tracking-wider text-slate-400 mt-2 font-bold">{issue.level} Priority</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="p-6 rounded-2xl bg-slate-900 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10 flex flex-col h-full">
          <h3 className="text-xl font-bold mb-2">Report an Issue</h3>
          <p className="text-slate-400 text-sm mb-6">Found any problem in the city? Help us fix it faster by reporting it with a photo and location.</p>
          <div className="mt-auto">
            <Link 
              to="/report" 
              className="w-full flex items-center justify-center gap-2 bg-civic-500 hover:bg-civic-400 text-white font-bold py-4 rounded-xl transition-all active:scale-95 shadow-lg shadow-civic-500/20"
            >
              <MessageSquarePlus className="w-5 h-5" />
              Create New Report
            </Link>
          </div>
        </div>
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-64 h-64 bg-civic-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-48 h-48 bg-indigo-500/20 rounded-full blur-2xl" />
      </div>
    </div>
  </motion.div>
);

export default Dashboard;
