import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Mail, MapPin, Info } from 'lucide-react';
import { useStore } from '../context/Store';

const Footer: React.FC = () => {
    const { siteSettings } = useStore();

    return (
        <footer className="bg-slate-900 border-t border-slate-800 py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12">
                {/* Brand Column */}
                <div className="col-span-1">
                    <div className="flex items-center gap-2 mb-6">
                        <img
                            src={siteSettings.logoUrl}
                            alt={siteSettings.siteName}
                            className="h-[18px] w-auto object-contain brightness-110"
                        />
                    </div>
                    <p className="text-slate-400 text-sm leading-relaxed">
                        Sistemas, Automação, Energia Livre e Indicações de Produtos para contribuir com a sua empresa.
                    </p>
                </div>

                {/* Platform Column */}
                <div>
                    <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-6">Soluções</h3>
                    <ul className="space-y-3">
                        <li><Link to="/automacao" className="text-slate-400 hover:text-blue-400 text-sm transition-colors">Automação</Link></li>
                        <li><Link to="/crm-chatbot" className="text-slate-400 hover:text-blue-400 text-sm transition-colors">CRM Chatbot</Link></li>
                        <li><Link to="/pdv" className="text-slate-400 hover:text-blue-400 text-sm transition-colors">PDV</Link></li>
                        <li><Link to="/energia" className="text-slate-400 hover:text-blue-400 text-sm transition-colors">Energia Solar</Link></li>
                        <li><Link to="/indicacoes" className="text-slate-400 hover:text-blue-400 text-sm transition-colors">Indicações de Produtos</Link></li>
                        <li><Link to="/loja" className="text-slate-400 hover:text-blue-400 text-sm transition-colors">Loja Oficial</Link></li>
                    </ul>
                </div>

                {/* Contact Column */}
                <div>
                    <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-6">Contato</h3>
                    <ul className="space-y-4">
                        <li className="flex items-start gap-3">
                            <Instagram size={18} className="text-blue-500 mt-0.5" />
                            <a href={`https://instagram.com/${siteSettings.instagramHandle.replace('@', '')}`} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-blue-400 text-sm transition-colors">
                                {siteSettings.instagramHandle}
                            </a>
                        </li>
                        <li className="flex items-start gap-3">
                            <Mail size={18} className="text-blue-500 mt-0.5" />
                            <a href="mailto:contato@automattus.com.br" className="text-slate-400 hover:text-blue-400 text-sm transition-colors">
                                contato@automattus.com.br
                            </a>
                        </li>
                        <li className="flex items-start gap-3">
                            <MapPin size={18} className="text-blue-500 mt-0.5 flex-shrink-0" />
                            <span className="text-slate-400 text-sm">
                                Rua Otávio Lamartine 558<br />Petrópolis, Natal-RN
                            </span>
                        </li>
                    </ul>
                </div>

                {/* Legal Column */}
                <div>
                    <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-6">Legal</h3>
                    <ul className="space-y-3 mb-6">
                        <li><a href="#" className="text-slate-400 hover:text-blue-400 text-sm transition-colors">Política de Privacidade</a></li>
                        <li><a href="#" className="text-slate-400 hover:text-blue-400 text-sm transition-colors">Termos de Uso</a></li>
                        <li><Link to="/admin" className="text-slate-400 hover:text-blue-400 text-sm transition-colors">Painel Admin</Link></li>
                    </ul>
                    <div className="pt-4 border-t border-slate-800">
                        <p className="flex items-center gap-2 text-xs font-medium text-slate-500 uppercase tracking-widest">
                            <span className="text-slate-600"><Info size={14} /></span> CNPJ
                        </p>
                        <p className="text-slate-400 text-sm mt-1">44.489.498/0001-73</p>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-slate-800">
                <p className="text-center text-slate-500 text-xs">
                    © {new Date().getFullYear()} {siteSettings.siteName}. Todos os direitos reservados.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
