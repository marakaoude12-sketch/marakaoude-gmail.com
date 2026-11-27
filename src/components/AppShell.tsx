import React, { useState } from 'react';
import {
  Flame,
  Music,
  Video,
  MapPin,
  Newspaper,
  Sparkles,
  Camera,
  Code2,
  Tv,
  QrCode,
  LayoutDashboard,
  Crown,
  Smartphone,
  Globe,
  Wifi,
  Battery,
  ShoppingBag,
  Zap,
  Settings,
} from 'lucide-react';
import { Header } from './Header';
import { HomeScreen } from './screens/HomeScreen';
import { MusicScreen } from './screens/MusicScreen';
import { ClipsScreen } from './screens/ClipsScreen';
import { TourScreen } from './screens/TourScreen';
import { NewsScreen } from './screens/NewsScreen';
import { GalleryScreen } from './screens/GalleryScreen';
import { MerchScreen } from './screens/MerchScreen';
import { ArtistDashboard } from './dashboard/ArtistDashboard';
import { TicketScannerModal } from './scanner/TicketScannerModal';
import { FlutterCodeModal } from './FlutterCodeModal';
import { ArchitectureFlowScreen } from './payment/ArchitectureFlowScreen';
import { TikTokFeedScreen } from './tiktok/TikTokFeedScreen';
import { AspectRatio } from '../types';

export type ActiveTab =
  | 'home'
  | 'tiktok'
  | 'music'
  | 'clips'
  | 'tour'
  | 'scanner'
  | 'dashboard'
  | 'architecture'
  | 'news'
  | 'merch'
  | 'studio'
  | 'gallery';

interface AppShellProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
  aspectRatio: AspectRatio;
  onAspectRatioChange: (ratio: AspectRatio) => void;
  activeCount: number;
  genreName?: string;
  crowdVolume: number;
  onCrowdVolumeChange: (vol: number) => void;
  soundActive: boolean;
  onToggleSound: () => void;
  children: React.ReactNode;
  onSelectTrackForVideo: (genreId: string, trackTitle: string) => void;
  onSelectClipForVideoStudio: (promptSnippet: string, genreId: string) => void;
  onSelectStadiumForVideo: (stadiumName: string) => void;
  onSelectPhotoForStudio: (dataUrl: string, name: string) => void;
  onOpenSplash?: () => void;
}

