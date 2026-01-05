import React, { useState } from 'react';
import { useStore } from '../../context/Store';
import { Settings as SettingsIcon, Upload, Save, CheckCircle } from 'lucide-react';

const Settings: React.FC = () => {
  const { siteSettings, updateSiteSettings } = useStore();
  const [logoUrl, setLogoUrl] = useState(siteSettings.logoUrl);
  const [siteName, setSiteName] = useState(siteSettings.siteName);
  const [instagramHandle, setInstagramHandle] = useState(siteSettings.instagramHandle);
  const [instagramApiUrl, setInstagramApiUrl] = useState(siteSettings.instagramApiUrl || '');
  const [saved, setSaved] = useState(false);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    updateSiteSettings({ logoUrl, siteName, instagramHandle, instagramApiUrl });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
          <SettingsIcon className="text-blue-600" /> Configurações do Site
        </h1>
        <p className="text-slate-500">Gerencie a identidade visual e informações básicas da plataforma.</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden max-w-4xl">
        <div className="p-8 space-y-8">
          {/* Logo Upload Section */}
          <section>
            <h3 className="text-lg font-bold text-slate-900 mb-4">Logo do Site</h3>
            <div className="flex flex-col md:flex-row items-start gap-8">
              <div className="w-full md:w-64 h-32 bg-slate-900 rounded-xl border border-slate-800 flex items-center justify-center p-4 relative overflow-hidden group">
                <img src={logoUrl} alt="Logo Preview" className="max-w-full max-h-full object-contain brightness-110" />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <label className="cursor-pointer bg-white/20 hover:bg-white/30 backdrop-blur-md text-white p-2 rounded-full transition-all">
                    <Upload size={20} />
                    <input type="file" className="hidden" accept="image/*" onChange={handleLogoUpload} />
                  </label>
                </div>
              </div>
              <div className="flex-1 space-y-2">
                <p className="text-sm font-medium text-slate-700">Sugestão de formato:</p>
                <ul className="text-xs text-slate-500 list-disc list-inside space-y-1">
                  <li>Formato PNG ou SVG com fundo transparente.</li>
                  <li>Recomendado cores claras para contraste com o fundo escuro do cabeçalho.</li>
                  <li>Tamanho sugerido: 98x30 pixels.</li>
                </ul>
                <div className="mt-4">
                  <label className="block text-sm font-bold text-slate-700 mb-2">Upload manual de nova logo</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleLogoUpload}
                    className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer"
                  />
                </div>
              </div>
            </div>
          </section>

          <hr className="border-slate-100" />

          {/* Basic Info Section */}
          <section>
            <h3 className="text-lg font-bold text-slate-900 mb-4">Informações Gerais</h3>
            <div className="grid grid-cols-1 gap-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Nome do Site / Marca</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  value={siteName}
                  onChange={(e) => setSiteName(e.target.value)}
                  placeholder="Automattus"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Instagram (ex: @automatushome)</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-mono"
                    value={instagramHandle}
                    onChange={(e) => setInstagramHandle(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Behold API Feed URL (Opcional)</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm"
                    value={instagramApiUrl}
                    onChange={(e) => setInstagramApiUrl(e.target.value)}
                    placeholder="https://behold.so/api/v1/..."
                  />
                </div>
              </div>
              <p className="text-[10px] text-slate-400">
                Dica: Use o serviço <a href="https://behold.so" target="_blank" rel="noopener noreferrer" className="text-blue-500 underline">Behold.so</a> (gratuito) para gerar um Feed JSON e conectar suas fotos reais ao site automaticamente.
              </p>
            </div>
          </section>

          <div className="pt-4 flex items-center gap-4">
            <button
              onClick={handleSave}
              className="flex items-center gap-2 bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 active:scale-95"
            >
              <Save size={20} /> Salvar Alterações
            </button>
            {saved && (
              <span className="text-green-600 font-bold flex items-center gap-2 animate-in fade-in slide-in-from-left-2">
                <CheckCircle size={20} /> Configurações salvas com sucesso!
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;