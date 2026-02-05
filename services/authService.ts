
import { User, UserRole, DoctorSpecialty } from '../types';

const STORAGE_KEY = 'nithin_user_registry';

// Initial Seed Data
const DEFAULT_ADMIN: User = {
  username: 'nithin raj',
  role: UserRole.ADMIN,
  fullName: 'Nithin Raj (Admin)',
  createdAt: new Date().toISOString()
};

export const authService = {
  getUsers: (): (User & { password?: string })[] => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) {
      const initial = [{ ...DEFAULT_ADMIN, password: '1234' }];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
      return initial;
    }
    return JSON.parse(saved);
  },

  createUser: (userData: Partial<User> & { password?: string }) => {
    const users = authService.getUsers();
    
    if (users.some(u => u.username === userData.username)) {
      throw new Error('User ID already exists in clinical database.');
    }

    const newUser: User & { password?: string } = {
      username: userData.username || '',
      role: userData.role || UserRole.PATIENT,
      fullName: userData.fullName || '',
      age: userData.age,
      phoneNumber: userData.phoneNumber,
      address: userData.address,
      aadhaarNumber: userData.aadhaarNumber,
      specialty: userData.specialty,
      password: userData.password || '1234',
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
    return newUser;
  },

  updateUser: (username: string, updates: Partial<User & { password?: string }>) => {
    const users = authService.getUsers();
    const index = users.findIndex(u => u.username === username);
    if (index === -1) throw new Error('User not found.');
    
    users[index] = { ...users[index], ...updates };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
    return users[index];
  },

  deleteUser: (username: string) => {
    const users = authService.getUsers();
    const filtered = users.filter(u => u.username !== username);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  },

  authenticate: (username: string, password: string, role: UserRole): User | null => {
    const users = authService.getUsers();
    const found = users.find(u => u.username === username && u.password === password && u.role === role);
    if (found) {
      const { password: _, ...userWithoutPassword } = found;
      return userWithoutPassword;
    }
    return null;
  }
};
