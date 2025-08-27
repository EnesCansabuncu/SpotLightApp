import * as SecureStore from 'expo-secure-store';

type TokenCache = {
  getToken: (key: string) => Promise<string | null>;
  saveToken: (key: string, token: string) => Promise<void>;
};

export const tokenCache: TokenCache = {
  async getToken(key) {
    try {
      const token = await SecureStore.getItemAsync(key);
      return token ?? null;
    } catch (_err) {
      return null;
    }
  },
  async saveToken(key, token) {
    try {
      await SecureStore.setItemAsync(key, token);
    } catch (_err) {
      // ignore
    }
  },
};


