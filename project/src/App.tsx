import React, { useState, useEffect } from 'react';
import { MessageCircle, TrendingUp, TrendingDown, BarChart3, AlertCircle } from 'lucide-react';
import SentimentAnalyzer from './components/SentimentAnalyzer';
import ResultsDisplay from './components/ResultsDisplay';
import SampleReviews from './components/SampleReviews';
import Analytics from './components/Analytics';
import { AnalysisResult } from './types/sentiment';

function App() {
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [analysisHistory, setAnalysisHistory] = useState<AnalysisResult[]>([]);

  const handleAnalysis = (result: AnalysisResult) => {
    setAnalysisResult(result);
    setAnalysisHistory(prev => [result, ...prev.slice(0, 9)]); // Keep last 10 results
  };

  const getSentimentIcon = () => {
    if (!analysisResult) return <MessageCircle className="h-8 w-8" />;
    
    switch (analysisResult.sentiment) {
      case 'positive':
        return <TrendingUp className="h-8 w-8 text-green-500" />;
      case 'negative':
        return <TrendingDown className="h-8 w-8 text-red-500" />;
      default:
        return <BarChart3 className="h-8 w-8 text-amber-500" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              {getSentimentIcon()}
              <div>
                <h1 className="text-3xl font-bold text-slate-900">
                  Restaurant Review Sentiment Analyzer
                </h1>
                <p className="text-slate-600 mt-1">
                  AI-powered sentiment analysis for restaurant reviews
                </p>
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-4 text-sm text-slate-500">
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                <span>Positive</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-amber-400 rounded-full"></div>
                <span>Neutral</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                <span>Negative</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Input and Analysis */}
          <div className="lg:col-span-2 space-y-6">
            <SentimentAnalyzer onAnalysis={handleAnalysis} />
            {analysisResult && <ResultsDisplay result={analysisResult} />}
            <SampleReviews onSampleSelect={handleAnalysis} />
          </div>

          {/* Right Column - Analytics */}
          <div className="lg:col-span-1">
            <Analytics 
              currentResult={analysisResult} 
              history={analysisHistory} 
            />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;