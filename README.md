# Restaurant Review Sentiment Analysis Tool

A sophisticated web application for analyzing sentiment in restaurant reviews using AI-powered natural language processing.

## Features

- **Real-time Sentiment Analysis**: Instant classification of restaurant reviews as positive, negative, or neutral
- **Confidence Scoring**: Detailed confidence percentages for each analysis
- **Word Analysis**: Breakdown of positive, negative, and neutral words that influenced the classification
- **Sample Reviews**: Pre-loaded examples to test the system
- **Analytics Dashboard**: Track analysis history and sentiment distribution
- **Responsive Design**: Optimized for desktop and mobile devices

## Technology Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Deployment**: Netlify

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/restaurant-sentiment-analysis.git
cd restaurant-sentiment-analysis
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Usage

1. **Enter a Review**: Type or paste a restaurant review in the text area
2. **Analyze**: Click the "Analyze Sentiment" button or use Ctrl+Enter
3. **View Results**: See the sentiment classification, confidence score, and word breakdown
4. **Try Samples**: Click on any sample review to see how the analysis works
5. **Track Analytics**: View your analysis history and sentiment distribution in the sidebar

## Sentiment Analysis Engine

The application uses a comprehensive lexicon-based approach with:

- **1000+ Restaurant-specific Terms**: Curated vocabulary for food, service, and ambiance
- **Advanced Text Processing**: Stemming, stop-word removal, and normalization
- **Confidence Calculation**: Statistical confidence based on word frequency and sentiment strength
- **Multi-category Classification**: Positive, negative, and neutral sentiment detection

## Project Structure

```
src/
├── components/          # React components
│   ├── Analytics.tsx    # Analytics dashboard
│   ├── ResultsDisplay.tsx # Analysis results
│   ├── SampleReviews.tsx  # Sample review selector
│   └── SentimentAnalyzer.tsx # Main input component
├── types/              # TypeScript type definitions
│   └── sentiment.ts    # Sentiment analysis types
├── utils/              # Utility functions
│   └── sentimentEngine.ts # Core sentiment analysis logic
├── App.tsx             # Main application component
└── main.tsx           # Application entry point
```

## Deployment

### Netlify (Recommended)

1. Build the project:
```bash
npm run build
```

2. Deploy to Netlify:
   - Connect your GitHub repository to Netlify
   - Set build command: `npm run build`
   - Set publish directory: `dist`

### Manual Deployment

1. Build the project:
```bash
npm run build
```

2. Upload the `dist` folder to your hosting provider

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -am 'Add feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Built with React and TypeScript
- Styled with Tailwind CSS
- Icons by Lucide React
- Inspired by modern sentiment analysis techniques

## Live Demo

Visit the live application: [Restaurant Sentiment Analysis Tool](https://sensational-cajeta-c80cfa.netlify.app)
