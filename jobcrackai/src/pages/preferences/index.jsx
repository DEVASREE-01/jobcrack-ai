import React from 'react';
import Icon from '../../components/AppIcon';

const PreferencesPage = () => {
  const [theme, setTheme] = React.useState(() => {
    if (typeof window === 'undefined') return 'light';
    return localStorage.getItem('theme') || 'light';
  });

  React.useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') root.classList.add('dark'); else root.classList.remove('dark');
    try { localStorage.setItem('theme', theme); } catch {}
  }, [theme]);

  return (
    <div className="max-w-3xl mx-auto p-4 md:p-6">
      <div className="flex items-center gap-2 mb-4">
        <Icon name="Settings" size={20} />
        <h2 className="text-xl font-semibold">Preferences</h2>
      </div>

      <div className="border border-border rounded-lg p-4 bg-card">
        <div className="font-medium mb-2">Appearance</div>
        <div className="flex items-center gap-3">
          <button onClick={() => setTheme('light')} className={`px-3 py-2 rounded-md border ${theme==='light'?'bg-primary text-primary-foreground border-primary':'border-border hover:bg-muted'}`}>Light</button>
          <button onClick={() => setTheme('dark')} className={`px-3 py-2 rounded-md border ${theme==='dark'?'bg-primary text-primary-foreground border-primary':'border-border hover:bg-muted'}`}>Dark</button>
        </div>
        <p className="text-xs text-muted-foreground mt-2">Your preference is saved to this device.</p>
      </div>
    </div>
  );
};

export default PreferencesPage;
