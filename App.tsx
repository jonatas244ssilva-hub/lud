import React, { useState } from 'react';
import { View } from './types';
import { Chat } from './components/Chat';
import { Games } from './components/Games';
import { PhotoWall } from './components/PhotoWall';
import { Diary } from './components/Diary';
import { MediaMessages } from './components/Media';
import { 
  Home, 
  MessageCircle, 
  Gamepad2, 
  Image as ImageIcon, 
  BookHeart, 
  Music, 
  Calendar as CalendarIcon, 
  Mic 
} from 'lucide-react';
import { PLAYLISTS, INITIAL_EVENTS } from './constants';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('home');

  const renderContent = () => {
    switch (currentView) {
      case 'home':
        return <HomeView onViewChange={setCurrentView} />;
      case 'chat':
        return <Chat />;
      case 'games':
        return <Games />;
      case 'gallery':
        return <PhotoWall />;
      case 'diary':
        return <Diary />;
      case 'media':
        return <MediaMessages />;
      case 'music':
        return <MusicView />;
      case 'calendar':
        return <CalendarView />;
      default:
        return <HomeView onViewChange={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50 text-gray-800">
      {/* Decorative Blobs */}
      <div className="fixed top-0 left-0 w-64 h-64 bg-rose-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob pointer-events-none"></div>
      <div className="fixed top-0 right-0 w-64 h-64 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000 pointer-events-none"></div>
      <div className="fixed -bottom-32 left-20 w-64 h-64 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000 pointer-events-none"></div>

      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-sm border-b border-white/50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <button 
              onClick={() => setCurrentView('home')}
              className="font-bold text-xl md:text-2xl bg-gradient-to-r from-rose-500 to-purple-600 bg-clip-text text-transparent hover:opacity-80 transition-opacity"
            >
              BFF Space ✨
            </button>
            
            {/* Desktop Nav */}
            <div className="hidden md:flex space-x-1">
              <NavItem active={currentView === 'chat'} onClick={() => setCurrentView('chat')} icon={MessageCircle} label="Chat" />
              <NavItem active={currentView === 'games'} onClick={() => setCurrentView('games')} icon={Gamepad2} label="Jogos" />
              <NavItem active={currentView === 'gallery'} onClick={() => setCurrentView('gallery')} icon={ImageIcon} label="Fotos" />
              <NavItem active={currentView === 'diary'} onClick={() => setCurrentView('diary')} icon={BookHeart} label="Diário" />
            </div>

            {/* Mobile Menu Button (Simplified for this demo, usually would have a hamburger) */}
             <div className="md:hidden">
                <button 
                    onClick={() => setCurrentView(currentView === 'home' ? 'chat' : 'home')}
                    className="p-2 text-gray-600"
                >
                    {currentView === 'home' ? <MessageCircle /> : <Home />}
                </button>
             </div>
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-8 pb-24 md:pb-8 relative z-10">
        {renderContent()}
      </main>

      {/* Mobile Bottom Nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 shadow-lg z-50 px-6 py-3 flex justify-between items-center">
        <NavIcon active={currentView === 'home'} onClick={() => setCurrentView('home')} icon={Home} />
        <NavIcon active={currentView === 'chat'} onClick={() => setCurrentView('chat')} icon={MessageCircle} />
        <NavIcon active={currentView === 'games'} onClick={() => setCurrentView('games')} icon={Gamepad2} />
        <NavIcon active={currentView === 'gallery'} onClick={() => setCurrentView('gallery')} icon={ImageIcon} />
        <NavIcon active={currentView === 'diary'} onClick={() => setCurrentView('diary')} icon={BookHeart} />
      </div>
    </div>
  );
}

const NavItem = ({ active, onClick, icon: Icon, label }: any) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all
      ${active 
        ? 'bg-rose-100 text-rose-600' 
        : 'text-gray-500 hover:bg-gray-100 hover:text-gray-700'
      }`}
  >
    <Icon size={18} />
    {label}
  </button>
);

const NavIcon = ({ active, onClick, icon: Icon }: any) => (
  <button
    onClick={onClick}
    className={`p-2 rounded-xl transition-all ${active ? 'bg-rose-100 text-rose-500' : 'text-gray-400'}`}
  >
    <Icon size={24} />
  </button>
);

// Sub-views -------------------------

const HomeView = ({ onViewChange }: { onViewChange: (v: View) => void }) => (
  <div className="flex flex-col items-center text-center space-y-12 animate-fade-in pt-8">
    <div className="space-y-4">
      <h1 className="text-4xl md:text-6xl font-bold text-gray-800 tracking-tight">
        Bem-vindas ao nosso <br/>
        <span className="bg-gradient-to-r from-rose-400 to-purple-500 text-white px-4 rounded-xl shadow-lg -rotate-2 inline-block transform mt-2 pb-2">
            Mundo
        </span>
      </h1>
      <p className="text-lg text-gray-600 max-w-xl mx-auto">
        Um cantinho especial para celebrar nossa amizade, guardar memórias e nos divertirmos juntas!
      </p>
    </div>

    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-4xl px-2">
        <DashboardCard 
            title="Chat & Apoio" 
            icon={MessageCircle} 
            color="bg-rose-100 text-rose-600" 
            onClick={() => onViewChange('chat')} 
        />
        <DashboardCard 
            title="Minijogos" 
            icon={Gamepad2} 
            color="bg-purple-100 text-purple-600" 
            onClick={() => onViewChange('games')} 
        />
        <DashboardCard 
            title="Mural de Fotos" 
            icon={ImageIcon} 
            color="bg-teal-100 text-teal-600" 
            onClick={() => onViewChange('gallery')} 
        />
        <DashboardCard 
            title="Diário Secreto" 
            icon={BookHeart} 
            color="bg-yellow-100 text-yellow-600" 
            onClick={() => onViewChange('diary')} 
        />
        <DashboardCard 
            title="Músicas" 
            icon={Music} 
            color="bg-blue-100 text-blue-600" 
            onClick={() => onViewChange('music')} 
        />
        <DashboardCard 
            title="Calendário" 
            icon={CalendarIcon} 
            color="bg-green-100 text-green-600" 
            onClick={() => onViewChange('calendar')} 
        />
        <DashboardCard 
            title="Voz & Vídeo" 
            icon={Mic} 
            color="bg-orange-100 text-orange-600" 
            onClick={() => onViewChange('media')} 
        />
    </div>
  </div>
);

const DashboardCard = ({ title, icon: Icon, color, onClick }: any) => (
    <button 
        onClick={onClick}
        className="flex flex-col items-center justify-center p-6 bg-white rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 gap-3 group"
    >
        <div className={`p-4 rounded-full ${color} group-hover:scale-110 transition-transform`}>
            <Icon size={28} />
        </div>
        <span className="font-bold text-gray-700">{title}</span>
    </button>
);

const MusicView = () => (
    <div className="max-w-4xl mx-auto animate-fade-in">
        <h2 className="text-3xl font-bold text-center mb-8 flex items-center justify-center gap-3">
            <Music className="text-blue-500" /> Nossas Playlists
        </h2>
        <div className="space-y-6">
            {PLAYLISTS.map(playlist => (
                <div key={playlist.id} className="bg-white p-6 rounded-3xl shadow-md flex flex-col md:flex-row gap-6 items-center md:items-start border border-gray-100">
                    <img src={playlist.cover} alt={playlist.title} className="w-32 h-32 rounded-2xl shadow-lg object-cover" />
                    <div className="flex-1 text-center md:text-left">
                        <h3 className="text-xl font-bold text-gray-800">{playlist.title}</h3>
                        <p className="text-gray-500 mb-4">{playlist.description}</p>
                        <ul className="space-y-2">
                            {playlist.songs.map((song, i) => (
                                <li key={i} className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 p-2 rounded-lg">
                                    <span className="w-6 h-6 flex items-center justify-center bg-white rounded-full text-xs font-bold text-gray-400 shadow-sm">{i+1}</span>
                                    {song}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            ))}
        </div>
    </div>
);

const CalendarView = () => (
    <div className="max-w-3xl mx-auto animate-fade-in">
        <h2 className="text-3xl font-bold text-center mb-8 flex items-center justify-center gap-3">
            <CalendarIcon className="text-green-500" /> Próximas Aventuras
        </h2>
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
            {INITIAL_EVENTS.map((event, index) => (
                <div 
                    key={event.id} 
                    className={`p-6 flex items-center gap-4 ${index !== INITIAL_EVENTS.length - 1 ? 'border-b border-gray-100' : ''} hover:bg-gray-50 transition-colors`}
                >
                    <div className="flex flex-col items-center justify-center w-16 h-16 bg-green-50 rounded-2xl text-green-700 font-bold border border-green-100">
                        <span className="text-sm uppercase">{event.date.toLocaleString('pt-BR', { month: 'short' })}</span>
                        <span className="text-2xl">{event.date.getDate()}</span>
                    </div>
                    <div>
                        <h3 className="font-bold text-lg text-gray-800">{event.title}</h3>
                        <span className="inline-block px-3 py-1 bg-gray-100 rounded-full text-xs font-semibold text-gray-500 mt-1 uppercase">
                            {event.type}
                        </span>
                    </div>
                </div>
            ))}
             <div className="p-6 text-center border-t border-gray-100 bg-gray-50/50">
                <button className="text-rose-500 font-bold hover:underline">
                    + Adicionar Evento
                </button>
            </div>
        </div>
    </div>
);
