import { motion } from 'motion/react';
import { 
  Search, 
  Filter, 
  MapPin, 
  Clock, 
  MoreVertical,
  ChevronDown,
  AlertCircle,
  CheckCircle2,
  Construction
} from 'lucide-react';
import { cn } from '../lib/utils';

const issues = [
  { id: 1, title: 'Broken Street Light', location: 'Elm St, West District', status: 'Pending', time: '2h ago', level: 'Medium', author: 'Anna S.' },
  { id: 2, title: 'Water Leakage', location: 'Oak Avenue, Central', status: 'In Progress', time: '4h ago', level: 'High', author: 'Mark D.' },
  { id: 3, title: 'Pothole Repair', location: 'Marina Bay Road', status: 'Resolved', time: '1d ago', level: 'Low', author: 'City Admin' },
  { id: 4, title: 'Graffiti Cleanup', location: 'Public Library Wall', status: 'In Progress', time: '5h ago', level: 'Low', author: 'Resident X' },
  { id: 5, title: 'Blocked Drainage', location: 'South Side Bridge', status: 'Pending', time: '8h ago', level: 'High', author: 'Tom R.' },
  { id: 6, title: 'Traffic Signal Failure', location: 'Cross Junction 4', status: 'In Progress', time: '1h ago', level: 'Critical', author: 'Traffic Dept' },
];

const IssuesList = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="space-y-6 pb-12"
    >
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Community Issues</h1>
          <p className="text-slate-500">Track and monitor reported issues across the city.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search issues..." 
              className="pl-10 pr-4 py-2 rounded-xl bg-white border border-slate-200 focus:ring-2 focus:ring-civic-500 transition-all text-sm outline-none w-full md:w-64 shadow-sm"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 text-sm font-semibold hover:bg-slate-50 transition-colors shadow-sm">
            <Filter className="w-4 h-4" />
            Filter
            <ChevronDown className="w-4 h-4 opacity-50" />
          </button>
        </div>
      </header>

      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
        {['All Issues', 'My Reports', 'Resolved', 'In Progress', 'Pending'].map((tab, i) => (
          <button 
            key={tab}
            className={cn(
              "px-4 py-1.5 rounded-full text-sm font-semibold whitespace-nowrap transition-all",
              i === 0 ? "bg-civic-600 text-white shadow-lg shadow-civic-600/20" : "bg-white border border-slate-200 text-slate-600 hover:border-slate-300"
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {issues.map((issue, i) => (
          <motion.div
            key={issue.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            className="group flex flex-col bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-civic-200 transition-all duration-300 overflow-hidden cursor-pointer"
          >
            <div className="p-5 flex-1">
              <div className="flex items-start justify-between mb-4">
                <div className={cn("p-2 rounded-xl bg-slate-50", 
                  issue.status === 'Resolved' ? 'bg-emerald-50 text-emerald-600' : 
                  issue.status === 'In Progress' ? 'bg-civic-50 text-civic-600' : 
                  'bg-amber-50 text-amber-600'
                )}>
                  {issue.status === 'Resolved' ? <CheckCircle2 className="w-5 h-5" /> : 
                   issue.status === 'In Progress' ? <Construction className="w-5 h-5" /> : 
                   <AlertCircle className="w-5 h-5" />}
                </div>
                <button className="p-1 rounded-lg hover:bg-slate-100 text-slate-400">
                  <MoreVertical className="w-4 h-4" />
                </button>
              </div>

              <h3 className="text-lg font-bold group-hover:text-civic-600 transition-colors mb-2">{issue.title}</h3>
              
              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <MapPin className="w-4 h-4" />
                  {issue.location}
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <Clock className="w-4 h-4" />
                  {issue.time}
                </div>
              </div>

              <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-50">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-slate-200 ring-2 ring-white"></div>
                  <span className="text-xs font-semibold text-slate-400">{issue.author}</span>
                </div>
                <span className={cn("text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded bg-slate-100 text-slate-500", 
                  issue.level === 'Critical' ? 'bg-rose-100 text-rose-600' : 
                  issue.level === 'High' ? 'bg-orange-100 text-orange-600' : ''
                )}>
                  {issue.level} Priority
                </span>
              </div>
            </div>
            
            <div className={cn("h-1 w-full", 
               issue.status === 'Resolved' ? 'bg-emerald-500' : 
               issue.status === 'In Progress' ? 'bg-civic-500' : 
               'bg-amber-500'
            )} />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default IssuesList;
