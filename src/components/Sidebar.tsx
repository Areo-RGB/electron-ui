import { LayoutDashboard, Film, Settings, MonitorPlay, UploadCloud, DownloadCloud, ListVideo } from 'lucide-react';
import { Tab } from '../types';

interface SidebarProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
}

export function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'editor', label: 'Local Editor', icon: Film },
    { id: 'upload', label: 'Upload', icon: UploadCloud },
    { id: 'download', label: 'Download', icon: DownloadCloud },
    { id: 'playlists', label: 'Playlists', icon: ListVideo },
    { id: 'settings', label: 'Settings', icon: Settings },
  ] as const;

  return (
    <div className="w-64 bg-zinc-900 border-r border-zinc-800 flex flex-col h-full flex-shrink-0">
      <div className="h-16 flex items-center px-6 border-b border-zinc-800">
        <div className="flex items-center gap-3">
          <div className="bg-red-600 p-1.5 rounded flex items-center justify-center">
            <MonitorPlay className="w-5 h-5 text-white" strokeWidth={2.5} />
          </div>
          <span className="font-semibold text-zinc-100 tracking-wide text-lg">Studio</span>
        </div>
      </div>

      <nav className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as Tab)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-zinc-800 text-zinc-100 shadow-sm'
                  : 'text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-200'
              }`}
            >
              <Icon
                className={`w-5 h-5 transition-colors duration-200 ${
                  isActive ? 'text-red-500' : 'text-zinc-400 group-hover:text-zinc-300'
                }`}
              />
              {tab.label}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-zinc-800">
        <div className="px-3 py-2 text-xs font-medium text-zinc-500 uppercase tracking-widest">
          Version 1.0.0
        </div>
      </div>
    </div>
  );
}
