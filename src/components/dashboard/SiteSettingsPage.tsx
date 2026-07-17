import { useState } from 'react';
import { Save, RotateCcw, Mail } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

const inp = "w-full px-3 py-2.5 rounded-xl bg-navy-700/50 border border-navy-600/50 text-text-primary text-sm placeholder:text-text-muted focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all";
const lbl = "block text-xs font-medium text-text-secondary mb-1.5 uppercase tracking-wider";

export default function SiteSettingsPage({ section }: { section: 'site' | 'contact' }) {
  const { settings, updateSettings, updateStat, resetSettings, updateContact } = useStore();
  const [name, setName] = useState(settings.studioName);
  const [accent, setAccent] = useState(settings.studioNameAccent);
  const [tag, setTag] = useState(settings.studioTagline);
  const [h1, setH1] = useState(settings.heroHeadingLine1);
  const [h2, setH2] = useState(settings.heroHeadingLine2);
  const [sub, setSub] = useState(settings.heroSubtitle);
  const [saved, setSaved] = useState(false);

  const saveSite = () => {
    updateSettings({ studioName: name.trim() || 'Pixel', studioNameAccent: accent.trim() || 'Craft', studioTagline: tag, heroHeadingLine1: h1, heroHeadingLine2: h2, heroSubtitle: sub });
    setSaved(true); setTimeout(() => setSaved(false), 2000);
  };

  if (section === 'contact') {
    const c = settings.contact;
    return (
      <div className="max-w-2xl space-y-8">
        <h2 className="text-xl font-heading font-bold text-text-primary">Checkout & Contact Settings</h2>
        
        {/* Category Pricing Section */}
        <div className="space-y-4">
          <h3 className="text-sm font-heading font-bold text-primary uppercase tracking-wider">Project Pricing</h3>
          <div className="grid grid-cols-1 gap-4">
            {settings.prices.map((p) => (
              <div key={p.id} className="rounded-xl bg-navy-800 border border-navy-600/30 p-4 space-y-3">
                <p className="text-xs font-bold text-text-primary">{p.id.toUpperCase()}</p>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={lbl}>Label</label>
                    <input type="text" value={p.label} onChange={(e) => {
                      const newPrices = settings.prices.map(item => item.id === p.id ? { ...item, label: e.target.value } : item);
                      updateSettings({ prices: newPrices });
                    }} className={inp} />
                  </div>
                  <div>
                    <label className={lbl}>Price Display</label>
                    <input type="text" value={p.price} onChange={(e) => {
                      const newPrices = settings.prices.map(item => item.id === p.id ? { ...item, price: e.target.value } : item);
                      updateSettings({ prices: newPrices });
                    }} className={inp} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-navy-600/20 pt-8 space-y-4">
          <h3 className="text-sm font-heading font-bold text-primary uppercase tracking-wider">Section Text</h3>
          <div><label className={lbl}>Page Heading</label><input type="text" value={c.contactHeading} onChange={(e) => updateContact({ contactHeading: e.target.value })} className={inp} /></div>
          <div><label className={lbl}>Page Subtitle</label><textarea value={c.contactSubtitle} onChange={(e) => updateContact({ contactSubtitle: e.target.value })} rows={2} className={inp + ' resize-none'} /></div>
        </div>

        <div className="space-y-4">
          <h3 className="text-sm font-heading font-bold text-primary uppercase tracking-wider">Contact Info</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { icon: Mail, title: 'Email', vKey: 'email' as const, sKey: 'emailSubtitle' as const },
              { icon: Mail, title: 'Phone', vKey: 'phone' as const, sKey: 'phoneSubtitle' as const },
            ].map((f) => (
              <div key={f.title} className="rounded-xl bg-navy-800 border border-navy-600/30 p-4 space-y-2">
                <p className="text-sm font-semibold text-text-primary flex items-center gap-2"><f.icon className="w-4 h-4 text-primary" /> {f.title}</p>
                <input type="text" value={c[f.vKey]} onChange={(e) => updateContact({ [f.vKey]: e.target.value })} className={inp} />
                <input type="text" value={c[f.sKey]} onChange={(e) => updateContact({ [f.sKey]: e.target.value })} className={inp} placeholder="Subtitle" />
              </div>
            ))}
          </div>
        </div>
        <p className="text-[10px] text-text-muted">Changes save automatically</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-heading font-bold text-text-primary">Site Settings</h2>
        <button onClick={() => { resetSettings(); window.location.reload(); }} className="text-xs text-text-muted hover:text-red-400 flex items-center gap-1"><RotateCcw className="w-3 h-3" /> Reset</button>
      </div>
      <div>
        <label className={lbl}>Logo / Brand Name</label>
        <div className="grid grid-cols-2 gap-3">
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Pixel" className={inp} />
          <input type="text" value={accent} onChange={(e) => setAccent(e.target.value)} placeholder="Craft" className={inp} />
        </div>
        <div className="mt-2 px-4 py-2 rounded-xl bg-navy-900/50 border border-navy-600/30 inline-flex items-center gap-1">
          <span className="text-xs text-text-muted mr-2">Preview:</span>
          <span className="text-lg font-heading font-extrabold"><span className="text-text-primary">{name || 'Pixel'}</span><span className="gradient-text">{accent || 'Craft'}</span></span>
        </div>
      </div>
      <div><label className={lbl}>Tagline</label><input type="text" value={tag} onChange={(e) => setTag(e.target.value)} className={inp} /></div>
      <div className="grid grid-cols-2 gap-3">
        <div><label className={lbl}>Heading Line 1</label><input type="text" value={h1} onChange={(e) => setH1(e.target.value)} className={inp} /></div>
        <div><label className={lbl}>Heading Line 2</label><input type="text" value={h2} onChange={(e) => setH2(e.target.value)} className={inp} /></div>
      </div>
      <div><label className={lbl}>Subtitle</label><textarea value={sub} onChange={(e) => setSub(e.target.value)} rows={3} className={inp + ' resize-none'} /></div>
      <div>
        <label className={lbl}>Stats</label>
        <div className="space-y-2 mt-2">
          {settings.stats.map((s, i) => (
            <div key={i} className="flex gap-3">
              <input type="text" value={s.value} onChange={(e) => updateStat(i, { ...s, value: e.target.value })} className={inp + ' w-24 shrink-0 text-center font-bold'} />
              <input type="text" value={s.label} onChange={(e) => updateStat(i, { ...s, label: e.target.value })} className={inp} />
            </div>
          ))}
        </div>
      </div>
      <button onClick={saveSite} className="px-6 py-3 bg-gradient-to-r from-primary to-primary-dark rounded-xl text-white text-sm font-semibold flex items-center gap-2 hover:shadow-lg transition-all">
        <Save className="w-4 h-4" /> {saved ? '✓ Saved!' : 'Save Settings'}
      </button>
    </div>
  );
}
