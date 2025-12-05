export type View = 'home' | 'chat' | 'games' | 'gallery' | 'diary' | 'music' | 'calendar' | 'media';

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot' | 'friend';
  text: string;
  timestamp: Date;
  type?: 'text' | 'image';
}

export interface DiaryEntry {
  id: string;
  date: string;
  mood: 'happy' | 'sad' | 'excited' | 'tired' | 'calm' | 'anxious';
  content: string;
}

export interface Photo {
  id: string;
  url: string;
  caption: string;
}

export interface CalendarEvent {
  id: string;
  date: Date;
  title: string;
  type: 'hangout' | 'birthday' | 'trip' | 'other';
}

export enum GameType {
  QUIZ = 'QUIZ',
  MEMORY = 'MEMORY',
  TICTACTOE = 'TICTACTOE',
  CHECKERS = 'CHECKERS'
}
