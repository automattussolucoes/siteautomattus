import React, { useState } from 'react';
import { useStore } from '../context/Store';
import { CheckCircle } from 'lucide-react';

const LeadForm: React.FC = () => {
    const { addLead } = useStore();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        interests: [] as string[],
        notes: ''
    });
    const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

    const interestOptions = [
        "Automação", "Sistemas", "IA", "Energia", "Consultoria", "Parcerias"
    ];

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('submitting');
        setTimeout(() => {
            addLead({ ...formData });
            setStatus('success');
            setFormData({ name: '', email: '', phone: '', interests: [], notes: '' });
        }, 1000);
    };

    const toggleInterest = (interest: string) => {
        setFormData(prev => ({
            ...prev,
            interests: prev.interests.includes(interest)
                ? prev.interests.filter(i => i !== interest)
                : [...prev.interests, interest]
        }));
    };

    return (
        <div className="bg-white rounded-3xl p-8 md:p-10 shadow-2xl">
            {status === 'success' ? (
                <div className="text-center py-12">
                    <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-green-100 mb-6">
                        <CheckCircle className="h-10 w-10 text-green-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900">Recebemos seu contato!</h3>
                    <p className="text-slate-500 mt-4 text-lg">Entraremos em Contato</p>
                    <button onClick={() => setStatus('idle')} className="mt-8 text-blue-600 hover:text-blue-800 font-bold">Voltar</button>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                    <h3 className="text-xl font-bold text-slate-900 mb-4">Preencha para receber contato</h3>
                    <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Nome</label>
                        <input
                            type="text"
                            required
                            className="w-full border border-slate-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                            placeholder="Seu nome"
                            value={formData.name}
                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">E-mail Corporativo</label>
                        <input
                            type="email"
                            required
                            className="w-full border border-slate-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                            placeholder="voce@empresa.com.br"
                            value={formData.email}
                            onChange={e => setFormData({ ...formData, email: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Telefone / WhatsApp</label>
                        <input
                            type="tel"
                            className="w-full border border-slate-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                            placeholder="(DDD) 99999-9999"
                            value={formData.phone}
                            onChange={e => setFormData({ ...formData, phone: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-slate-700 mb-2">Interesse Principal</label>
                        <div className="flex flex-wrap gap-2">
                            {interestOptions.map(opt => (
                                <button
                                    key={opt}
                                    type="button"
                                    onClick={() => toggleInterest(opt)}
                                    className={`px-3 py-1.5 rounded-lg text-[11px] font-bold border transition-all whitespace-nowrap ${formData.interests.includes(opt)
                                        ? 'bg-blue-600 text-white border-blue-600'
                                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-slate-300'
                                        }`}
                                >
                                    {opt}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Observações</label>
                        <textarea
                            className="w-full border border-slate-300 rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none h-16 resize-none text-xs"
                            placeholder="Conte um pouco sobre sua necessidade..."
                            value={formData.notes}
                            onChange={e => setFormData({ ...formData, notes: e.target.value })}
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={status === 'submitting'}
                        className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 transition-all shadow-lg mt-2 text-sm"
                    >
                        {status === 'submitting' ? 'Enviando...' : 'Solicitar Contato'}
                    </button>
                </form>
            )}
        </div>
    );
};

export default LeadForm;
