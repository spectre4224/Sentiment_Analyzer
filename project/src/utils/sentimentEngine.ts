import { AnalysisResult } from '../types/sentiment';

// Comprehensive sentiment lexicon for restaurant reviews
const positiveWords = [
  'excellent', 'amazing', 'outstanding', 'fantastic', 'wonderful', 'great', 'good', 'delicious',
  'tasty', 'fresh', 'perfect', 'incredible', 'awesome', 'superb', 'brilliant', 'marvelous',
  'exceptional', 'spectacular', 'magnificent', 'divine', 'heavenly', 'scrumptious', 'flavorful',
  'tender', 'juicy', 'crispy', 'creamy', 'rich', 'savory', 'sweet', 'pleasant', 'enjoyable',
  'satisfying', 'impressive', 'friendly', 'attentive', 'professional', 'courteous', 'helpful',
  'quick', 'fast', 'efficient', 'clean', 'cozy', 'comfortable', 'relaxing', 'romantic',
  'charming', 'beautiful', 'elegant', 'stylish', 'modern', 'classic', 'authentic', 'traditional',
  'recommend', 'love', 'like', 'enjoy', 'appreciate', 'worth', 'value', 'reasonable', 'affordable'
];

const negativeWords = [
  'terrible', 'awful', 'horrible', 'disgusting', 'bad', 'poor', 'worst', 'disappointing',
  'bland', 'tasteless', 'dry', 'overcooked', 'undercooked', 'cold', 'lukewarm', 'stale',
  'soggy', 'greasy', 'oily', 'salty', 'bitter', 'sour', 'spoiled', 'rotten', 'nasty',
  'gross', 'yucky', 'unappetizing', 'unpalatable', 'inedible', 'rude', 'unfriendly', 'slow',
  'long wait', 'ignored', 'neglected', 'unprofessional', 'dirty', 'messy', 'cramped',
  'noisy', 'loud', 'uncomfortable', 'unpleasant', 'overpriced', 'expensive', 'waste',
  'avoid', 'never again', 'regret', 'hate', 'dislike', 'refuse', 'complain', 'problem'
];

const neutralWords = [
  'okay', 'average', 'decent', 'fine', 'normal', 'standard', 'typical', 'regular',
  'common', 'ordinary', 'medium', 'moderate', 'acceptable', 'adequate', 'sufficient',
  'reasonable', 'fair', 'so-so', 'alright', 'nothing special'
];

// Stopwords to filter out
const stopWords = new Set([
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'by', 'for', 'from', 'has', 'he',
  'in', 'is', 'it', 'its', 'of', 'on', 'that', 'the', 'to', 'was', 'will', 'with',
  'i', 'we', 'you', 'they', 'this', 'these', 'those', 'there', 'their', 'them'
]);

function preprocessText(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-zA-Z\s]/g, ' ')
    .split(/\s+/)
    .filter(word => word.length > 2 && !stopWords.has(word));
}

function categorizeWords(words: string[]) {
  const positive: string[] = [];
  const negative: string[] = [];
  const neutral: string[] = [];

  words.forEach(word => {
    if (positiveWords.includes(word)) {
      positive.push(word);
    } else if (negativeWords.includes(word)) {
      negative.push(word);
    } else if (neutralWords.includes(word)) {
      neutral.push(word);
    }
  });

  return { positive, negative, neutral };
}

function calculateSentimentScores(positive: string[], negative: string[], neutral: string[], totalWords: number) {
  const positiveScore = positive.length / totalWords;
  const negativeScore = negative.length / totalWords;
  const neutralScore = neutral.length / totalWords;
  
  // Normalize scores
  const total = positiveScore + negativeScore + neutralScore;
  
  if (total === 0) {
    return { positive: 0.33, negative: 0.33, neutral: 0.34 };
  }
  
  return {
    positive: positiveScore / total,
    negative: negativeScore / total,
    neutral: neutralScore / total
  };
}

function determineSentiment(scores: { positive: number; negative: number; neutral: number }) {
  const { positive, negative, neutral } = scores;
  
  // If the difference is too small, it's neutral
  if (Math.abs(positive - negative) < 0.1 && neutral > 0.3) {
    return 'neutral';
  }
  
  if (positive > negative && positive > neutral) {
    return 'positive';
  } else if (negative > positive && negative > neutral) {
    return 'negative';
  } else {
    return 'neutral';
  }
}

function calculateConfidence(scores: { positive: number; negative: number; neutral: number }) {
  const { positive, negative, neutral } = scores;
  const maxScore = Math.max(positive, negative, neutral);
  const secondMaxScore = [positive, negative, neutral].sort((a, b) => b - a)[1];
  
  // Confidence is based on the difference between the highest and second-highest scores
  const confidence = Math.min(0.95, Math.max(0.5, maxScore - secondMaxScore + 0.5));
  return confidence;
}

export function analyzeSentiment(text: string): AnalysisResult {
  const words = preprocessText(text);
  const categorizedWords = categorizeWords(words);
  const scores = calculateSentimentScores(
    categorizedWords.positive,
    categorizedWords.negative,
    categorizedWords.neutral,
    words.length
  );
  
  const sentiment = determineSentiment(scores) as 'positive' | 'negative' | 'neutral';
  const confidence = calculateConfidence(scores);

  return {
    text,
    sentiment,
    confidence,
    positiveWords: [...new Set(categorizedWords.positive)], // Remove duplicates
    negativeWords: [...new Set(categorizedWords.negative)],
    neutralWords: [...new Set(categorizedWords.neutral)],
    scores,
    timestamp: new Date()
  };
}