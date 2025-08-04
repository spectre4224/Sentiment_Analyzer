import React from 'react';
import { TrendingUp, TrendingDown, Minus, Clock } from 'lucide-react';
import { AnalysisResult } from '../types/sentiment';

interface Props {
  result: AnalysisResult;
}

const ResultsDisplay: React.FC<Props> = ({ result }) => {
  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return 'text-green-600 bg-green-50 border-green-200';
      case 'negative': return 'text-red-600 bg-red-50 border-red-200';
      default: return 'text-amber-600 bg-amber-50 border-amber-200';
    }
  };

  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return <TrendingUp className="h-5 w-5" />;
      case 'negative': return <TrendingDown className="h-5 w-5" />;
      default: return <Minus className="h-5 w-5" />;
    }
  };

  const formatConfidence = (confidence: number) => {
    return Math.round(confidence * 100);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-slate-900">Analysis Results</h3>
        <div className="flex items-center space-x-2 text-sm text-slate-500">
          <Clock className="h-4 w-4" />
          <span>{result.timestamp.toLocaleTimeString()}</span>
        </div>
      </div>

      {/* Main Sentiment Result */}
      <div className={`rounded-lg border-2 p-4 mb-6 ${getSentimentColor(result.sentiment)}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            {getSentimentIcon(result.sentiment)}
            <div>
              <h4 className="text-lg font-semibold capitalize">
                {result.sentiment} Sentiment
              </h4>
              <p className="text-sm opacity-75">
                Confidence: {formatConfidence(result.confidence)}%
              </p>
            </div>
          </div>
          
          <div className="text-right">
            <div className="text-2xl font-bold">
              {formatConfidence(result.confidence)}%
            </div>
          </div>
        </div>
      </div>

      {/* Confidence Bar */}
      <div className="mb-6">
        <div className="flex justify-between text-sm text-slate-600 mb-2">
          <span>Confidence Level</span>
          <span>{formatConfidence(result.confidence)}%</span>
        </div>
        <div className="w-full bg-slate-200 rounded-full h-3">
          <div 
            className={`h-3 rounded-full transition-all duration-1000 ${
              result.sentiment === 'positive' ? 'bg-green-500' :
              result.sentiment === 'negative' ? 'bg-red-500' : 'bg-amber-500'
            }`}
            style={{ width: `${result.confidence * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Score Breakdown */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="text-center p-3 bg-green-50 rounded-lg border">
          <div className="text-green-600 font-semibold text-lg">
            {Math.round(result.scores.positive * 100)}%
          </div>
          <div className="text-sm text-slate-600">Positive</div>
        </div>
        <div className="text-center p-3 bg-amber-50 rounded-lg border">
          <div className="text-amber-600 font-semibold text-lg">
            {Math.round(result.scores.neutral * 100)}%
          </div>
          <div className="text-sm text-slate-600">Neutral</div>
        </div>
        <div className="text-center p-3 bg-red-50 rounded-lg border">
          <div className="text-red-600 font-semibold text-lg">
            {Math.round(result.scores.negative * 100)}%
          </div>
          <div className="text-sm text-slate-600">Negative</div>
        </div>
      </div>

      {/* Word Analysis */}
      <div className="space-y-4">
        {result.positiveWords.length > 0 && (
          <div>
            <h5 className="font-medium text-slate-900 mb-2">Positive Words</h5>
            <div className="flex flex-wrap gap-2">
              {result.positiveWords.map((word, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium"
                >
                  {word}
                </span>
              ))}
            </div>
          </div>
        )}

        {result.negativeWords.length > 0 && (
          <div>
            <h5 className="font-medium text-slate-900 mb-2">Negative Words</h5>
            <div className="flex flex-wrap gap-2">
              {result.negativeWords.map((word, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-medium"
                >
                  {word}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResultsDisplay;