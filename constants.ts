import { CalendarEvent, Photo } from './types';

export const PLAYLISTS = [
  {
    id: '1',
    title: 'Nossa Vibe ✨',
    description: 'Músicas para cantar no carro.',
    cover: 'https://picsum.photos/id/10/300/300',
    songs: ['As It Was - Harry Styles', 'Levitating - Dua Lipa', 'Flowers - Miley Cyrus']
  },
  {
    id: '2',
    title: 'Sad Hours 🌧️',
    description: 'Para dias de chuva e chocolate quente.',
    cover: 'https://picsum.photos/id/16/300/300',
    songs: ['drivers license - Olivia Rodrigo', 'Easy On Me - Adele', 'All Too Well - Taylor Swift']
  },
  {
    id: '3',
    title: 'Festa do Pijama 🍿',
    description: 'Pop anos 2000 que a gente ama.',
    cover: 'https://picsum.photos/id/22/300/300',
    songs: ['Toxic - Britney Spears', 'Umbrella - Rihanna', 'Hips Don\'t Lie - Shakira']
  }
];

export const INITIAL_PHOTOS: Photo[] = [
  { id: '1', url: 'https://picsum.photos/id/64/400/400', caption: 'Aquele dia na praia 🌊' },
  { id: '2', url: 'https://picsum.photos/id/129/400/400', caption: 'Piquenique no parque 🧺' },
  { id: '3', url: 'https://picsum.photos/id/338/400/400', caption: 'Nossa viagem inesquecível ✈️' },
  { id: '4', url: 'https://picsum.photos/id/435/400/400', caption: 'Café da tarde ☕' },
  { id: '5', url: 'https://picsum.photos/id/512/400/400', caption: 'Jogando conversa fora 💬' },
  { id: '6', url: 'https://picsum.photos/id/823/400/400', caption: 'Natureza e paz 🍃' },
];

export const INITIAL_EVENTS: CalendarEvent[] = [
  { id: '1', date: new Date(new Date().setDate(new Date().getDate() + 2)), title: 'Noite do Cinema 🎬', type: 'hangout' },
  { id: '2', date: new Date(new Date().setDate(new Date().getDate() + 5)), title: 'Café na Padaria Nova 🥐', type: 'hangout' },
  { id: '3', date: new Date(new Date().setDate(new Date().getDate() + 14)), title: 'Aniversário da Ana 🎂', type: 'birthday' },
];

export const QUIZ_QUESTIONS = [
  {
    question: "Qual é a minha comida favorita?",
    options: ["Pizza", "Sushi", "Hambúrguer", "Lasanha"],
    answer: "Sushi"
  },
  {
    question: "Qual é o nosso filme de conforto?",
    options: ["Meninas Malvadas", "Shrek", "Harry Potter", "Orgulho e Preconceito"],
    answer: "Shrek"
  },
  {
    question: "Onde gostaríamos de viajar juntas?",
    options: ["Paris", "Tóquio", "Nova York", "Maldivas"],
    answer: "Paris"
  }
];

export const MEMORY_CARDS = ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼'];
