import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { Editor } from './components/Editor';
import { Upload } from './components/Upload';
import { Download } from './components/Download';
import { Playlists } from './components/Playlists';
import { Settings } from './components/Settings';
import { Tab } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');

  return (
    <div className="flex h-screen w-full bg-zinc-800 overflow-hidden font-sans">
      {/* Sidebar Navigation */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      {/* Main Content Area */}
      <main className="flex-1 h-full overflow-y-auto w-full">
        <div className="h-full p-8">
          {activeTab === 'dashboard' && <Dashboard />}
          {activeTab === 'editor' && <Editor />}
          {activeTab === 'upload' && <Upload />}
          {activeTab === 'download' && <Download />}
          {activeTab === 'playlists' && <Playlists />}
          {activeTab === 'settings' && <Settings />}
        </div>
      </main>
    </div>
  );
}

