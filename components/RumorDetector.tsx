
import React, { useState } from 'react';
import type { RumorAnalysis } from '../types';
import { Loader } from './Loader';
import { CheckCircleIcon, DangerIcon } from './icons';

interface RumorDetectorProps {
  onAnalyze: (text: string) => void;
  loading: boolean;
  result: RumorAnalysis | null;
}

const exampleText = "দ্রুত শেয়ার করুন! আদা এবং লেবু দিয়ে গরম পানি খেলে নাকি করোনা ভাইরাস আর আক্রমণ করতে পারে না। আমার এক আত্মীয় এটা করে ভালো হয়ে গেছে।";

export const RumorDetector: React.FC<RumorDetectorProps> = ({ onAnalyze, loading, result }) => {
  const [text, setText] = useState(exampleText);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onAnalyze(text);
    }
  };

  return (
    <div id="step1" className="bg-gray-800 rounded-xl shadow-2xl p-6 border border-gray-700">
      <div className="flex items-center mb-4">
        <div className="bg-teal-500 text-white rounded-full h-8 w-8 flex items-center justify-center font-bold text-lg">1</div>
        <h2 className="ml-4 text-2xl font-bold text-white">Detect Rumor</h2>
      </div>
      <p className="text-gray-400 mb-6">Paste text from social media or news to check for health misinformation.</p>
      
      <form onSubmit={handleSubmit}>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter text here..."
          className="w-full h-32 p-3 bg-gray-900 border border-gray-600 rounded-md focus:ring-2 focus:ring-teal-500 focus:outline-none text-gray-200 transition-colors"
          disabled={loading}
        />
        <button
          type="submit"
          disabled={loading || !text.trim()}
          className="mt-4 w-full flex justify-center items-center bg-teal-600 hover:bg-teal-700 disabled:bg-gray-600 text-white font-bold py-3 px-4 rounded-md transition-all duration-300 disabled:cursor-not-allowed"
        >
          {loading ? <Loader /> : 'Analyze Text'}
        </button>
      </form>
      
      {result && (
        <div className="mt-6 p-4 bg-gray-900/50 rounded-lg border border-gray-700">
          <h3 className="text-lg font-semibold text-white mb-3">Analysis Result</h3>
          <div className={`flex items-center p-3 rounded-md mb-4 ${result.rumor_detected ? 'bg-red-900/50 text-red-300' : 'bg-green-900/50 text-green-300'}`}>
            {result.rumor_detected ? <DangerIcon className="h-6 w-6 mr-3" /> : <CheckCircleIcon className="h-6 w-6 mr-3" />}
            <span className="font-bold">{result.rumor_detected ? 'Potential Rumor Detected' : 'No Specific Rumor Detected'}</span>
          </div>
          <div className="space-y-3 text-gray-300">
            <div>
              <p className="font-semibold text-gray-400">Summary (BN):</p>
              <p className="bg-gray-800 p-2 rounded">{result.rumor_summary_bn}</p>
            </div>
            <div>
              <p className="font-semibold text-gray-400">Keywords (BN):</p>
              <div className="flex flex-wrap gap-2 mt-1">
                {result.keywords_bn.split(',').map((keyword, index) => (
                  <span key={index} className="bg-teal-900 text-teal-200 text-xs font-medium px-2.5 py-0.5 rounded-full">{keyword.trim()}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
