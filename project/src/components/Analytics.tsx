import React from 'react';
import { BarChart3, TrendingUp, Clock, Target } from 'lucide-react';
import { AnalysisResult } from '../types/sentiment';

interface Props {
  currentResult: AnalysisResult | null;
  history: AnalysisResult[];
}

const Analytics: React.FC<Props> = ({ currentResult, history }) => {
  const getAverageConfidence = () => {
    if (history.length === 0) return 0;
    const total = history.reduce((sum, result) => sum + result.confidence, 0);
    return total / history.length;
  };

  const getSentimentDistribution = () => {
    if (history.length === 0) return { positive: 0, negative: 0, neutral: 0 };
    
    const counts = history.reduce(
      (acc, result) => ({
        ...acc,
        [result.sentiment]: acc[result.sentiment] + 1
      }),
      { positive: 0, negative: 0, neutral: 0 }
    );

    const total = history.length;
    return {
      positive: (counts.positive / total) * 100,
      negative: (counts.negative / total) * 100,
      neutral: (counts.neutral / total) * 100
    };
  };

  const distribution = getSentimentDistribution();
  const avgConfidence = getAverageConfidence();

  return (
    <div className="space-y-6">
      {/* Current Analysis Card */}
      {currentResult && (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Target className="h-5 w-5 text-slate-600" />
            <h3 className="text-lg font-semibold text-slate-900">
              Current Analysis
            </h3>
          </div>
          
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-slate-600">Sentiment:</span>
              <span className={`font-semibold capitalize ${
                currentResult.sentiment === 'positive' ? 'text-green-600' :
                currentResult.sentiment === 'negative' ? 'text-red-600' : 'text-amber-600'
              }`}>
                {currentResult.sentiment}
              </span>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-slate-600">Confidence:</span>
              <span className="font-semibold text-slate-900">
                {Math.round(currentResult.confidence * 100)}%
              </span>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-slate-600">Word Count:</span>
              <span className="font-semibold text-slate-900">
                {currentResult.text.split(' ').length}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Analytics Overview */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="flex items-center space-x-2 mb-4">
          <BarChart3 className="h-5 w-5 text-slate-600" />
          <h3 className="text-lg font-semibold text-slate-900">Analytics</h3>
        </div>

        <div className="space-y-6">
          {/* Analysis Count */}
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">
              {history.length}
            </div>
            <div className="text-sm text-slate-600">Total Analyses</div>
          </div>

          {/* Average Confidence */}
          {history.length > 0 && (
            <div>
              <div className="flex justify-between text-sm text-slate-600 mb-2">
                <span>Average Confidence</span>
                <span>{Math.round(avgConfidence * 100)}%</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2">
                <div 
                  className="h-2 bg-blue-500 rounded-full transition-all duration-500"
                  style={{ width: `${avgConfidence * 100}%` }}
                ></div>
              </div>
            </div>
          )}

          {/* Sentiment Distribution */}
          {history.length > 0 && (
            <div>
              <h4 className="font-medium text-slate-900 mb-3">
                Sentiment Distribution
              </h4>
              
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-green-600">Positive</span>
                    <span className="text-slate-600">
                      {Math.round(distribution.positive)}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div 
                      className="h-2 bg-green-500 rounded-full transition-all duration-500"
                      style={{ width: `${distribution.positive}%` }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-amber-600">Neutral</span>
                    <span className="text-slate-600">
                      {Math.round(distribution.neutral)}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div 
                      className="h-2 bg-amber-500 rounded-full transition-all duration-500"
                      style={{ width: `${distribution.neutral}%` }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-red-600">Negative</span>
                    <span className="text-slate-600">
                      {Math.round(distribution.negative)}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div 
                      className="h-2 bg-red-500 rounded-full transition-all duration-500"
                      style={{ width: `${distribution.negative}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Recent Analysis History */}
      {history.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Clock className="h-5 w-5 text-slate-600" />
            <h3 className="text-lg font-semibold text-slate-900">
              Recent Analyses
            </h3>
          </div>

          <div className="space-y-3 max-h-64 overflow-y-auto">
            {history.slice(0, 5).map((result, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 bg-slate-50 rounded-lg"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-slate-700 truncate">
                    {result.text}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    {result.timestamp.toLocaleTimeString()}
                  </p>
                </div>
                <div className="ml-3 flex items-center space-x-2">
                  <span className={`w-2 h-2 rounded-full ${
                    result.sentiment === 'positive' ? 'bg-green-500' :
                    result.sentiment === 'negative' ? 'bg-red-500' : 'bg-amber-500'
                  }`}></span>
                  <span className="text-xs font-medium text-slate-600">
                    {Math.round(result.confidence * 100)}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Analytics;