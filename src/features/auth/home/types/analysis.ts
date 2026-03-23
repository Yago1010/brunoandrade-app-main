export interface IAnalysisSection {
  id: string;
  title: string;
  score: number;
}

export interface IUserAnalysis {
  id: string;
  app_id: string;
  user_name: string;
  sections: IAnalysisSection[];
  analysis: string[];
  analyzed_at: string;
  created_at: string;
  updated_at: string;
}

export interface IUseAnalysisState {
  analysis: IUserAnalysis | null;
  isLoading: boolean;
  error: string | null;
}

export interface IUseAnalysis extends IUseAnalysisState {
  refreshAnalysis: () => Promise<void>;
  clearError: () => void;
}
