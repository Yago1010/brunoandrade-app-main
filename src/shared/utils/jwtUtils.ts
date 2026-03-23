interface IJWTPayload {
  userId: string;
  email: string;
  name: string;
  nickname?: string;
  birth_day?: string;
  birth_month?: string;
  birth_year?: string;
  app_id: string;
  subscription_active: boolean;
  subscription_trial: boolean;
  subscription_expires_at: string;
  exp: number;
  iat: number;
}

export const jwtUtils = {
  getUserFromToken: (token: string | null): IJWTPayload | null => {
    if (!token) return null;

    try {
      const parts = token.split(".");
      if (parts.length !== 3) return null;

      const payload = parts[1];
      const decodedPayload = atob(payload);
      const parsedPayload = JSON.parse(decodedPayload) as IJWTPayload;

      if (parsedPayload.exp * 1000 < Date.now()) {
        return null;
      }

      return parsedPayload;
    } catch (error) {
      return null;
    }
  },
};

export type { IJWTPayload };
