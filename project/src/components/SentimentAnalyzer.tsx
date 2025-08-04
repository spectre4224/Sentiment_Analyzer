import React, { useState, useCallback } from 'react';
import { Send, Loader2 } from 'lucide-react';
import { AnalysisResult } from '../types/sentiment';
import { analyzeSentiment } from '../utils/sentimentEngine';

interface Props {
  onAnalysis: (result: AnalysisResult) => void;
}

const SentimentAnalyzer: React.FC<Props> = ({ onAnalysis }) => {
  const [text, setText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalysis = useCallback(async () => {
    if (!text.trim()) return;

    setIsAnalyzing(true);
    
    // Simulate API delay for better UX
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const result = analyzeSentiment(text);
    onAnalysis(result);
    
    setIsAnalyzing(false);
  }, [text, onAnalysis]);

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && e.ctrlKey) {
      handleAnalysis();
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-slate-900">
          Analyze Restaurant Review
        </h2>
        <div className="text-sm text-slate-500">
          {text.length}/1000 characters
        </div>
      </div>

      <div className="space-y-4">
        <div className="relative">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Enter a restaurant review to analyze its sentiment. For example: 'The food was absolutely wonderful, from preparation to presentation, very pleasing...'"
            className="w-full h-32 p-4 border border-slate-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 placeholder-slate-400"
            maxLength={1000}
            disabled={isAnalyzing}
          />
          {text.length > 900 && (
            <div className="absolute bottom-2 right-2 text-xs text-amber-600 bg-amber-50 px-2 py-1 rounded">
              Character limit approaching
            </div>
          )}
        </div>

        <div className="flex items-center justify-between">
          <div className="text-sm text-slate-500">
            Press <kbd className="px-2 py-1 bg-slate-100 rounded text-xs">Ctrl</kbd> + 
            <kbd className="px-2 py-1 bg-slate-100 rounded text-xs ml-1">Enter</kbd> for quick analysis
          </div>
          
          <button
            onClick={handleAnalysis}
            disabled={!text.trim() || isAnalyzing}
            className="flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-sm hover:shadow-md"
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Analyzing...</span>
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                <span>Analyze Sentiment</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SentimentAnalyzer;