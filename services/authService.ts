
import { User, UserPreferences, Message } from '../types';

const USERS_KEY = 'ako_users_db';
const SESSION_KEY = 'ako_current_session';
const HISTORY_PREFIX = 'ako_history_';

export const authService = {
  getUsers: (): User[] => JSON.parse(localStorage.getItem(USERS_KEY) || '[]'),
  
  saveUsers: (users: User[]) => localStorage.setItem(USERS_KEY, JSON.stringify(users)),

  signup: (username: string): User => {
    const users = authService.getUsers();
    if (users.find(u => u.username === username)) {
      throw new Error("Username already exists");
    }
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      username,
      preferences: {
        displayName: username,
        theme: 'sunset'
      }
    };
    authService.saveUsers([...users, newUser]);
    return newUser;
  },

  login: (username: string): User => {
    const users = authService.getUsers();
    const user = users.find(u => u.username === username);
    if (!user) throw new Error("User not found");
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    return user;
  },

  logout: () => localStorage.removeItem(SESSION_KEY),

  getCurrentUser: (): User | null => {
    const session = localStorage.getItem(SESSION_KEY);
    return session ? JSON.parse(session) : null;
  },

  updatePreferences: (userId: string, prefs: UserPreferences) => {
    const users = authService.getUsers();
    const index = users.findIndex(u => u.id === userId);
    if (index !== -1) {
      users[index].preferences = prefs;
      authService.saveUsers(users);
      localStorage.setItem(SESSION_KEY, JSON.stringify(users[index]));
    }
  },

  saveHistory: (userId: string, messages: Message[]) => {
    localStorage.setItem(`${HISTORY_PREFIX}${userId}`, JSON.stringify(messages));
  },

  getHistory: (userId: string): Message[] => {
    return JSON.parse(localStorage.getItem(`${HISTORY_PREFIX}${userId}`) || '[]');
  }
};
