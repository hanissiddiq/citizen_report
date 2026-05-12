import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BarChart3, 
  MessageSquarePlus, 
  Map as MapIcon, 
  LayoutDashboard, 
  User, 
  Settings,
  Bell,
  Search,
  AlertCircle
} from 'lucide-react';
import { cn } from './lib/utils';

// Components
import Dashboard from './components/Dashboard';
import IssuesList from './components/IssuesList';
import ReportIssue from './components/ReportIssue';

const Navbar = () => {
  const location = useLocation();
  const navItems = [
    { path: '/', label: 'Overview', icon: LayoutDashboard },
    { path: '/issues', label: 'Issues', icon: AlertCircle },
    { path: '/report', label: 'Report', icon: MessageSquarePlus },
    { path: '/map', label: 'City Map', icon: MapIcon },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 md:relative md:flex md:flex-col md:h-screen w-full md:w-64 bg-white border-t md:border-t-0 md:border-r border-slate-200 z-50">
      <div className="hidden md:flex items-center gap-3 p-8">
        <div className="w-10 h-10 bg-civic-600 rounded-xl flex items-center justify-center shadow-lg shadow-civic-600/20">
          <BarChart3 className="text-white w-6 h-6" />
        </div>
        <div>
          <h1 className="font-bold text-lg leading-tight">CivicSense</h1>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Smart Governance</p>
        </div>
      </div>

      <div className="flex md:flex-col justify-around md:justify-start items-center md:items-stretch px-2 md:px-4 py-3 md:py-0 md:flex-1 gap-1">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "relative flex flex-col md:flex-row items-center gap-1 md:gap-3 px-3 md:px-4 py-2 md:py-3 rounded-xl transition-all",
                isActive 
                  ? "bg-civic-50 text-civic-700 md:shadow-sm" 
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
              )}
            >
              <item.icon className={cn("w-6 h-6 md:w-5 md:h-5", isActive ? "text-civic-600" : "text-slate-400")} />
              <span className="text-[10px] md:text-sm font-semibold">{item.label}</span>
              {isActive && (
                <motion.div
                  layoutId="activeNav"
                  className="hidden md:block absolute right-0 w-1 h-6 bg-civic-600 rounded-l-full"
                />
              )}
            </Link>
          );
        })}
      </div>

      <div className="hidden md:block p-6 mt-auto">
        <div className="p-4 rounded-xl bg-slate-50 flex items-center gap-3 border border-slate-100">
          <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden">
            <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100" alt="Avatar" className="w-full h-full object-cover" />
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-bold truncate">John Citizen</p>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">Verified Resident</p>
          </div>
          <Settings className="w-4 h-4 text-slate-400 cursor-pointer hover:text-slate-600 transition-colors" />
        </div>
      </div>
    </nav>
  );
}

const TopHeader = () => (
  <header className="sticky top-0 z-40 w-full h-16 md:h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 flex items-center justify-between px-4 md:px-8">
    <div className="md:hidden flex items-center gap-2">
      <div className="w-8 h-8 bg-civic-600 rounded-lg flex items-center justify-center">
        <BarChart3 className="text-white w-5 h-5" />
      </div>
      <span className="font-bold">CivicSense</span>
    </div>

    <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
      <div className="relative w-full">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input 
          type="text" 
          placeholder="Search issues, services, or locations..." 
          className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-100 border-none focus:ring-2 focus:ring-civic-500 transition-all text-sm outline-none"
        />
      </div>
    </div>

    <div className="flex items-center gap-2 md:gap-4">
      <button className="relative p-2 rounded-xl hover:bg-slate-100 transition-colors text-slate-600">
        <Bell className="w-5 h-5" />
        <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white" />
      </button>
      <button className="p-2 rounded-xl hover:bg-slate-100 transition-colors text-slate-600">
        <User className="w-5 h-5" />
      </button>
    </div>
  </header>
);

export default function App() {
  return (
    <Router>
      <div className="flex flex-col md:flex-row min-h-screen bg-slate-50 text-slate-900 selection:bg-civic-100 selection:text-civic-900">
        <Navbar />
        <div className="flex-1 flex flex-col min-w-0 pb-16 md:pb-0">
          <TopHeader />
          <main className="flex-1 p-4 md:p-8 overflow-y-auto">
            <AnimatePresence mode="wait">
              <Routes location={location}>
                <Route path="/" element={<Dashboard />} />
                <Route path="/issues" element={<IssuesList />} />
                <Route path="/report" element={<ReportIssue />} />
                <Route path="/map" element={<div className="p-8 text-center text-slate-500">City map coming soon...</div>} />
              </Routes>
            </AnimatePresence>
          </main>
        </div>
      </div>
    </Router>
  );
}
