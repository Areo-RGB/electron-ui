import { useState } from 'react';
import { Youtube, Key, FolderOpen, Save, CheckCircle2, ShieldAlert } from 'lucide-react';

export function Settings() {
  const [isAuth, setIsAuth] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => setIsSaving(false), 800);
  };

  return (
    <div className="max-w-4xl space-y-8 animate-in fade-in duration-500 pb-12">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-zinc-100">Settings</h1>
          <p className="text-zinc-400 mt-1">Manage authentication and local workspace preferences.</p>
        </div>
        <button
          onClick={handleSave}
          className="bg-zinc-100 hover:bg-white text-zinc-900 px-4 py-2 rounded-md font-medium text-sm transition-colors flex items-center gap-2 shadow-sm"
        >
          {isSaving ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> : <Save className="w-4 h-4" />}
          {isSaving ? 'Saved!' : 'Save Changes'}
        </button>
      </header>

      {/* YouTube Auth Card */}
      <div className="bg-zinc-800 rounded-xl border border-zinc-700/50 overflow-hidden shadow-sm">
        <div className="p-6 border-b border-zinc-700/50 bg-zinc-800/80">
          <div className="flex items-center gap-3">
             <div className="p-2 bg-red-500/10 rounded-lg">
                <Youtube className="w-6 h-6 text-red-500" />
             </div>
             <div>
                <h2 className="text-lg font-semibold text-zinc-100">YouTube Access</h2>
                <p className="text-sm text-zinc-400">Connect via OAuth to post directly to your channel.</p>
             </div>
          </div>
        </div>
        <div className="p-6">
          {!isAuth ? (
            <div className="flex flex-col items-start gap-4">
               <div className="bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 text-sm px-4 py-3 rounded-lg flex items-start gap-3 max-w-2xl">
                 <ShieldAlert className="w-5 h-5 flex-shrink-0 mt-0.5" />
                 <p>You need to authenticate via Google OAuth to upload videos directly or view remote stats. Your keys stay local and are never sent to third-party endpoints.</p>
               </div>
               <button 
                onClick={() => setIsAuth(true)}
                className="bg-[#ea4335] hover:bg-[#d33a2e] text-white px-5 py-2.5 rounded shadow-sm text-sm font-medium flex items-center gap-2 transition-colors"
               >
                 <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12.24 10.285V14.4h6.806c-.275 1.765-2.056 5.174-6.806 5.174-4.095 0-7.439-3.389-7.439-7.574s3.345-7.574 7.439-7.574c2.33 0 3.891.989 4.785 1.849l3.254-3.138C18.189 1.186 15.479 0 12.24 0c-6.635 0-12 5.365-12 12s5.365 12 12 12c6.926 0 11.52-4.869 11.52-11.726 0-.788-.085-1.39-.189-1.989H12.24z"/></svg>
                 Sign in with Google
               </button>
            </div>
          ) : (
            <div className="flex items-center justify-between bg-zinc-900 border border-zinc-700/50 p-4 rounded-lg">
               <div className="flex items-center gap-4">
                 <div className="w-10 h-10 bg-zinc-800 rounded-full flex items-center justify-center border border-zinc-700">
                    <span className="text-sm font-bold text-zinc-300">U</span>
                 </div>
                 <div>
                   <p className="text-sm font-medium text-zinc-100">Connected as Content Creator</p>
                   <p className="text-xs text-emerald-400 flex items-center gap-1 mt-0.5">
                     <CheckCircle2 className="w-3 h-3" /> OAuth token active
                   </p>
                 </div>
               </div>
               <button 
                onClick={() => setIsAuth(false)}
                className="text-sm text-zinc-400 hover:text-red-400 font-medium transition-colors px-3 py-1.5 rounded hover:bg-red-500/10"
               >
                 Revoke Access
               </button>
            </div>
          )}
        </div>
      </div>

      {/* API Key Fallback */}
      <div className="bg-zinc-800 rounded-xl border border-zinc-700/50 overflow-hidden shadow-sm">
        <div className="p-6 border-b border-zinc-700/50 bg-zinc-800/80">
           <div className="flex items-center gap-3">
             <div className="p-2 bg-indigo-500/10 rounded-lg">
                <Key className="w-6 h-6 text-indigo-400" />
             </div>
             <div>
                <h2 className="text-lg font-semibold text-zinc-100">API Key Fallback</h2>
                <p className="text-sm text-zinc-400">Alternative connection method for restricted accounts.</p>
             </div>
          </div>
        </div>
        <div className="p-6">
          <div className="max-w-xl">
             <label className="block text-sm font-medium text-zinc-300 mb-2">YouTube Data API v3 Key</label>
             <input 
               type="password" 
               defaultValue="AIzaSy...dummy_key"
               className="w-full bg-zinc-900 border border-zinc-700 rounded-md px-4 py-2.5 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500 transition-shadow font-mono text-sm"
             />
             <p className="text-xs text-zinc-500 mt-2">Required only if standard OAuth authentication fails or is disabled.</p>
          </div>
        </div>
      </div>

      {/* Local Workspace */}
      <div className="bg-zinc-800 rounded-xl border border-zinc-700/50 overflow-hidden shadow-sm">
        <div className="p-6 border-b border-zinc-700/50 bg-zinc-800/80">
          <div className="flex items-center gap-3">
             <div className="p-2 bg-emerald-500/10 rounded-lg">
                <FolderOpen className="w-6 h-6 text-emerald-500" />
             </div>
             <div>
                <h2 className="text-lg font-semibold text-zinc-100">Local Workspace</h2>
                <p className="text-sm text-zinc-400">Configure where your raw files and project drafts are stored.</p>
             </div>
          </div>
        </div>
        <div className="p-6 space-y-6">
          <div className="max-w-2xl">
             <label className="block text-sm font-medium text-zinc-300 mb-2">Default Projects Directory</label>
             <div className="flex gap-2">
               <input 
                 type="text" 
                 defaultValue="C:\Users\User\Videos\ContentStudio"
                 className="flex-1 bg-zinc-900 border border-zinc-700 rounded-md px-4 py-2.5 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-red-500/50 font-mono text-sm"
                 readOnly
               />
               <button className="bg-zinc-700 hover:bg-zinc-600 text-zinc-100 px-4 py-2 rounded-md font-medium text-sm transition-colors whitespace-nowrap">
                 Browse...
               </button>
             </div>
          </div>
          <div className="max-w-2xl">
            <label className="flex items-center gap-3 p-3 bg-zinc-900 rounded-lg border border-zinc-700/50 cursor-pointer hover:bg-zinc-800/50 transition-colors">
              <input type="checkbox" className="w-4 h-4 rounded border-zinc-600 text-red-600 focus:ring-red-600 focus:ring-offset-zinc-900 bg-zinc-800" defaultChecked />
              <span className="text-sm font-medium text-zinc-300">Auto-save drafts every 5 minutes</span>
            </label>
            <label className="flex items-center gap-3 p-3 bg-zinc-900 rounded-lg border border-zinc-700/50 cursor-pointer mt-3 hover:bg-zinc-800/50 transition-colors">
              <input type="checkbox" className="w-4 h-4 rounded border-zinc-600 text-red-600 focus:ring-red-600 focus:ring-offset-zinc-900 bg-zinc-800" />
              <span className="text-sm font-medium text-zinc-300">Proxy video playback (Improves timeline performance)</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