export const AppShell: React.FC<AppShellProps> = ({
  activeTab,
  onTabChange,
  aspectRatio,
  onAspectRatioChange,
  activeCount,
  genreName,
  crowdVolume,
  onCrowdVolumeChange,
  soundActive,
  onToggleSound,
  children,
  onSelectTrackForVideo,
  onSelectClipForVideoStudio,
  onSelectStadiumForVideo,
  onSelectPhotoForStudio,
  onOpenSplash,
}) => {
  const [showFlutterCode, setShowFlutterCode] = useState(false);
  const [isScannerModalOpen, setIsScannerModalOpen] = useState(false);
  const [isAndroidMode, setIsAndroidMode] = useState(false);

  const TABS = [
    { id: 'home' as ActiveTab, label: 'Accueil', icon: Flame, emoji: '🔥' },
    { id: 'tiktok' as ActiveTab, label: 'BGla Tok', icon: Sparkles, emoji: '✨' },
    { id: 'music' as ActiveTab, label: 'Musiques', icon: Music, emoji: '🎵' },
    { id: 'clips' as ActiveTab, label: 'Clips', icon: Video, emoji: '🎥' },
    { id: 'tour' as ActiveTab, label: 'Concerts & Billets', icon: MapPin, emoji: '📍' },
    { id: 'scanner' as ActiveTab, label: 'Scanner Entrée', icon: QrCode, emoji: '📷' },
    { id: 'dashboard' as ActiveTab, label: 'Dashboard Artiste', icon: LayoutDashboard, emoji: '⚙️' },
    { id: 'architecture' as ActiveTab, label: 'Flux 95/5 & API', icon: Zap, emoji: '⚡' },
    { id: 'news' as ActiveTab, label: 'Actualités', icon: Newspaper, emoji: '📰' },
    { id: 'studio' as ActiveTab, label: 'Studio Veo', icon: Sparkles, emoji: '🎬' },
    { id: 'merch' as ActiveTab, label: 'Boutique', icon: ShoppingBag, emoji: '🛍️' },
  ];

  const renderActiveScreen = () => {
    switch (activeTab) {
      case 'home':
        return (
          <div className="space-y-6">
            {/* Variation 2 Hero Banner */}
            <div className="relative bg-gradient-to-br from-[#1a1c1d] to-[#0b0d0e] border-2 border-[#d4af37] p-8 sm:p-12 rounded-[4px] overflow-hidden">
              <span className="text-[0.65rem] font-mono uppercase tracking-[0.15em] text-[#d4af37] font-bold inline-block border-b-2 border-[#d4af37] pb-0.5 mb-3">
                Plateforme Officielle
              </span>
              <h1 className="font-['Syne',sans-serif] text-4xl sm:text-6xl font-extrabold uppercase tracking-tight mb-4 leading-none text-white">
                BGla <span className="text-[#d4af37]">Mac</span>🎤
              </h1>
              <p className="max-w-xl text-xs sm:text-sm font-medium opacity-80 leading-relaxed mb-6">
                Musique, clips, actualités des artistes, concerts et billetterie en ligne (Standard, VIP, VVIP) avec vérification QR code à l’entrée.
              </p>
              <div className="flex flex-wrap gap-4">
                <button type="button" onClick={() => onTabChange('tiktok')} className="btn-gold">
                  Lancer BGla Tok Studio
                </button>
                <button type="button" onClick={() => onTabChange('tour')} className="btn-gold-outline" style={{ borderWidth: '2px', padding: '1rem 2rem' }}>
                  Billetterie Concerts
                </button>
              </div>
            </div>

            {/* Feature Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="pane-gold flex flex-col gap-3">
                <span className="label-mono">Paiement Mobile Money</span>
                <h3 className="font-['Syne',sans-serif] text-base font-bold text-white">Reversement Garanti 95% aux Artistes</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Traçabilité totale via Wave, Orange, et Moov déduit automatiquement 5% de frais plateforme.
                </p>
              </div>

              <div className="pane-gold flex flex-col gap-3 border-pink-500/50">
                <span className="label-mono text-pink-400">Nouveau Service</span>
                <h3 className="font-['Syne',sans-serif] text-base font-bold text-white">BGla Tok (Style TikTok)</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Feed vertical 9:16 avec shaders visuels : Sahel Gold, VHS 90s et Synchronisation Audio.
                </p>
              </div>
            </div>

            {/* Concerts à l'affiche */}
            <h2 className="font-['Syne',sans-serif] text-2xl uppercase tracking-tight text-white mt-8 mb-4">
              Concerts à l'affiche
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="border-t border-[rgba(242,242,242,0.1)] pt-6">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="label-mono">Oude Mill • Mali 🇲🇱</span>
                    <h3 className="font-['Syne',sans-serif] text-lg font-bold text-white mt-1">Stade du 26-Mars</h3>
                    <p className="text-xs text-zinc-400">World Tour Live Active</p>
                  </div>
                  <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full font-extrabold uppercase">
                    LIVE
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2 my-4">
                  <div className="border border-[rgba(242,242,242,0.1)] p-2 text-center rounded">
                    <span className="text-[9px] text-zinc-400 block uppercase font-mono">Standard</span>
                    <strong className="font-mono text-[#d4af37]">10k</strong>
                  </div>
                  <div className="border border-[rgba(242,242,242,0.1)] p-2 text-center rounded">
                    <span className="text-[9px] text-zinc-400 block uppercase font-mono">VIP</span>
                    <strong className="font-mono text-[#d4af37]">25k</strong>
                  </div>
                  <div className="border border-[rgba(242,242,242,0.1)] p-2 text-center rounded">
                    <span className="text-[9px] text-zinc-400 block uppercase font-mono">VVIP</span>
                    <strong className="font-mono text-[#d4af37]">50k</strong>
                  </div>
                </div>
                <button type="button" onClick={() => onTabChange('tour')} className="btn-gold w-full text-center">
                  Acheter Billets (QR Code)
                </button>
              </div>

              <div className="border-t border-[rgba(242,242,242,0.1)] pt-6">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="label-mono">Stars Night • CI 🇨🇮</span>
                    <h3 className="font-['Syne',sans-serif] text-lg font-bold text-white mt-1">Félix Houphouët</h3>
                    <p className="text-xs text-zinc-400">Choc des Étoiles</p>
                  </div>
                  <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full font-extrabold uppercase">
                    LIVE
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2 my-4">
                  <div className="border border-[rgba(242,242,242,0.1)] p-2 text-center rounded">
                    <span className="text-[9px] text-zinc-400 block uppercase font-mono">Standard</span>
                    <strong className="font-mono text-[#d4af37]">8k</strong>
                  </div>
                  <div className="border border-[rgba(242,242,242,0.1)] p-2 text-center rounded">
                    <span className="text-[9px] text-zinc-400 block uppercase font-mono">VIP</span>
                    <strong className="font-mono text-[#d4af37]">20k</strong>
                  </div>
                  <div className="border border-[rgba(242,242,242,0.1)] p-2 text-center rounded">
                    <span className="text-[9px] text-zinc-400 block uppercase font-mono">VVIP</span>
                    <strong className="font-mono text-[#d4af37]">45k</strong>
                  </div>
                </div>
                <button type="button" onClick={() => onTabChange('tour')} className="btn-gold w-full text-center">
                  Acheter Billets (QR Code)
                </button>
              </div>
            </div>

            {/* Standard Home Screen Content */}
            <HomeScreen
              onNavigateTab={onTabChange}
              onPlayTrackQuick={(genreId, trackTitle) => {
                onSelectTrackForVideo(genreId, trackTitle);
                onTabChange('music');
              }}
              onOpenScanner={() => setIsScannerModalOpen(true)}
            />
          </div>
        );
      case 'tiktok':
        return (
          <TikTokFeedScreen
            onSelectTrackForVideo={onSelectTrackForVideo}
            onNavigateTab={onTabChange}
          />
        );
      case 'music':
        return <MusicScreen onSelectTrackForVideo={onSelectTrackForVideo} />;
      case 'clips':
        return (
          <ClipsScreen
            onSelectClipForVideoStudio={onSelectClipForVideoStudio}
            onNavigateTikTok={() => onTabChange('tiktok')}
          />
        );
      case 'tour':
        return (
          <TourScreen
            onSelectStadiumForVideo={onSelectStadiumForVideo}
            onOpenScanner={() => setIsScannerModalOpen(true)}
          />
        );
      case 'scanner':
        return (
          <div className="space-y-4">
            <div className="pane-gold flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-black text-white uppercase font-['Syne',sans-serif]">
                  Vérification des Billets à l'Entrée
                </h2>
                <p className="text-xs text-zinc-400 mt-1">
                  Validez les billets Standard, VIP et VVIP avec caméra et détecteur anti-doublon en temps réel.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsScannerModalOpen(true)}
                className="btn-gold shrink-0"
              >
                Ouvrir Caméra Scanner
              </button>
            </div>
            <TourScreen
              onSelectStadiumForVideo={onSelectStadiumForVideo}
              onOpenScanner={() => setIsScannerModalOpen(true)}
            />
          </div>
        );
      case 'dashboard':
        return (
          <ArtistDashboard
            onOpenScanner={() => setIsScannerModalOpen(true)}
          />
        );
      case 'architecture':
        return <ArchitectureFlowScreen />;
      case 'news':
        return <NewsScreen />;
      case 'studio':
        return <>{children}</>;
      case 'merch':
        return <MerchScreen />;
      case 'gallery':
        return <GalleryScreen onSelectPhotoForStudio={onSelectPhotoForStudio} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0d0e] text-[#f2f2f2] flex flex-col font-['Inter',sans-serif] selection:bg-[#d4af37] selection:text-black">
      {/* Top Header */}
      <Header
        aspectRatio={aspectRatio}
        onAspectRatioChange={onAspectRatioChange}
        activeCount={activeCount}
        genreName={genreName}
        crowdVolume={crowdVolume}
        onCrowdVolumeChange={onCrowdVolumeChange}
        soundActive={soundActive}
        onToggleSound={onToggleSound}
        isAndroidMode={isAndroidMode}
        onToggleAndroidMode={() => setIsAndroidMode(!isAndroidMode)}
        onOpenScanner={() => setIsScannerModalOpen(true)}
        onOpenDashboard={() => onTabChange('dashboard')}
        onOpenArchitecture={() => onTabChange('architecture')}
        onOpenSplash={onOpenSplash}
      />

      {/* Main Grid Layout (Variation 2: Sidebar + Main + Inspector) */}
      <div className="flex-1 flex flex-col lg:flex-row min-h-0">
        {/* Left Sidebar */}
        <aside className="hidden lg:flex w-60 bg-[#0f1112] border-r border-[rgba(242,242,242,0.1)] p-8 flex-col gap-8 shrink-0 z-20 overflow-y-auto">
          <div className="flex items-center gap-3">
            <img src="/images/bgla-mac-logo.png" alt="Logo" className="w-11 h-11 rounded-lg border-[1.5px] border-[#d4af37] object-cover" />
            <div>
              <h2 className="font-['Syne',sans-serif] text-lg font-extrabold uppercase text-white">BGla Mac</h2>
              <span className="label-mono">Officiel</span>
            </div>
          </div>

          <nav className="flex flex-col gap-1">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onTabChange(tab.id)}
                  className={`flex items-center gap-3 py-2 px-3 rounded text-xs font-semibold transition-all cursor-pointer text-left ${
                    isActive
                      ? 'text-white bg-white/5 font-bold border-l-2 border-[#d4af37]'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <span className="text-base">{tab.emoji}</span>
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="mt-auto bg-[rgba(212,175,55,0.05)] p-4 border border-dashed border-[#d4af37]/40 rounded">
            <span className="label-mono">System Core</span>
            <p className="text-[11px] text-zinc-400 mt-1 leading-relaxed">
              Flutter / Android Core Active. Secure QR verification enabled.
            </p>
          </div>
        </aside>

        {/* Center Main Content */}
        <div className="flex-1 flex flex-col min-w-0">
          {isAndroidMode ? (
            /* Android Emulation Frame */
            <div className="flex-1 p-6 flex flex-col items-center justify-center">
              <div className="w-full max-w-md bg-zinc-950 rounded-[44px] border-[10px] border-zinc-800 shadow-2xl overflow-hidden flex flex-col relative">
                <div className="bg-black/95 px-6 py-2.5 flex items-center justify-between text-xs text-zinc-300 border-b border-zinc-900 shrink-0">
                  <span className="font-mono font-bold text-[11px]">12:30</span>
                  <div className="w-3 h-3 rounded-full bg-zinc-900 border border-zinc-800" />
                  <div className="flex items-center gap-1 text-[10px]">
                    <Wifi className="w-3 h-3 text-[#d4af37]" />
                    <span className="font-mono">5G</span>
                    <Battery className="w-3.5 h-3.5 text-emerald-400" />
                  </div>
                </div>
                <div className="flex-1 p-4 pb-20 overflow-y-auto max-h-[700px] bg-[#0b0d0e]">
                  {renderActiveScreen()}
                </div>
                <div className="absolute bottom-0 inset-x-0 bg-black/95 backdrop-blur border-t border-zinc-800 px-4 py-2 flex items-center justify-around">
                  {TABS.slice(0, 5).map((tab) => {
                    const isActive = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => onTabChange(tab.id)}
                        className={`flex flex-col items-center gap-0.5 p-1 rounded ${
                          isActive ? 'text-[#d4af37]' : 'text-zinc-500'
                        }`}
                      >
                        <span className="text-sm">{tab.emoji}</span>
                        <span className="text-[9px] font-bold">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
                <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-28 h-1 bg-zinc-600 rounded-full" />
              </div>
              <button
                type="button"
                onClick={() => setIsAndroidMode(false)}
                className="mt-4 text-xs text-[#d4af37] underline font-bold cursor-pointer font-mono"
              >
                Fermer l'émulateur Android
              </button>
            </div>
          ) : (
            <main className="flex-1 p-6 lg:p-8 overflow-y-auto max-w-7xl w-full mx-auto pb-24 lg:pb-8">
              {renderActiveScreen()}
            </main>
          )}
        </div>

        {/* Right Inspector Sidebar */}
        <aside className="hidden xl:flex w-[300px] bg-[#0f1112] border-l border-[rgba(242,242,242,0.1)] p-8 flex-col gap-8 shrink-0 z-20 overflow-y-auto">
          <div>
            <span className="label-mono">Artist Dashboard</span>
            <div className="pane-gold mt-3 overflow-hidden p-0">
              <div className="h-32 overflow-hidden bg-black">
                <img src="/src/assets/images/regenerated_image_1795786524875.png" alt="Oude Mill Artist" className="w-full h-full object-cover" />
              </div>
              <div className="p-4 space-y-3">
                <h4 className="font-['Syne',sans-serif] uppercase font-bold text-white">Oude Mill</h4>
                <p className="text-[11px] text-zinc-400">Ambassadeur BGla Mac</p>
                <div className="space-y-2 pt-2 border-t border-[rgba(242,242,242,0.1)] text-xs font-mono">
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Abonnement</span>
                    <strong className="text-white">10,000 F</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Revenue Split</span>
                    <strong className="text-emerald-400 font-bold">95%</strong>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onTabChange('dashboard')}
                  className="btn-gold-outline w-full text-center mt-3"
                >
                  Manage Profile
                </button>
              </div>
            </div>
          </div>

          <div>
            <span className="label-mono">Scanner Entrée</span>
            <div className="pane-gold text-center space-y-3">
              <p className="text-xs text-zinc-400">Vérification temps réel activée.</p>
              <button
                type="button"
                onClick={() => setIsScannerModalOpen(true)}
                className="btn-gold w-full text-center"
                style={{ background: '#00ff64', color: '#000' }}
              >
                Ouvrir Caméra
              </button>
            </div>
          </div>
        </aside>
      </div>

      {/* Footer */}
      <footer className="hidden lg:flex border-t border-[rgba(242,242,242,0.1)] bg-[#0b0d0e] px-8 py-3 items-center justify-between text-xs text-zinc-400 font-mono z-30 uppercase tracking-widest">
        <div>© 2026 BGLA MAC PLATFORM</div>
        <div>M-256 SYSTEM: ONLINE / SPLIT: 95/5</div>
        <div className="flex gap-6">
          <span>ARTIST CORE</span>
          <span className="text-[#d4af37]">MODE: ANDROID</span>
        </div>
      </footer>

      {/* Modals */}
      <TicketScannerModal
        isOpen={isScannerModalOpen}
        onClose={() => setIsScannerModalOpen(false)}
      />

      <FlutterCodeModal
        isOpen={showFlutterCode}
        onClose={() => setShowFlutterCode(false)}
      />
    </div>
  );
};
