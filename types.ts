
export interface RumorAnalysis {
  rumor_detected: boolean;
  rumor_summary_bn: string;
  keywords_bn: string;
}

export type VerificationStatus = 'verified' | 'unverified' | 'false';

export interface FactCheckResult {
  verification_status: VerificationStatus;
  verification_summary_bn: string;
  related_fact_bn: string;
  sources?: Array<{ title: string; uri: string }>;
  citations?: string;
}

export interface Narratives {
  social_media_post_bn: string;
  sms_bn: string;
  audio_script_bn: string;
}
