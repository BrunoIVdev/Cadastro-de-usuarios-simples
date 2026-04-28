export interface User {
  id: string;
  name: string;
  email: string;
  course: string;
  createdAt: string;
}

export type UserInput = Omit<User, 'id' | 'createdAt'>;
