
import React from 'react';
import type { FactCheckResult, VerificationStatus } from '../types';
import { Loader } from './Loader';
import { CheckCircleIcon, DangerIcon, QuestionMarkCircleIcon } from './icons';

interface FactCheckerProps {
  claim: string;
  onVerify: () => void;
  loading: boolean;
  result: FactCheckResult | null;
  disabled: boolean;
}

const StatusDisplay: React.FC<{ status: VerificationStatus }> = ({ status }) => {
  const statusConfig = {
    false: { text: 'False', icon: <DangerIcon className="h-6 w-6 mr-3" />, color: 'bg-red-900/50 text-red-300' },
    verified: { text: 'Verified', icon: <CheckCircleIcon className="h-6 w-6 mr-3" />, color: 'bg-green-900/50 text-green-300' },
    unverified: { text: 'Unverified', icon: <QuestionMarkCircleIcon className="h-6 w-6 mr-3" />, color: 'bg-yellow-900/50 text-yellow-300' },
    '': { text: '', icon: null, color: '' }
  };
  const config = statusConfig[status];
  if (!config.text) return null;
  
  return (
    <div className={`flex items-center p-3 rounded-md mb-4 ${config.color}`}>
      {config.icon}
      <span className="font-bold">{config.text}</span>
    </div>
  );
};

export const FactChecker: React.FC<FactCheckerProps> = ({ claim, onVerify, loading, result, disabled }) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (claim) {
      onVerify();
    }
  };

  return (
    <div id="step2" className={`bg-gray-800 rounded-xl shadow-2xl p-6 border border-gray-700 transition-opacity duration-500 ${disabled ? 'opacity-50' : 'opacity-100'}`}>
      <div className="flex items-center mb-4">
        <div className="bg-sky-500 text-white rounded-full h-8 w-8 flex items-center justify-center font-bold text-lg">2</div>
        <h2 className="ml-4 text-2xl font-bold text-white">Fact-Check Claim</h2>
      </div>
      <p className="text-gray-400 mb-6">Verify the detected claim against trusted sources using Google Search.</p>
      
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
            <label className="block text-sm font-medium text-gray-400 mb-2">Claim to Verify</label>
            <div className="w-full p-3 bg-gray-900 border border-gray-600 rounded-md min-h-[50px] text-gray-300">
                {claim || "Awaiting result from Step 1..."}
            </div>
        </div>

        <button
          type="submit"
          disabled={disabled || loading || !claim}
          className="mt-4 w-full flex justify-center items-center bg-sky-600 hover:bg-sky-700 disabled:bg-gray-600 text-white font-bold py-3 px-4 rounded-md transition-all duration-300 disabled:cursor-not-allowed"
        >
          {loading ? <Loader /> : 'Verify with Health Authorities & PubMed'}
        </button>
      </form>

       {result && !disabled && (
        <div className="mt-6 p-4 bg-gray-900/50 rounded-lg border border-gray-700">
          <h3 className="text-lg font-semibold text-white mb-3">Verification Result</h3>
          <StatusDisplay status={result.verification_status} />
          <div className="space-y-4 text-gray-300">
            <div>
              <p className="font-semibold text-gray-400">Verification Summary (BN):</p>
              <p className="bg-gray-800 p-2 rounded whitespace-pre-wrap">{result.verification_summary_bn}</p>
            </div>
            {result.verification_status === 'false' && result.related_fact_bn && (
              <div>
                <p className="font-semibold text-gray-400">Related Fact (BN):</p>
                <p className="bg-gray-800 p-2 rounded whitespace-pre-wrap">{result.related_fact_bn}</p>
              </div>
            )}
             {result.citations && (
              <div>
                <p className="font-semibold text-gray-400">Key Evidence / Citations:</p>
                <pre className="bg-gray-800 p-2 mt-1 rounded font-sans text-sm whitespace-pre-wrap">{result.citations}</pre>
              </div>
            )}
            {result.sources && result.sources.length > 0 && (
              <div>
                <p className="font-semibold text-gray-400 mt-4">Web Sources:</p>
                <div className="mt-2 space-y-2">
                  {result.sources.map((source, index) => (
                    <a
                      key={index}
                      href={source.uri}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block bg-gray-800 p-3 rounded-md hover:bg-gray-700/80 transition-colors"
                      aria-label={`Source: ${source.title}`}
                    >
                      <p className="text-sky-400 font-medium truncate">{source.title}</p>
                      <p className="text-xs text-gray-500 truncate mt-1">{source.uri}</p>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};