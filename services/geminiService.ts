import { GoogleGenAI, Type } from "@google/genai";
import type { RumorAnalysis, FactCheckResult, Narratives, VerificationStatus } from '../types';

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

const getGeminiClient = () => {
  if (!API_KEY) {
    throw new Error("VITE_GEMINI_API_KEY environment variable not set. Please set it in your Netlify environment variables or .env file.");
  }
  return new GoogleGenAI({ apiKey: API_KEY });
};

const parseJsonResponse = <T,>(text: string): T => {
  try {
    // The response is sometimes wrapped in markdown JSON block
    const cleanText = text.replace(/^```json\n?/, '').replace(/\n?```$/, '');
    return JSON.parse(cleanText);
  } catch (e) {
    console.error("Failed to parse JSON response:", text);
    throw new Error("Invalid JSON response from API.");
  }
};

export const detectRumor = async (text: string): Promise<RumorAnalysis> => {
  try {
    if (!text.trim()) {
      throw new Error("Input text cannot be empty");
    }

    const ai = getGeminiClient();
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Analyze the following text from Bangladesh. Identify if it contains a specific health claim and assess if it is likely a rumor.
      Text: "${text}"`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            rumor_detected: { type: Type.BOOLEAN, description: "True if a health rumor is detected, otherwise false." },
            rumor_summary_bn: { type: Type.STRING, description: "A concise summary of the claim in Bengali." },
            keywords_bn: { type: Type.STRING, description: "Comma-separated keywords from the rumor in Bengali." }
          },
          required: ["rumor_detected", "rumor_summary_bn", "keywords_bn"]
        }
      }
    });
    
    if (!response.text) {
      throw new Error("Empty response from Gemini API");
    }
    
    return parseJsonResponse<RumorAnalysis>(response.text);
  } catch (error) {
    console.error("Error in detectRumor:", error);
    throw new Error(error instanceof Error ? error.message : "Failed to analyze text for rumors");
  }
};

export const verifyClaim = async (claim: string): Promise<FactCheckResult> => {
  try {
    if (!claim.trim()) {
      throw new Error("Claim cannot be empty");
    }

    const ai = getGeminiClient();
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `You are a public health expert fact-checker for Bangladesh. Verify the following health claim.
        Your task is to perform a targeted search for evidence, prioritizing **scientific databases like PubMed** and official reports from **core health organizations** (WHO, CDC, UNICEF, icddr,b, DGHS).
        Your analysis must be based *only* on these high-authority sources. **Ignore and do not cite newspapers, blogs, or general web search results.**

        Claim: "${claim}"

        Based on your search, provide a response ONLY in the following structure, on separate lines, in Bengali where specified:
        STATUS: [verified/unverified/false]
        SUMMARY_BN: [A short summary of your finding in Bengali. Mention the organizations or types of sources (e.g., 'WHO', 'icddr,b', 'a PubMed study') that support your finding.]
        FACT_BN: [The relevant true fact from your search results if the claim is false. Otherwise, an empty string.]
        CITATIONS: [List the key scientific articles or reports you used, one per line. For example: '1. Title of Article - Journal Name (Year).'. If no specific articles are found, state "No specific scientific articles found.".]`,
        config: {
            tools: [{googleSearch: {}}],
        },
    });

    if (!response.text) {
      throw new Error("Empty response from Gemini API");
    }

    const text = response.text;
    const groundingMetadata = response.candidates?.[0]?.groundingMetadata;
    const sources = groundingMetadata?.groundingChunks
      ?.map((chunk: any) => chunk.web)
      .filter((s: any) => s?.uri && s?.title) ?? [];
    
    let verification_status: VerificationStatus = 'unverified';
    let verification_summary_bn = 'Could not determine verification status.';
    let related_fact_bn = '';
    let citations = '';

    const lines = text.split('\n');
    
    const statusLine = lines.find(line => line.startsWith('STATUS:'));
    if (statusLine) {
        const status = statusLine.substring(statusLine.indexOf(':') + 1).replace(/\[|\]/g, '').trim().toLowerCase();
        if (status === 'verified' || status === 'unverified' || status === 'false') {
            verification_status = status as VerificationStatus;
        }
    }
    
    const summaryLine = lines.find(line => line.startsWith('SUMMARY_BN:'));
    if (summaryLine) {
        verification_summary_bn = summaryLine.substring(summaryLine.indexOf(':') + 1).trim();
    }

    const factLine = lines.find(line => line.startsWith('FACT_BN:'));
    if (factLine) {
        related_fact_bn = factLine.substring(factLine.indexOf(':') + 1).trim();
    }
    
    const citationsIndex = lines.findIndex(line => line.startsWith('CITATIONS:'));
    if (citationsIndex !== -1) {
        citations = lines.slice(citationsIndex).join('\n').substring('CITATIONS:'.length).trim();
    }
    
    return {
        verification_status,
        verification_summary_bn,
        related_fact_bn,
        sources,
        citations,
    };
  } catch (error) {
    console.error("Error in verifyClaim:", error);
    throw new Error(error instanceof Error ? error.message : "Failed to verify claim");
  }
};

export const generateNarratives = async (falseClaim: string, trueFact: string): Promise<Narratives> => {
  try {
    if (!falseClaim.trim() || !trueFact.trim()) {
      throw new Error("False claim and true fact cannot be empty");
    }

    const ai = getGeminiClient();
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `You are a public health communicator for Bangladesh. A harmful health rumor is circulating.
Your task is to create clear, concise, and empathetic counter-narratives in Bengali to correct the misinformation.

The false claim is: "${falseClaim}"
The verified fact is: "${trueFact}"

Based on this, generate the following content in Bengali:
1. A short, shareable social media post.
2. A very brief SMS message (under 160 characters).
3. A simple script for a community health worker to read aloud.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            social_media_post_bn: { type: Type.STRING, description: "The social media post content in Bengali." },
            sms_bn: { type: Type.STRING, description: "The SMS message content in Bengali." },
            audio_script_bn: { type: Type.STRING, description: "The audio script for community health workers in Bengali." }
          },
          required: ["social_media_post_bn", "sms_bn", "audio_script_bn"]
        }
      }
    });
    
    if (!response.text) {
      throw new Error("Empty response from Gemini API");
    }
    
    return parseJsonResponse<Narratives>(response.text);
  } catch (error) {
    console.error("Error in generateNarratives:", error);
    throw new Error(error instanceof Error ? error.message : "Failed to generate narratives");
  }
};