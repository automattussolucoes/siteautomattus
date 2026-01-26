import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, Package, ShoppingBag, FileText, Settings, LogOut, CheckSquare, BrainCircuit, Instagram, Layout } from 'lucide-react';
import { useStore } from '../context/Store';

interface SidebarProps {
    open: boolean;
    setOpen: (open: boolean) => void;
    onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ open, setOpen, onLogout }) => {
    const { siteSettings } = useStore();
    const location = useLocation();

    const navItems = [
        { path: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { path: '/admin/solutions', label: 'Soluções', icon: Layout },
        { path: '/admin/leads', label: 'Leads', icon: Users },
        { path: '/admin/tasks', label: 'Tarefas', icon: CheckSquare },
        { path: '/admin/store', label: 'Loja', icon: ShoppingBag },
        { path: '/admin/products', label: 'Afiliados', icon: ShoppingBag },
        { path: '/admin/blog', label: 'Blog', icon: FileText },
        { path: '/admin/instagram', label: 'Instagram', icon: Instagram },
        { path: '/admin/growth', label: 'Posts', icon: BrainCircuit },
        { path: '/admin/settings', label: 'Configurações', icon: Settings },
    ];

    return (
        <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 text-white transition-transform duration-300 transform ${open ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 md:static md:inset-auto`}>
            <div className="flex items-center justify-center h-20 bg-slate-950 border-b border-slate-800 px-6">
                <Link to="/" className="flex items-center justify-center w-full">
                    <img
                        src={siteSettings.logoUrl}
                        alt="Admin Logo"
                        className="h-[20px] w-auto object-contain brightness-110"
                    />
                </Link>
            </div>
            <nav className="mt-6 px-4 space-y-2">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    const active = location.pathname === item.path;
                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`flex items-center px-4 py-3 rounded-lg transition-colors ${active ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
                            onClick={() => setOpen(false)}
                        >
                            <Icon size={20} className="mr-3" />
                            <span className="font-medium">{item.label}</span>
                        </Link>
                    );
                })}
            </nav>
            <div className="absolute bottom-0 w-full p-4 bg-slate-950">
                <button onClick={onLogout} className="flex items-center text-slate-400 hover:text-white w-full px-4 py-2">
                    <LogOut size={20} className="mr-3" />
                    Sair
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
