import React, { useState } from 'react';
import { useStore } from '../../context/Store';
import { Lead, LeadStatus } from '../../types';
import { 
  Users, 
  List, 
  Layout, 
  Plus, 
  Mail, 
  Phone, 
  Calendar, 
  Trash2, 
  CheckCircle2, 
  ChevronRight,
  Search,
  X,
  UserPlus,
  ClipboardList,
  Briefcase,
  PauseCircle,
  XCircle
} from 'lucide-react';

const LeadManager: React.FC = () => {
  const { leads, addLead, updateLeadStatus, deleteLead } = useStore();
  const [view, setView] = useState<'list' | 'kanban'>('kanban');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Modal form state
  const [newLead, setNewLead] = useState({ name: '', email: '', phone: '' });

  const filteredLeads = leads.filter(l => 
    l.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    l.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddLead = (e: React.FormEvent) => {
    e.preventDefault();
    addLead(newLead);
    setNewLead({ name: '', email: '', phone: '' });
    setIsModalOpen(false);
  };

  // Novos status definidos
  const statuses: LeadStatus[] = [
    'Cliente Novo', 
    'Contato', 
    'Avaliação', 
    'Negociação', 
    'Finalizado', 
    'Travado', 
    'Perdido'
  ];

  const getStatusIcon = (status: LeadStatus) => {
    switch (status) {
      case 'Cliente Novo': return <UserPlus size={16} className="text-blue-500" />;
      case 'Contato': return <Phone size={16} className="text-indigo-500" />;
      case 'Avaliação': return <ClipboardList size={16} className="text-purple-500" />;
      case 'Negociação': return <Briefcase size={16} className="text-orange-500" />;
      case 'Finalizado': return <CheckCircle2 size={16} className="text-green-500" />;
      case 'Travado': return <PauseCircle size={16} className="text-slate-500" />;
      case 'Perdido': return <XCircle size={16} className="text-red-500" />;
      default: return <Users size={16} />;
    }
  };

  const getStatusColor = (status: LeadStatus) => {
    switch (status) {
      case 'Cliente Novo': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Contato': return 'bg-indigo-100 text-indigo-800 border-indigo-200';
      case 'Avaliação': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'Negociação': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'Finalizado': return 'bg-green-100 text-green-800 border-green-200';
      case 'Travado': return 'bg-slate-200 text-slate-800 border-slate-300';
      case 'Perdido': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-slate-100';
    }
  };

  const getHeaderColor = (status: LeadStatus) => {
      switch (status) {
        case 'Cliente Novo': return 'bg-blue-500';
        case 'Contato': return 'bg-indigo-500';
        case 'Avaliação': return 'bg-purple-500';
        case 'Negociação': return 'bg-orange-500';
        case 'Finalizado': return 'bg-green-500';
        case 'Travado': return 'bg-slate-500';
        case 'Perdido': return 'bg-red-500';
        default: return 'bg-slate-500';
      }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            <Users className="text-blue-600" /> Gestão de Leads
          </h1>
          <p className="text-slate-500">Pipeline de vendas com acompanhamento visual.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex bg-white rounded-lg p-1 border border-slate-200 shadow-sm">
            <button 
              onClick={() => setView('list')}
              className={`p-2 rounded-md transition-all ${view === 'list' ? 'bg-blue-50 text-blue-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
              title="Lista"
            >
              <List size={20} />
            </button>
            <button 
              onClick={() => setView('kanban')}
              className={`p-2 rounded-md transition-all ${view === 'kanban' ? 'bg-blue-50 text-blue-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
              title="Kanban"
            >
              <Layout size={20} />
            </button>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
          >
            <Plus size={20} /> Novo Lead
          </button>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-slate-200">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Buscar por nome ou email..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="text-sm text-slate-500 font-medium whitespace-nowrap">
          {filteredLeads.length} leads encontrados
        </div>
      </div>

      {view === 'list' ? (
        /* List View */
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Lead</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Contato</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Data</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-right text-xs font-bold text-slate-500 uppercase tracking-wider">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredLeads.map(lead => (
                <tr key={lead.id} className="hover:bg-slate-50 transition-colors group">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold mr-3 uppercase">
                        {lead.name.charAt(0)}
                      </div>
                      <div className="font-bold text-slate-900">{lead.name}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="space-y-1">
                      <div className="flex items-center text-sm text-slate-600">
                        <Mail size={14} className="mr-2 opacity-50" /> {lead.email}
                      </div>
                      <div className="flex items-center text-sm text-slate-600">
                        <Phone size={14} className="mr-2 opacity-50" /> {lead.phone || 'N/A'}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                    <div className="flex items-center">
                      <Calendar size={14} className="mr-2 opacity-50" /> {lead.date}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(lead.status)}`}>
                      {lead.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <div className="flex items-center justify-end gap-2">
                      <select 
                        value={lead.status}
                        onChange={(e) => updateLeadStatus(lead.id, e.target.value as LeadStatus)}
                        className="text-xs border border-slate-200 rounded px-2 py-1 focus:outline-none focus:ring-1 focus:ring-blue-500"
                      >
                        {statuses.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                      <button 
                        onClick={() => deleteLead(lead.id)}
                        className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded transition-all"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredLeads.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-20 text-center text-slate-400 italic">
                    Nenhum lead encontrado com os filtros atuais.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      ) : (
        /* Kanban View - Horizontal Scrolling Enabled */
        <div className="overflow-x-auto pb-4">
            <div className="flex gap-4 min-w-[1800px]">
            {statuses.map(status => (
                <div key={status} className="flex flex-col h-full min-h-[500px] w-72 flex-shrink-0">
                <div className="flex items-center justify-between mb-4 px-2">
                    <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${getHeaderColor(status)}`}></div>
                    <h3 className="font-bold text-slate-700 uppercase tracking-wider text-xs">{status}</h3>
                    <span className="bg-slate-200 text-slate-600 text-[10px] font-extrabold px-2 py-0.5 rounded-full">
                        {filteredLeads.filter(l => l.status === status).length}
                    </span>
                    </div>
                </div>
                
                <div className="flex-1 bg-slate-100/50 rounded-2xl p-3 border border-dashed border-slate-200 space-y-3">
                    {filteredLeads.filter(l => l.status === status).map(lead => (
                    <div key={lead.id} className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-all cursor-grab active:cursor-grabbing">
                        <div className="flex justify-between items-start mb-3">
                        <div className="font-bold text-slate-900 text-sm">{lead.name}</div>
                        <button onClick={() => deleteLead(lead.id)} className="text-slate-300 hover:text-red-500">
                            <X size={14} />
                        </button>
                        </div>
                        
                        <div className="space-y-2 mb-4">
                        <div className="flex items-center text-xs text-slate-500 overflow-hidden text-ellipsis">
                            <Mail size={12} className="mr-2 flex-shrink-0" /> {lead.email}
                        </div>
                        <div className="flex items-center text-xs text-slate-500">
                            <Phone size={12} className="mr-2 flex-shrink-0" /> {lead.phone || 'N/A'}
                        </div>
                        </div>

                        <div className="flex items-center justify-between pt-3 border-t border-slate-50">
                        <div className="text-[10px] text-slate-400 font-medium flex items-center">
                            <Calendar size={10} className="mr-1" /> {lead.date}
                        </div>
                        
                        <div className="flex gap-1">
                            {/* Simple Next Step logic just for UX demo */}
                             <button 
                                onClick={() => {
                                    const currIdx = statuses.indexOf(status);
                                    if(currIdx < statuses.length - 1) updateLeadStatus(lead.id, statuses[currIdx + 1]);
                                }}
                                className="p-1 bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white rounded transition-colors"
                                title="Avançar Etapa"
                                disabled={status === 'Perdido' || status === 'Finalizado'}
                            >
                                <ChevronRight size={14} />
                            </button>
                        </div>
                        </div>
                    </div>
                    ))}
                    
                    {filteredLeads.filter(l => l.status === status).length === 0 && (
                    <div className="h-20 flex flex-col items-center justify-center text-slate-300 opacity-50 border-2 border-dashed border-slate-200 rounded-xl">
                        <span className="text-[10px] font-medium">Vazio</span>
                    </div>
                    )}
                </div>
                </div>
            ))}
            </div>
        </div>
      )}

      {/* Modal Adicionar Lead */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="p-6 border-b flex justify-between items-center bg-slate-50">
              <h2 className="text-xl font-bold text-slate-900">Adicionar Novo Lead</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleAddLead} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Nome Completo</label>
                <input 
                  type="text" 
                  required
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  placeholder="Ex: João da Silva"
                  value={newLead.name}
                  onChange={e => setNewLead({...newLead, name: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">E-mail</label>
                <input 
                  type="email" 
                  required
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  placeholder="joao@exemplo.com"
                  value={newLead.email}
                  onChange={e => setNewLead({...newLead, email: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Telefone (Opcional)</label>
                <input 
                  type="tel" 
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  placeholder="(11) 99999-9999"
                  value={newLead.phone}
                  onChange={e => setNewLead({...newLead, phone: e.target.value})}
                />
              </div>
              
              <div className="pt-4 flex gap-3">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 px-4 py-3 bg-slate-100 text-slate-700 font-bold rounded-xl hover:bg-slate-200 transition-all"
                >
                  Cancelar
                </button>
                <button 
                  type="submit"
                  className="flex-1 px-4 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all"
                >
                  Salvar Lead
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default LeadManager;