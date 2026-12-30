export type TabId = 'home' | 'guides' | 'pinned';
export type GuideTier = 'Emergency' | 'Core';
export type TierFilter = 'ALL' | GuideTier;
export type SortOption = 'specialty' | 'newest' | 'alpha';
export type ViewMode = 'grid' | 'list';
export type SetupTab = 'gas' | 'edit' | 'keys';
export type ToastKind = 'ok' | 'info' | 'warn';

export interface DriveFile {
  id: string;
  title: string;
  fileSize: number;
  createdTime: string;
  modifiedTime?: string;
  folderId: string;
  folderName: string;
  viewUrl?: string;
}

export interface GuideItem extends DriveFile {
  displayTitle: string;
  specialty: string;
  tags: string[];
  aiTier?: GuideTier;
  viewUrl: string;
  previewUrl: string;
}

export type SpecialtyIconName =
  | 'heart-pulse'
  | 'brain'
  | 'wind'
  | 'droplets'
  | 'activity'
  | 'bug'
  | 'flame'
  | 'dna'
  | 'shield-alert'
  | 'flask-conical'
  | 'book-open';

export interface SpecialtyMeta {
  id: string;
  short: string;
  icon: SpecialtyIconName;
  grad: string;
  badge: string;
  dot: string;
  keywords: string[];
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  picture: string;
  provider: 'google' | 'local';
}

export interface UserPrefs {
  theme: 'light' | 'dark';
  view: ViewMode;
  sort: SortOption;
  readerDim: boolean;
}

export interface SyncConfig {
  gasUrl: string;
  googleClientId: string;
}

export interface FolderSource {
  id: string;
  name: string;
  url: string;
}

export interface ToastMessage {
  id: number;
  text: string;
  kind: ToastKind;
}
