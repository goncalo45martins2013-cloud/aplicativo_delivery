import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  email: string;
  name: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (email: string, password: string, name: string) => Promise<boolean>;
  logout: () => void;
  resetPassword: (email: string) => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('martins_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const register = async (email: string, password: string, name: string): Promise<boolean> => {
    const users = JSON.parse(localStorage.getItem('martins_users') || '{}');

    if (users[email]) {
      return false;
    }

    users[email] = { password, name, email };
    localStorage.setItem('martins_users', JSON.stringify(users));

    const newUser = { email, name };
    setUser(newUser);
    localStorage.setItem('martins_user', JSON.stringify(newUser));

    return true;
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    const users = JSON.parse(localStorage.getItem('martins_users') || '{}');

    if (users[email] && users[email].password === password) {
      const loggedUser = { email, name: users[email].name };
      setUser(loggedUser);
      localStorage.setItem('martins_user', JSON.stringify(loggedUser));
      return true;
    }

    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('martins_user');
  };

  const resetPassword = async (email: string): Promise<boolean> => {
    const users = JSON.parse(localStorage.getItem('martins_users') || '{}');

    if (users[email]) {
      const newPassword = Math.random().toString(36).slice(-8);
      users[email].password = newPassword;
      localStorage.setItem('martins_users', JSON.stringify(users));
      alert(`Sua nova senha é: ${newPassword}\n\nGuarde em um lugar seguro!`);
      return true;
    }

    return false;
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, resetPassword }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
