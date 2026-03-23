import { MMKV } from "react-native-mmkv";

import type { IUserAnalysis } from "../../features/auth/home/types/analysis";

interface ICachedAnalysis {
  data: IUserAnalysis;
  timestamp: number;
}

const storage = new MMKV({
  id: "analysis-cache",
  encryptionKey: "froide-analysis-key",
});

const ANALYSIS_KEY = "user_quiz_analysis";
const CACHE_EXPIRY_MS = 30 * 60 * 1000;

class AnalysisCacheService {
  private isExpired(timestamp: number): boolean {
    return Date.now() - timestamp > CACHE_EXPIRY_MS;
  }

  saveAnalysis(analysis: IUserAnalysis): void {
    try {
      const cached: ICachedAnalysis = {
        data: analysis,
        timestamp: Date.now(),
      };
      storage.set(ANALYSIS_KEY, JSON.stringify(cached));
    } catch (error) {}
  }

  getAnalysis(): IUserAnalysis | null {
    try {
      const cached = storage.getString(ANALYSIS_KEY);
      if (!cached) {
        return null;
      }

      const parsed: ICachedAnalysis = JSON.parse(cached);

      if (this.isExpired(parsed.timestamp)) {
        storage.delete(ANALYSIS_KEY);
        return null;
      }

      return parsed.data;
    } catch (error) {
      return null;
    }
  }

  clearAnalysis(): void {
    try {
      storage.delete(ANALYSIS_KEY);
    } catch (error) {}
  }

  hasValidAnalysis(): boolean {
    const analysis = this.getAnalysis();
    return analysis !== null;
  }
}

export const analysisCache = new AnalysisCacheService();
