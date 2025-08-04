export interface AnalysisResult {
  text: string;
  sentiment: 'positive' | 'negative' | 'neutral';
  confidence: number;
  positiveWords: string[];
  negativeWords: string[];
  neutralWords: string[];
  scores: {
    positive: number;
    negative: number;
    neutral: number;
  };
  timestamp: Date;
}

export interface WordScore {
  word: string;
  score: number;
  type: 'positive' | 'negative' | 'neutral';
}