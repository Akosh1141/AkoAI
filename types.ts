
export type ThemeType = 'sunset' | 'midnight' | 'ocean';

export interface UserPreferences {
  displayName: string;
  theme: ThemeType;
}

export interface User {
  id: string;
  username: string;
  preferences: UserPreferences;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
  image?: string;
  timestamp: number;
}

export interface ChatState {
  messages: Message[];
  isLoading: boolean;
  error: string | null;
}
