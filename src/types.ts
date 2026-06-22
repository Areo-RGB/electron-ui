export type Tab = 'dashboard' | 'editor' | 'upload' | 'download' | 'playlists' | 'settings';

export interface VideoDraft {
  id: string;
  title: string;
  duration: string;
  lastEdited: string;
  status: 'draft' | 'ready' | 'published';
}

export interface PlaylistVideo {
  id: string;
  title: string;
  duration: string;
}

export interface Playlist {
  id: string;
  title: string;
  updatedAt: string;
  videos: PlaylistVideo[];
}
