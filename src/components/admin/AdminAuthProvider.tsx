"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  ReactNode,
} from "react";

export interface AdminUser {
  id: number;
  email: string;
  full_name: string | null;
  role: "super_admin" | "admin" | "viewer";
  avatar_url: string | null;
}

interface AuthUser {
  id: number;
  email: string;
}

interface AuthContextType {
  user: AuthUser | null;
  adminUser: AdminUser | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error?: string }>;
  signOut: () => Promise<void>;
  refreshAdmin: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [adminUser, setAdminUser] = useState<AdminUser | null>(null);
  const [loading, setLoading] = useState(true);

  const loadSession = useCallback(async () => {
    try {
      const res = await fetch("/api/auth/me", { cache: "no-store" });
      if (!res.ok) {
        setUser(null);
        setAdminUser(null);
        return;
      }
      const data = await res.json();
      if (data?.user) {
        setUser({ id: data.user.id, email: data.user.email });
        setAdminUser(data.admin as AdminUser);
      } else {
        setUser(null);
        setAdminUser(null);
      }
    } catch {
      setUser(null);
      setAdminUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // Session is fetched once on mount; setState happens after the request resolves.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadSession();
  }, [loadSession]);

  const signIn = async (email: string, password: string) => {
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        return { error: data.error || "Login failed" };
      }
      await loadSession();
      return {};
    } catch {
      return { error: "Network error. Please try again." };
    }
  };

  const signOut = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } finally {
      setUser(null);
      setAdminUser(null);
    }
  };

  const refreshAdmin = async () => {
    await loadSession();
  };

  return (
    <AuthContext.Provider value={{ user, adminUser, loading, signIn, signOut, refreshAdmin }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AdminAuthProvider");
  return context;
}
