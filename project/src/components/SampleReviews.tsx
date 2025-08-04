import React from 'react';
import { FileText, ArrowRight } from 'lucide-react';
import { analyzeSentiment } from '../utils/sentimentEngine';
import { AnalysisResult } from '../types/sentiment';

interface Props {
  onSampleSelect: (result: AnalysisResult) => void;
}

const sampleReviews = [
  {
    text: "The food was absolutely wonderful, from preparation to presentation, very pleasing. The service was excellent and the atmosphere was cozy.",
    category: "Positive"
  },
  {
    text: "Food was pretty bad and the service was very slow. The waitress was rude and never came back to check on us.",
    category: "Negative"
  },
  {
    text: "The restaurant was okay. Food was decent, nothing special. Service was average and prices were reasonable.",
    category: "Neutral"
  },
  {
    text: "Amazing experience! The chef really knows how to cook. Every dish was perfect and the staff was incredibly friendly.",
    category: "Positive"
  },
  {
    text: "Terrible experience. The food was cold, overpriced, and the place was dirty. Would never recommend this place.",
    category: "Negative"
  },
  {
    text: "Great ambiance and excellent service! The food was fresh and delicious. Will definitely come back soon.",
    category: "Positive"
  }
];

const SampleReviews: React.FC<Props> = ({ onSampleSelect }) => {
  const handleSampleClick = (review: string) => {
    const result = analyzeSentiment(review);
    onSampleSelect(result);
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Positive': return 'text-green-600 bg-green-50';
      case 'Negative': return 'text-red-600 bg-red-50';
      default: return 'text-amber-600 bg-amber-50';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
      <div className="flex items-center space-x-2 mb-4">
        <FileText className="h-5 w-5 text-slate-600" />
        <h3 className="text-xl font-semibold text-slate-900">Sample Reviews</h3>
      </div>
      
      <p className="text-slate-600 mb-6">
        Click on any sample review below to see how our sentiment analysis works:
      </p>

      <div className="space-y-3">
        {sampleReviews.map((review, index) => (
          <div
            key={index}
            onClick={() => handleSampleClick(review.text)}
            className="group p-4 border border-slate-200 rounded-lg hover:border-blue-300 hover:shadow-md transition-all duration-200 cursor-pointer"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(review.category)}`}>
                    {review.category}
                  </span>
                </div>
                <p className="text-slate-700 text-sm leading-relaxed">
                  {review.text}
                </p>
              </div>
              <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-blue-500 transition-colors duration-200 ml-3 mt-1 flex-shrink-0" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SampleReviews;