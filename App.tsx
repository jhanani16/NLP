
import React, { useState, useCallback } from 'react';
import { analyzeEmotion } from './services/gemini';
import { AnalysisResult, EmotionType } from './types';
import Header from './components/Header';
import InputForm from './components/InputForm';
import AnalysisDashboard from './components/AnalysisDashboard';
import PreprocessingSteps from './components/PreprocessingSteps';
import ProjectInfo from './components/ProjectInfo';

const App: React.FC = () => {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (inputText: string) => {
    if (!inputText.trim()) return;
    
    setLoading(true);
    setError(null);
    try {
      const analysis = await analyzeEmotion(inputText);
      setResult(analysis);
      setText(inputText);
    } catch (err) {
      console.error(err);
      setError('Failed to analyze text. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow container mx-auto px-4 py-8 space-y-12 max-w-6xl">
        <section id="analyze" className="space-y-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Textual Emotion Classifier</h2>
            <p className="text-gray-600">
              Harnessing advanced Natural Language Processing to decode the human sentiment 
              behind every sentence. Based on the Kaggle Emotions Dataset architecture.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <InputForm onAnalyze={handleAnalyze} isLoading={loading} />
              </div>
              
              {result && (
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                  <PreprocessingSteps original={text} preprocessed={result.preprocessedText} />
                </div>
              )}
            </div>

            <div className="lg:col-span-7">
              {loading ? (
                <div className="h-96 flex flex-col items-center justify-center space-y-4 bg-white rounded-2xl shadow-sm border border-gray-100">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
                  <p className="text-gray-500 font-medium animate-pulse">Running Neural Inference...</p>
                </div>
              ) : result ? (
                <AnalysisDashboard result={result} />
              ) : error ? (
                <div className="bg-red-50 text-red-700 p-8 rounded-2xl text-center border border-red-100">
                  <p className="font-semibold">{error}</p>
                </div>
              ) : (
                <div className="h-96 flex flex-col items-center justify-center space-y-4 bg-gray-50 border-2 border-dashed border-gray-200 rounded-2xl text-gray-400">
                  <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                  <p>Awaiting input to begin analysis</p>
                </div>
              )}
            </div>
          </div>
        </section>

        <section id="details">
          <ProjectInfo />
        </section>
      </main>

      <footer className="bg-white border-t border-gray-200 py-8 text-center text-gray-500 text-sm">
        <p>&copy; {new Date().getFullYear()} Sentira NLP Lab. Built for Educational Research.</p>
      </footer>
    </div>
  );
};

export default App;
