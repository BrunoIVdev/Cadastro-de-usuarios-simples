import { type User, type UserInput } from '../types/user';

const STORAGE_KEY = '@plataforma-ensino:users';

// Helper para simular delay de rede
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const getStoredUsers = (): User[] => {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
};

const saveUsers = (users: User[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
};

export const api = {
  async getUsers(): Promise<User[]> {
    await delay(500);
    return getStoredUsers();
  },

  async getUserById(id: string): Promise<User | undefined> {
    await delay(300);
    const users = getStoredUsers();
    return users.find(u => u.id === id);
  },

  async createUser(data: UserInput): Promise<User> {
    await delay(800);
    const users = getStoredUsers();
    
    const newUser: User = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    
    saveUsers([...users, newUser]);
    return newUser;
  },

  async updateUser(id: string, data: UserInput): Promise<User> {
    await delay(800);
    const users = getStoredUsers();
    const index = users.findIndex(u => u.id === id);
    
    if (index === -1) throw new Error('Usuário não encontrado');
    
    const updatedUser = { ...users[index], ...data };
    users[index] = updatedUser;
    
    saveUsers(users);
    return updatedUser;
  },

  async deleteUser(id: string): Promise<void> {
    await delay(600);
    const users = getStoredUsers();
    const filtered = users.filter(u => u.id !== id);
    saveUsers(filtered);
  }
};
