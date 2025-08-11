
import React, { useState, useCallback } from 'react';
import { RumorDetector } from '../components/RumorDetector';
import { FactChecker } from '../components/FactChecker';
import { NarrativeGenerator } from '../components/NarrativeGenerator';
import { detectRumor, verifyClaim, generateNarratives } from '../services/geminiService';
import type { RumorAnalysis, FactCheckResult, Narratives } from '../types';
import { AlertTriangleIcon } from '../components/icons';

type LoadingState = {
  rumor: boolean;
  factCheck: boolean;
  narrative: boolean;
};

const getErrorMessage = (e: unknown, context: string): string => {
  if (!(e instanceof Error)) {
    return `An unknown error occurred during ${context}.`;
  }

  const errorMessage = e.message.toLowerCase();

  if (errorMessage.includes('403') || errorMessage.includes('forbidden')) {
    const friendlyMessage = `API Permission Error (403 Forbidden) during ${context}. This indicates an issue with your API key or project setup.`;
    return `${friendlyMessage}\n\nPlease verify:\n1. The API key is valid and has not expired.\n2. The "Generative Language API" is enabled in your Google Cloud project.\n3. If you have API key restrictions (e.g., HTTP referrer), ensure they are configured correctly for this application's domain.`;
  }
  
  if (errorMessage.includes('api key not valid')) {
    return `Invalid API Key during ${context}. Please ensure the provided API_KEY is correct.`;
  }

  if (errorMessage.includes('api_key') && (errorMessage.includes('not set') || errorMessage.includes('not found'))) {
    return `API Key Not Found. The application could not find the API_KEY. Please ensure it is configured correctly in your environment.`;
  }

  // Generic error from the service
  return `${context} failed: ${e.message}`;
};

function AppPage() {
  const [rumorAnalysis, setRumorAnalysis] = useState<RumorAnalysis | null>(null);
  const [factCheckResult, setFactCheckResult] = useState<FactCheckResult | null>(null);
  const [narratives, setNarratives] = useState<Narratives | null>(null);
  const [loading, setLoading] = useState<LoadingState>({ rumor: false, factCheck: false, narrative: false });
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = useCallback(async (text: string) => {
    setLoading(prev => ({ ...prev, rumor: true }));
    setError(null);
    setRumorAnalysis(null);
    setFactCheckResult(null);
    setNarratives(null);
    try {
      const result = await detectRumor(text);
      setRumorAnalysis(result);
    } catch (e: unknown) {
      setError(getErrorMessage(e, 'Rumor Detection'));
    } finally {
      setLoading(prev => ({ ...prev, rumor: false }));
    }
  }, []);

  const handleVerify = useCallback(async () => {
    if (!rumorAnalysis?.rumor_summary_bn) {
      setError("Cannot verify without a rumor summary.");
      return;
    }
    setLoading(prev => ({ ...prev, factCheck: true }));
    setError(null);
    setFactCheckResult(null);
    setNarratives(null);
    try {
      const result = await verifyClaim(rumorAnalysis.rumor_summary_bn);
      setFactCheckResult(result);
    } catch (e: unknown) {
      setError(getErrorMessage(e, 'Fact-Checking'));
    } finally {
      setLoading(prev => ({ ...prev, factCheck: false }));
    }
  }, [rumorAnalysis]);

  const handleGenerate = useCallback(async () => {
    if (!rumorAnalysis?.rumor_summary_bn || !factCheckResult?.related_fact_bn) {
      setError("Cannot generate narratives without a false claim and a verified fact.");
      return;
    }
    setLoading(prev => ({ ...prev, narrative: true }));
    setError(null);
    setNarratives(null);
    try {
      const result = await generateNarratives(rumorAnalysis.rumor_summary_bn, factCheckResult.related_fact_bn);
      setNarratives(result);
    } catch (e: unknown) {
      setError(getErrorMessage(e, 'Narrative Generation'));
    } finally {
      setLoading(prev => ({ ...prev, narrative: false }));
    }
  }, [rumorAnalysis, factCheckResult]);

  return (
      <main className="container mx-auto p-4 md:p-8">
        <p className="text-center text-lg text-gray-400 max-w-3xl mx-auto mb-8">
          This tool uses a 3-step process to help public health officials in Bangladesh identify, verify, and counter health misinformation circulating online and in communities.
        </p>

        {error && (
          <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg relative mb-6 max-w-3xl mx-auto flex items-start space-x-3">
            <AlertTriangleIcon className="h-6 w-6 flex-shrink-0 mt-1" />
            <span className="font-medium whitespace-pre-wrap">{error}</span>
          </div>
        )}
        
        <div className="grid grid-cols-1 gap-8">
          <RumorDetector 
            onAnalyze={handleAnalyze} 
            loading={loading.rumor} 
            result={rumorAnalysis} 
          />

          <FactChecker 
            claim={rumorAnalysis?.rumor_summary_bn || ''}
            onVerify={handleVerify}
            loading={loading.factCheck}
            result={factCheckResult}
            disabled={!rumorAnalysis || loading.rumor}
          />

          <NarrativeGenerator 
            falseClaim={rumorAnalysis?.rumor_summary_bn || ''}
            trueFact={factCheckResult?.related_fact_bn || ''}
            onGenerate={handleGenerate}
            loading={loading.narrative}
            result={narratives}
            disabled={factCheckResult?.verification_status !== 'false' || !factCheckResult?.related_fact_bn || loading.factCheck}
          />
        </div>
      </main>
  );
}

export default AppPage;
