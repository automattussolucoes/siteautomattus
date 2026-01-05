import React from 'react';
import { useStore } from '../../context/Store';
import { Users, ShoppingBag, FileText, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const Dashboard: React.FC = () => {
  const { leads, products, posts, solutions } = useStore();

  const stats = [
    { name: 'Total de Leads', value: leads.length, icon: Users, color: 'bg-blue-500' },
    { name: 'Produtos Ativos', value: products.length, icon: ShoppingBag, color: 'bg-green-500' },
    { name: 'Posts Publicados', value: posts.length, icon: FileText, color: 'bg-purple-500' },
    { name: 'Soluções', value: solutions.length, icon: TrendingUp, color: 'bg-orange-500' },
  ];

  // Mock data for chart
  const data = [
    { name: 'Jan', leads: 4 },
    { name: 'Fev', leads: 3 },
    { name: 'Mar', leads: 2 },
    { name: 'Abr', leads: leads.length > 5 ? leads.length - 2 : 2 },
    { name: 'Mai', leads: leads.length },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-800">Visão Geral do Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.name} className="bg-white rounded-xl shadow-sm p-6 flex items-center">
              <div className={`p-3 rounded-lg ${stat.color} bg-opacity-10 mr-4`}>
                <Icon size={24} className={stat.color.replace('bg-', 'text-')} />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500">{stat.name}</p>
                <p className="text-2xl font-semibold text-slate-900">{stat.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Leads Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h3 className="text-lg font-medium text-slate-900 mb-4">Aquisição de Leads</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip />
                <Bar dataKey="leads" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Leads Table */}
        <div className="bg-white p-6 rounded-xl shadow-sm overflow-hidden">
          <h3 className="text-lg font-medium text-slate-900 mb-4">Leads Recentes</h3>
          <div className="overflow-y-auto max-h-64">
             <table className="min-w-full divide-y divide-slate-200">
                <thead>
                    <tr>
                        <th className="px-3 py-2 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Nome</th>
                        <th className="px-3 py-2 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-200">
                    {leads.slice(0, 5).map(lead => (
                        <tr key={lead.id}>
                            <td className="px-3 py-2 whitespace-nowrap text-sm text-slate-900">{lead.name}</td>
                            <td className="px-3 py-2 whitespace-nowrap">
                                <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                                    {lead.status}
                                </span>
                            </td>
                        </tr>
                    ))}
                    {leads.length === 0 && (
                        <tr><td colSpan={2} className="px-3 py-4 text-center text-sm text-slate-500">Nenhum lead ainda.</td></tr>
                    )}
                </tbody>
             </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;