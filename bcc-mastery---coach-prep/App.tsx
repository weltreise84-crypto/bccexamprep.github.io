
import React, { useState } from 'react';
import { AppTab } from './types';
import Dashboard from './components/Dashboard';
import Quiz from './components/Quiz';
import Flashcards from './components/Flashcards';
import AICoach from './components/AICoach';
import Scenarios from './components/Scenarios';
import { 
  LayoutDashboard, 
  GraduationCap, 
  BookOpenCheck, 
  Layers, 
  BotMessageSquare, 
  Bell,
  Search,
  User,
  Settings,
  LogOut,
  Stethoscope
} from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.DASHBOARD);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const renderContent = () => {
    switch (activeTab) {
      case AppTab.DASHBOARD: return <Dashboard />;
      case AppTab.SCENARIOS: return <Scenarios />;
      case AppTab.QUIZ: return <Quiz />;
      case AppTab.FLASHCARDS: return <Flashcards />;
      case AppTab.AI_COACH: return <AICoach />;
      default: return <Dashboard />;
    }
  };

  const NavItem: React.FC<{tab: AppTab, icon: React.ReactNode, label: string}> = ({tab, icon, label}) => (
    <button
      onClick={() => setActiveTab(tab)}
      className={`flex items-center gap-3 w-full p-4 rounded-xl transition-all duration-200 group ${
        activeTab === tab 
        ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' 
        : 'text-gray-500 hover:bg-gray-100 hover:text-gray-800'
      }`}
    >
      <div className={`${activeTab === tab ? 'text-white' : 'text-gray-400 group-hover:text-blue-500'}`}>
        {icon}
      </div>
      <span className="font-semibold text-sm">{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-72 bg-white border-r border-gray-200 transform transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:relative lg:translate-x-0`}>
        <div className="flex flex-col h-full p-6">
          <div className="flex items-center gap-3 mb-12 px-2">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-xl shadow-blue-200">
              <GraduationCap size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900 leading-none">BCC Mastery</h1>
              <p className="text-xs text-blue-600 font-bold tracking-widest mt-1 uppercase">Coach Prep</p>
            </div>
          </div>

          <nav className="flex-1 space-y-2">
            <NavItem tab={AppTab.DASHBOARD} icon={<LayoutDashboard size={20} />} label="Dashboard" />
            <NavItem tab={AppTab.SCENARIOS} icon={<Stethoscope size={20} />} label="Clinical Scenarios" />
            <NavItem tab={AppTab.QUIZ} icon={<BookOpenCheck size={20} />} label="Exam Simulation" />
            <NavItem tab={AppTab.FLASHCARDS} icon={<Layers size={20} />} label="Flashcards" />
            <NavItem tab={AppTab.AI_COACH} icon={<BotMessageSquare size={20} />} label="AI Study Coach" />
          </nav>

          <div className="pt-8 border-t border-gray-100">
            <div className="p-4 bg-gray-50 rounded-2xl mb-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-blue-100 border-2 border-white shadow-sm flex items-center justify-center text-blue-600 font-bold">JD</div>
                <div className="overflow-hidden">
                  <p className="text-sm font-bold text-gray-900 truncate">Jane Doe</p>
                  <p className="text-xs text-gray-500 truncate">Pro Plan Candidate</p>
                </div>
              </div>
              <div className="h-1.5 w-full bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-blue-600 w-[65%] rounded-full"></div>
              </div>
              <p className="text-[10px] text-gray-500 mt-2 font-medium">65% Readiness</p>
            </div>
            <button className="flex items-center gap-3 w-full p-3 text-gray-500 hover:text-red-500 transition-colors text-sm font-semibold group">
              <LogOut size={18} /> Sign Out
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <header className="h-20 bg-white border-b border-gray-200 px-8 flex items-center justify-between sticky top-0 z-40">
          <div className="flex items-center gap-4 flex-1">
            <div className="relative max-w-md w-full hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="text" 
                placeholder="Search topics, questions, cards..."
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-sm"
              />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2.5 bg-gray-50 text-gray-500 rounded-xl hover:bg-gray-100 transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <button className="p-2.5 bg-gray-50 text-gray-500 rounded-xl hover:bg-gray-100 transition-colors">
              <Settings size={20} />
            </button>
            <div className="h-8 w-px bg-gray-200 mx-2"></div>
            <div className="flex items-center gap-3 cursor-pointer group">
              <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 group-hover:bg-blue-100 transition-colors">
                <User size={20} />
              </div>
            </div>
          </div>
        </header>

        {/* Dynamic Content */}
        <div className="flex-1 overflow-y-auto p-8 lg:p-12">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
