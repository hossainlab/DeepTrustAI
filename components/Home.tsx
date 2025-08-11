
import React from 'react';
import { DangerIcon, CheckCircleIcon, SocialIcon } from './icons';

interface HomeProps {
  onNavigate: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  return (
    <main>
      {/* Hero Section */}
      <div className="relative isolate overflow-hidden bg-gray-900">
        {/* Background gradient */}
        <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80" aria-hidden="true">
          <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-teal-400 to-sky-400 opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"></div>
        </div>
        
        <div className="container mx-auto px-6 lg:px-8 pt-24 pb-32 sm:pt-32 sm:pb-40 text-center">
          <div className="mx-auto max-w-4xl">
            {/* Main badge */}
            <div className="inline-flex items-center gap-x-2 bg-gray-800/60 backdrop-blur-sm px-4 py-2 rounded-full border border-gray-700 mb-8">
              <div className="flex h-2 w-2">
                <div className="animate-ping absolute h-2 w-2 rounded-full bg-teal-400 opacity-75"></div>
                <div className="relative h-2 w-2 rounded-full bg-teal-400"></div>
              </div>
              <span className="text-sm font-medium text-gray-300">Powered by Google Gemini AI</span>
            </div>
            
            <h1 className="text-5xl font-bold tracking-tight text-white sm:text-7xl lg:text-8xl">
              Combat Health <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-sky-400">Misinformation</span>
            </h1>
            <p className="mt-8 text-xl leading-8 text-gray-300 max-w-2xl mx-auto">
              AI-powered misinformation detection and counter-narrative generation specifically designed for Bangladesh's public health landscape.
            </p>
            
            <div className="mt-12 flex items-center justify-center gap-x-6">
              <a
                href="/app"
                onClick={onNavigate}
                className="group relative rounded-xl bg-gradient-to-r from-teal-600 to-sky-600 px-8 py-4 text-lg font-semibold text-white shadow-lg hover:from-teal-500 hover:to-sky-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 transition-all duration-300 hover:shadow-xl hover:shadow-teal-500/20 hover:-translate-y-0.5"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Launch DeepTrust AI
                  <svg className="h-5 w-5 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
              </a>
            </div>
            
            {/* Stats */}
            <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center max-w-2xl mx-auto">
              <div>
                <div className="text-3xl font-bold text-white">3-Step</div>
                <div className="text-sm text-gray-400">Workflow Process</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white">Real-time</div>
                <div className="text-sm text-gray-400">Detection & Verification</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white">Bengali</div>
                <div className="text-sm text-gray-400">Counter-narratives</div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom gradient */}
        <div className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]" aria-hidden="true">
          <div className="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 bg-gradient-to-tr from-sky-400 to-fuchsia-400 opacity-20 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem]"></div>
        </div>
      </div>

      {/* How It Works Section */}
      <div className="bg-gray-900/50 py-24">
        <div className="container mx-auto p-4 md:p-8">
          <div className="mx-auto max-w-6xl">
            <div className="text-center mb-20">
              <h2 className="text-4xl font-bold text-white mb-4">
                How DeepTrust AI Works
              </h2>
              <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                Our AI-powered system provides a streamlined 3-step workflow specifically designed for Bangladesh's public health challenges
              </p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative">
              {/* Connection lines for desktop */}
              <div className="hidden lg:block absolute top-20 left-1/3 w-1/3 h-0.5 bg-gradient-to-r from-teal-400 to-sky-400 opacity-30"></div>
              <div className="hidden lg:block absolute top-20 right-0 w-1/3 h-0.5 bg-gradient-to-r from-sky-400 to-fuchsia-400 opacity-30"></div>
              
              {/* Step 1 */}
              <div className="group relative">
                <div className="bg-gray-800/80 backdrop-blur-sm p-8 rounded-2xl border border-gray-700 shadow-xl hover:border-teal-400/50 transition-all duration-300 hover:shadow-teal-400/10 hover:-translate-y-2">
                  <div className="flex items-center justify-center mb-6">
                    <div className="bg-gradient-to-r from-teal-500 to-teal-400 text-white rounded-2xl h-16 w-16 flex items-center justify-center font-bold text-3xl shadow-lg">1</div>
                  </div>
                  <div className="text-center">
                    <DangerIcon className="h-12 w-12 text-red-400 mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-white mb-4">Detect Rumors</h3>
                    <p className="text-gray-400 leading-relaxed">
                      Paste text from social media, WhatsApp, or news sources. Our AI analyzes content to identify potential health misinformation and extracts key claims for verification.
                    </p>
                    <div className="mt-6 flex items-center justify-center gap-2 text-sm text-teal-400">
                      <div className="w-2 h-2 bg-teal-400 rounded-full animate-pulse"></div>
                      <span>Real-time Analysis</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 2 */}
              <div className="group relative">
                <div className="bg-gray-800/80 backdrop-blur-sm p-8 rounded-2xl border border-gray-700 shadow-xl hover:border-sky-400/50 transition-all duration-300 hover:shadow-sky-400/10 hover:-translate-y-2">
                  <div className="flex items-center justify-center mb-6">
                    <div className="bg-gradient-to-r from-sky-500 to-sky-400 text-white rounded-2xl h-16 w-16 flex items-center justify-center font-bold text-3xl shadow-lg">2</div>
                  </div>
                  <div className="text-center">
                    <CheckCircleIcon className="h-12 w-12 text-green-400 mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-white mb-4">Verify Claims</h3>
                    <p className="text-gray-400 leading-relaxed">
                      Claims are fact-checked against authoritative sources including WHO, CDC, PubMed, and local health organizations like icddr,b and DGHS for accurate verification.
                    </p>
                    <div className="mt-6 flex items-center justify-center gap-2 text-sm text-sky-400">
                      <div className="w-2 h-2 bg-sky-400 rounded-full animate-pulse"></div>
                      <span>Trusted Sources</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 3 */}
              <div className="group relative">
                <div className="bg-gray-800/80 backdrop-blur-sm p-8 rounded-2xl border border-gray-700 shadow-xl hover:border-fuchsia-400/50 transition-all duration-300 hover:shadow-fuchsia-400/10 hover:-translate-y-2">
                  <div className="flex items-center justify-center mb-6">
                    <div className="bg-gradient-to-r from-fuchsia-500 to-fuchsia-400 text-white rounded-2xl h-16 w-16 flex items-center justify-center font-bold text-3xl shadow-lg">3</div>
                  </div>
                  <div className="text-center">
                    <SocialIcon className="h-12 w-12 text-sky-400 mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-white mb-4">Generate Response</h3>
                    <p className="text-gray-400 leading-relaxed">
                      For false claims, AI creates culturally-appropriate counter-narratives in Bengali for social media posts, SMS campaigns, and community health worker scripts.
                    </p>
                    <div className="mt-6 flex items-center justify-center gap-2 text-sm text-fuchsia-400">
                      <div className="w-2 h-2 bg-fuchsia-400 rounded-full animate-pulse"></div>
                      <span>Bengali Content</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-24">
        <div className="container mx-auto p-4 md:p-8">
          <div className="mx-auto max-w-6xl">
            <div className="text-center mb-20">
              <h2 className="text-4xl font-bold text-white mb-4">
                Built for Bangladesh's Public Health Landscape
              </h2>
              <p className="text-xl text-gray-400">
                Specifically designed to address the unique challenges of health misinformation in Bangladesh
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Feature 1 */}
              <div className="group bg-gray-800/50 p-6 rounded-xl border border-gray-700 hover:border-teal-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-teal-400/10 hover:-translate-y-1 cursor-pointer">
                <div className="h-12 w-12 bg-teal-500/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-teal-500/30 transition-colors duration-300">
                  <svg className="h-6 w-6 text-teal-400 group-hover:text-teal-300 transition-colors duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-teal-100 transition-colors duration-300">Bengali Language Support</h3>
                <p className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors duration-300">Native Bengali content generation for authentic, culturally-appropriate messaging</p>
              </div>

              {/* Feature 2 */}
              <div className="group bg-gray-800/50 p-6 rounded-xl border border-gray-700 hover:border-sky-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-sky-400/10 hover:-translate-y-1 cursor-pointer">
                <div className="h-12 w-12 bg-sky-500/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-sky-500/30 transition-colors duration-300">
                  <svg className="h-6 w-6 text-sky-400 group-hover:text-sky-300 transition-colors duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M3 9h2m14 0h2M3 15h2m14 0h2M7 12h10" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-sky-100 transition-colors duration-300">Local Health Authorities</h3>
                <p className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors duration-300">Integration with DGHS, icddr,b, and other Bangladeshi health organizations</p>
              </div>

              {/* Feature 3 */}
              <div className="group bg-gray-800/50 p-6 rounded-xl border border-gray-700 hover:border-fuchsia-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-fuchsia-400/10 hover:-translate-y-1 cursor-pointer">
                <div className="h-12 w-12 bg-fuchsia-500/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-fuchsia-500/30 transition-colors duration-300">
                  <svg className="h-6 w-6 text-fuchsia-400 group-hover:text-fuchsia-300 transition-colors duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-fuchsia-100 transition-colors duration-300">Real-time Processing</h3>
                <p className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors duration-300">Instant analysis and response generation for rapid misinformation containment</p>
              </div>

              {/* Feature 4 */}
              <div className="group bg-gray-800/50 p-6 rounded-xl border border-gray-700 hover:border-emerald-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-400/10 hover:-translate-y-1 cursor-pointer">
                <div className="h-12 w-12 bg-emerald-500/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-emerald-500/30 transition-colors duration-300">
                  <svg className="h-6 w-6 text-emerald-400 group-hover:text-emerald-300 transition-colors duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-emerald-100 transition-colors duration-300">Authoritative Sources</h3>
                <p className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors duration-300">Verification against WHO, CDC, PubMed, and peer-reviewed medical research</p>
              </div>

              {/* Feature 5 */}
              <div className="group bg-gray-800/50 p-6 rounded-xl border border-gray-700 hover:border-amber-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-amber-400/10 hover:-translate-y-1 cursor-pointer">
                <div className="h-12 w-12 bg-amber-500/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-amber-500/30 transition-colors duration-300">
                  <svg className="h-6 w-6 text-amber-400 group-hover:text-amber-300 transition-colors duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-amber-100 transition-colors duration-300">Multi-Channel Distribution</h3>
                <p className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors duration-300">Generate content for social media, SMS campaigns, and community outreach</p>
              </div>

              {/* Feature 6 */}
              <div className="group bg-gray-800/50 p-6 rounded-xl border border-gray-700 hover:border-violet-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-violet-400/10 hover:-translate-y-1 cursor-pointer">
                <div className="h-12 w-12 bg-violet-500/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-violet-500/30 transition-colors duration-300">
                  <svg className="h-6 w-6 text-violet-400 group-hover:text-violet-300 transition-colors duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-violet-100 transition-colors duration-300">Evidence-Based</h3>
                <p className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors duration-300">All responses backed by scientific research and official health guidelines</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
