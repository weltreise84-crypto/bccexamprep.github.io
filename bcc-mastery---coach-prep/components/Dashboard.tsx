
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell 
} from 'recharts';
import { BookOpen, Award, Target, BrainCircuit, CheckCircle } from 'lucide-react';

const data = [
  { name: 'Ethics', score: 85 },
  { name: 'Skills', score: 72 },
  { name: 'Research', score: 64 },
  { name: 'Screening', score: 90 },
  { name: 'Dynamics', score: 78 },
];

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Welcome Back, Coach!</h1>
        <p className="text-gray-500">Your BCC exam preparation is 65% complete.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          icon={<BookOpen className="text-blue-500" />} 
          label="Study Hours" 
          value="24.5h" 
          trend="+2.1h this week" 
        />
        <StatCard 
          icon={<Award className="text-green-500" />} 
          label="Average Score" 
          value="78%" 
          trend="+5% improvement" 
        />
        <StatCard 
          icon={<Target className="text-orange-500" />} 
          label="Practice Questions" 
          value="142" 
          trend="89% accuracy" 
        />
        <StatCard 
          icon={<CheckCircle className="text-purple-500" />} 
          label="Goal Progress" 
          value="12/20" 
          trend="Modules cleared" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <BrainCircuit className="text-blue-500" size={20} />
            Performance by Competency
          </h2>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} domain={[0, 100]} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'}}
                />
                <Bar dataKey="score" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h2 className="text-xl font-semibold mb-4">Topic Distribution</h2>
          <div className="h-64 w-full flex items-center justify-center">
             <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="score"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute flex flex-col items-center">
              <span className="text-2xl font-bold text-gray-800">65%</span>
              <span className="text-xs text-gray-500 uppercase tracking-wider">Ready</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-4">
            {data.map((item, idx) => (
              <div key={item.name} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{backgroundColor: COLORS[idx]}}></div>
                <span className="text-sm text-gray-600">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard: React.FC<{icon: React.ReactNode, label: string, value: string, trend: string}> = ({icon, label, value, trend}) => (
  <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex items-start gap-4">
    <div className="p-3 bg-gray-50 rounded-xl">
      {icon}
    </div>
    <div>
      <p className="text-sm text-gray-500 font-medium">{label}</p>
      <h3 className="text-2xl font-bold text-gray-800">{value}</h3>
      <p className="text-xs text-green-500 mt-1 font-medium">{trend}</p>
    </div>
  </div>
);

export default Dashboard;
