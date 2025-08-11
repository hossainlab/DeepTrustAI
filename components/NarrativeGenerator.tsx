
import React, { useState } from 'react';
import type { Narratives } from '../types';
import { Loader } from './Loader';
import { CopyIcon, CheckIcon, SocialIcon, SmsIcon, AudioIcon } from './icons';

interface NarrativeGeneratorProps {
  falseClaim: string;
  trueFact: string;
  onGenerate: () => void;
  loading: boolean;
  result: Narratives | null;
  disabled: boolean;
}

const CopyButton: React.FC<{ textToCopy: string }> = ({ textToCopy }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(textToCopy).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <button onClick={handleCopy} className="p-2 rounded-md hover:bg-gray-600 transition-colors">
      {copied ? <CheckIcon className="h-5 w-5 text-green-400" /> : <CopyIcon className="h-5 w-5 text-gray-400" />}
    </button>
  );
};


export const NarrativeGenerator: React.FC<NarrativeGeneratorProps> = ({ falseClaim, trueFact, onGenerate, loading, result, disabled }) => {

  return (
    <div id="step3" className={`bg-gray-800 rounded-xl shadow-2xl p-6 border border-gray-700 transition-opacity duration-500 ${disabled ? 'opacity-50' : 'opacity-100'}`}>
      <div className="flex items-center mb-4">
        <div className="bg-fuchsia-500 text-white rounded-full h-8 w-8 flex items-center justify-center font-bold text-lg">3</div>
        <h2 className="ml-4 text-2xl font-bold text-white">Generate Counter-Narratives</h2>
      </div>
      <p className="text-gray-400 mb-6">If a claim is false, generate simple, shareable messages to counter the misinformation effectively.</p>
      
      <div className="space-y-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-400 mb-1">False Claim</label>
          <div className="w-full p-3 bg-gray-900 border border-gray-600 rounded-md min-h-[40px] text-gray-300">
            {disabled ? "Awaiting a 'false' verification in Step 2..." : falseClaim}
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-400 mb-1">Verified Fact</label>
          <div className="w-full p-3 bg-gray-900 border border-gray-600 rounded-md min-h-[40px] text-gray-300">
            {disabled ? "Awaiting a 'false' verification in Step 2..." : trueFact}
          </div>
        </div>
      </div>

      <button
        onClick={onGenerate}
        disabled={disabled || loading}
        className="w-full flex justify-center items-center bg-fuchsia-600 hover:bg-fuchsia-700 disabled:bg-gray-600 text-white font-bold py-3 px-4 rounded-md transition-all duration-300 disabled:cursor-not-allowed"
      >
        {loading ? <Loader /> : 'Generate Narratives'}
      </button>

      {result && !disabled && (
        <div className="mt-6 space-y-6">
            <h3 className="text-lg font-semibold text-white">Generated Content (BN)</h3>
            
            {/* Social Media Post */}
            <div className="bg-gray-900/50 rounded-lg border border-gray-700 overflow-hidden">
                <div className="p-4 flex justify-between items-center bg-gray-700/50">
                    <div className="flex items-center space-x-3">
                        <SocialIcon className="h-6 w-6 text-sky-400" />
                        <h4 className="font-bold text-white">Social Media Post</h4>
                    </div>
                    <CopyButton textToCopy={result.social_media_post_bn} />
                </div>
                <p className="p-4 text-gray-300 whitespace-pre-wrap">{result.social_media_post_bn}</p>
            </div>

            {/* SMS */}
            <div className="bg-gray-900/50 rounded-lg border border-gray-700 overflow-hidden">
                <div className="p-4 flex justify-between items-center bg-gray-700/50">
                    <div className="flex items-center space-x-3">
                        <SmsIcon className="h-6 w-6 text-green-400" />
                        <h4 className="font-bold text-white">SMS Message</h4>
                    </div>
                    <CopyButton textToCopy={result.sms_bn} />
                </div>
                <p className="p-4 text-gray-300 whitespace-pre-wrap">{result.sms_bn}</p>
            </div>

            {/* Audio Script */}
            <div className="bg-gray-900/50 rounded-lg border border-gray-700 overflow-hidden">
                <div className="p-4 flex justify-between items-center bg-gray-700/50">
                    <div className="flex items-center space-x-3">
                        <AudioIcon className="h-6 w-6 text-fuchsia-400" />
                        <h4 className="font-bold text-white">Community Worker Audio Script</h4>
                    </div>
                    <CopyButton textToCopy={result.audio_script_bn} />
                </div>
                <p className="p-4 text-gray-300 whitespace-pre-wrap">{result.audio_script_bn}</p>
            </div>
        </div>
      )}
    </div>
  );
};
