'use client';

import { useState } from 'react';

import Cookies from 'js-cookie';

interface LoginCredentials {
  email: string;
  password: string;
  rememberMe: boolean;
}

interface LoginResponse {
  id: number;
  role: string;
  token: string;
}

export function useAuth() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = async (credentials: LoginCredentials): Promise<LoginResponse | null> => {
    console.log('Attempting login with:', credentials);

    setLoading(true);
    setError(null);

    try {
      const response = await fetch('http://127.0.0.1:5050/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: credentials.email,
          password: credentials.password
        })
      });

      if (!response.ok) {
        const errorData = (await response.json().catch(() => ({}))) as { message?: string };
        throw new Error(errorData.message ?? 'Invalid email or password');
      }

      const responseData = (await response.json()) as {
        data?: { token?: string; role?: string; id?: number };
        message?: string;
      };

      // Ambil data dari response API
      const token = responseData.data?.token;
      const role = responseData.data?.role;
      const id = responseData.data?.id;

      if (!token || !role || !id) {
        throw new Error(responseData.message ?? 'Login failed');
      }

      // Simpan semua ke cookies
      Cookies.set('token', token, {
        expires: credentials.rememberMe ? 7 : undefined,
        secure: false, // true kalau sudah pakai HTTPS
        sameSite: 'strict'
      });
      Cookies.set('role', role, {
        expires: credentials.rememberMe ? 7 : undefined,
        secure: false,
        sameSite: 'strict'
      });
      Cookies.set('user_id', String(id), {
        expires: credentials.rememberMe ? 7 : undefined,
        secure: false,
        sameSite: 'strict'
      });

      return { id, role, token };
    } catch (error_: unknown) {
      if (error_ instanceof Error) {
        setError(error_.message ?? 'Login failed');
      } else {
        setError('An unexpected error occurred.');
      }
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { login, loading, error };
}
