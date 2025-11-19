export enum AppMode {
  HOME = 'HOME',
  CHAT = 'CHAT',
  IMAGE = 'IMAGE',
  TTS = 'TTS'
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
  isError?: boolean;
}

export interface TTSVoice {
  name: string;
  id: string;
}

export const AVAILABLE_VOICES: TTSVoice[] = [
  { name: 'Kore', id: 'Kore' },
  { name: 'Puck', id: 'Puck' },
  { name: 'Charon', id: 'Charon' },
  { name: 'Fenrir', id: 'Fenrir' },
  { name: 'Zephyr', id: 'Zephyr' },
];