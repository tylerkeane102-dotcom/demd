import React, { useState } from 'react';
import { GitMerge, X, CheckCircle, Download } from 'lucide-react';

const RecruitmentDashboard = () => {
  const [showModal, setShowModal] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState('');
  const [results, setResults] = useState<any[]>([]);
  
  // Form state
  const [location, setLocation] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [minPay, setMinPay] = useState(50);
  const [maxPay, setMaxPay] = useState(150);
  const [minExperience, setMinExperience] = useState(3);
  const [maxExperience, setMaxExperience] = useState(10);
  const [platforms, setPlatforms] = useState({ indeed: true, linkedin: true });
  const [quickPrompt, setQuickPrompt] = useState('');

  // Placeholder final results data
  const mockFinalMatches = [
    {
      id: 1,
      score: 94,
      employer: 'Steel Works Manufacturing',
      candidate: 'John Smith - Senior Welder',
      fit: 'Perfect skills match (TIG/MIG), 8+ years experience, same location',
      status: 'Ready for interview',
      details: { skills: 95, experience: 90, location: 100, pay: 92 }
    },
    {
      id: 2,
      score: 89,
      employer: 'Precision Welding Co.',
      candidate: 'Maria Garcia - Certified Welder',
      fit: 'Strong certification match, 5 years experience, willing to relocate',
      status: 'Background check pending',
      details: { skills: 90, experience: 85, location: 80, pay: 95 }
    },
    {
      id: 3,
      score: 85,
      employer: 'Industrial Fabrication LLC',
      candidate: 'David Johnson - Lead Fabricator',
      fit: 'Leadership experience, specialized in heavy fabrication',
      status: 'Awaiting employer review',
      details: { skills: 85, experience: 95, location: 75, pay: 88 }
    },
    {
      id: 4,
      score: 81,
      employer: 'Metro Construction Corp',
      candidate: 'Sarah Wilson - Industrial Welder',
      fit: 'Construction background, available immediately',
      status: 'Initial screening passed',
      details: { skills: 80, experience: 75, location: 85, pay: 85 }
    },
    {
      id: 5,
      score: 77,
      employer: 'Advanced Materials Inc',
      candidate: 'Michael Brown - Pipe Welder',
      fit: 'Specialized pipe welding skills, seeking career growth',
      status: 'Ready for technical interview',
      details: { skills: 75, experience: 70, location: 80, pay: 82 }
    }
  ];

  const parseQuickPrompt = (prompt: string) => {
    // TODO: Implement more sophisticated NLP parsing
    // TODO: Add support for complex automation criteria
    // TODO: Integrate with OpenAI API for better prompt understanding
    
    // Simple regex parsing for demo
    const locationMatch = prompt.match(/in\s+([A-Za-z\s,]+?)(?:\s|,|$)/i);
    const jobMatch = prompt.match(/find\s+([A-Za-z\s]+?)\s+(?:companies|in)/i);
    const payMatch = prompt.match(/>\$(\d+)k/i);
    const experienceMatch = prompt.match(/(\d+)\+?\s+years?/i);
    
    if (locationMatch) setLocation(locationMatch[1].trim());
    if (jobMatch) setJobTitle(jobMatch[1].trim());
    if (payMatch) setMinPay(parseInt(payMatch[1]));
    if (experienceMatch) setMinExperience(parseInt(experienceMatch[1]));
  };

  const simulateWholeScrape = async () => {
    // TODO: Implement real backend sequence:
    // TODO: 1. Bright Data API calls to scrape employers from Indeed/LinkedIn
    // TODO: 2. Parallel candidate scraping with profile analysis
    // TODO: 3. Torch embeddings for AI-powered matching
    // TODO: 4. Checkr background check integration
    // TODO: 5. Export to Excel/CSV with match details
    // TODO: 6. Real-time progress updates via WebSocket
    
    const steps = [
      { step: 'Scraping employers...', duration: 2000, progress: 20 },
      { step: 'Finding candidates...', duration: 2500, progress: 45 },
      { step: 'AI matching in progress...', duration: 3000, progress: 75 },
      { step: 'Running background checks...', duration: 1500, progress: 90 },
      { step: 'Finalizing matches...', duration: 1000, progress: 100 }
    ];

    for (const { step, duration, progress: stepProgress } of steps) {
      setCurrentStep(step);
      setProgress(stepProgress);
      await new Promise(resolve => setTimeout(resolve, duration));
    }

    setResults(mockFinalMatches);
    setIsProcessing(false);
  };

  const handleSubmit = async () => {
    // Parse quick prompt if provided
    if (quickPrompt.trim()) {
      parseQuickPrompt(quickPrompt);
    }

    setShowModal(false);
    setIsProcessing(true);
    setProgress(0);
    setCurrentStep('Initializing whole scrape...');
    setResults([]);

    // Prepare form data for backend
    const formData = {
      userId: localStorage.getItem('token'), // Use token as user ID for now
      location,
      jobTitle,
      payRange: { min: minPay, max: maxPay },
      experienceRange: { min: minExperience, max: maxExperience },
      platforms: Object.keys(platforms).filter(key => platforms[key as keyof typeof platforms])
    };

    try {
      const response = await fetch('/whole-scrape', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        const data = await response.json();
        console.log('Backend whole scrape successful:', data);
        setResults(data.matches || []);
        setIsProcessing(false);
      } else {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Backend whole scrape failed');
      }
    } catch (error) {
      // Backend error, use simulation
      console.log('Backend error, using simulation:', error.message);
      simulateWholeScrape();
    }
  };

  const handleExportSheet = () => {
    // TODO: Implement real Excel/CSV export
    // TODO: Include match details, contact info, background status
    // TODO: Add employer and candidate full profiles
    // TODO: Generate downloadable file with proper formatting
    console.log('Exporting match results to spreadsheet...');
  };

  const handleWholeScrape = () => {
    setShowModal(true);
  };

  return (
    <div className="flex-1 flex flex-col transition-all duration-300 ease-in-out opacity-0 animate-fade-in bg-gray-50">
      <main className="flex-1 p-8 overflow-auto">
        <div className="max-w-6xl mx-auto h-full flex flex-col items-center justify-center">
          {!isProcessing && !results.length ? (
            <>
              {/* Main Content Box - 80% width */}
              <div className="w-4/5 max-w-5xl metric-card rounded-2xl p-12 mb-8">
                <div className="text-center">
                  {/* Red-tinted Connection Icon */}
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-lg">
                    <GitMerge className="w-8 h-8 text-white" />
                  </div>
                  
                  {/* Main Text */}
                  <h2 className="text-2xl font-bold text-gray-800 mb-4">
                    Ready to automate recruitment?
                  </h2>
                  <p className="text-gray-600 text-base mb-8 max-w-2xl mx-auto">
                    Choose a tab to start scraping employers, candidates, or matching, or click Whole Scrape for end-to-end automation.
                  </p>
                </div>
              </div>

              {/* Whole Scrape Button */}
              <button 
                onClick={handleWholeScrape}
                className="w-48 px-6 py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white text-base font-semibold rounded-xl hover:from-blue-600 hover:to-blue-700 hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-200"
              >
                Whole Scrape
              </button>
            </>
          ) : isProcessing ? (
            /* Progress Display */
            <div className="w-4/5 max-w-5xl metric-card rounded-2xl p-12">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-lg">
                  <GitMerge className="w-8 h-8 text-white" />
                </div>
                
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Whole Scrape in Progress</h2>
                <p className="text-gray-600 text-base mb-8">{currentStep}</p>
                
                {/* Progress Bar */}
                <div className="w-full bg-gray-200 rounded-full h-4 mb-4">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-blue-600 h-4 rounded-full transition-all duration-500 ease-out"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
                <div className="text-gray-700 text-base font-medium">{progress}% Complete</div>
              </div>
            </div>
          ) : (
            /* Results Display */
            <div className="w-4/5 max-w-5xl space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-800">Whole Scrape Complete - {results.length} Matches Found</h2>
                <button
                  onClick={handleExportSheet}
                  className="flex items-center px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white text-sm font-medium rounded-xl hover:from-green-600 hover:to-green-700 hover:shadow-lg hover:shadow-green-500/25 transition-all duration-200"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Export Sheet
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {results.map((match) => (
                  <div key={match.id} className="metric-card rounded-xl p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="text-3xl font-bold text-blue-600">{match.score}%</div>
                      <button className="flex items-center px-4 py-2 bg-gradient-to-r from-green-500 to-green-600 text-white text-sm rounded-lg hover:from-green-600 hover:to-green-700 transition-all duration-200 shadow-sm">
                        <CheckCircle className="w-4 h-4 mr-1" />
                        Approve
                      </button>
                    </div>

                    <div className="space-y-3 mb-4">
                      <div>
                        <div className="text-gray-800 font-semibold text-sm">{match.employer}</div>
                        <div className="text-gray-500 text-xs">Employer</div>
                      </div>
                      <div>
                        <div className="text-gray-800 font-semibold text-sm">{match.candidate}</div>
                        <div className="text-gray-500 text-xs">Candidate</div>
                      </div>
                    </div>

                    <div className="mb-4">
                      <div className="text-gray-700 text-sm mb-2">{match.fit}</div>
                      <div className="text-gray-500 text-xs">Status: {match.status}</div>
                    </div>

                    <div className="space-y-2">
                      <div className="text-gray-500 text-xs mb-1">Match Breakdown:</div>
                      {Object.entries(match.details).map(([key, value]) => (
                        <div key={key} className="flex items-center justify-between text-xs">
                          <span className="text-gray-500 capitalize">{key}:</span>
                          <span className="text-gray-800 font-medium">{value}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Whole Scrape Configuration Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-gray-800 text-xl font-bold">Run Whole Scrape</h2>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              {/* Quick Prompt */}
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">Quick Prompt</label>
                <textarea
                  value={quickPrompt}
                  onChange={(e) => setQuickPrompt(e.target.value)}
                  placeholder="e.g., Find welding companies in Texas, scrape candidates >$80k, match >80%"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl text-gray-800 placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 h-20 resize-none"
                />
              </div>

              {/* Location */}
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">Location?</label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g., Texas"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl text-gray-800 placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all duration-200"
                />
              </div>

              {/* Job Title */}
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">Job Title/Industry?</label>
                <input
                  type="text"
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                  placeholder="e.g., Welders"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl text-gray-800 placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all duration-200"
                />
              </div>

              {/* Pay Range */}
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">Pay Range?</label>
                <div className="flex items-center space-x-4">
                  <div className="flex-1">
                    <input
                      type="range"
                      min="0"
                      max="300"
                      value={minPay}
                      onChange={(e) => setMinPay(parseInt(e.target.value))}
                      className="w-full accent-blue-500"
                    />
                    <div className="text-gray-700 text-sm mt-1 font-medium">${minPay}k</div>
                  </div>
                  <span className="text-gray-600">to</span>
                  <div className="flex-1">
                    <input
                      type="range"
                      min="0"
                      max="300"
                      value={maxPay}
                      onChange={(e) => setMaxPay(parseInt(e.target.value))}
                      className="w-full accent-blue-500"
                    />
                    <div className="text-gray-700 text-sm mt-1 font-medium">${maxPay}k</div>
                  </div>
                </div>
              </div>

              {/* Experience Range */}
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">Experience Range?</label>
                <div className="flex items-center space-x-4">
                  <div className="flex-1">
                    <input
                      type="range"
                      min="0"
                      max="20"
                      value={minExperience}
                      onChange={(e) => setMinExperience(parseInt(e.target.value))}
                      className="w-full accent-blue-500"
                    />
                    <div className="text-gray-700 text-sm mt-1 font-medium">{minExperience} years</div>
                  </div>
                  <span className="text-gray-600">to</span>
                  <div className="flex-1">
                    <input
                      type="range"
                      min="0"
                      max="20"
                      value={maxExperience}
                      onChange={(e) => setMaxExperience(parseInt(e.target.value))}
                      className="w-full accent-blue-500"
                    />
                    <div className="text-gray-700 text-sm mt-1 font-medium">{maxExperience} years</div>
                  </div>
                </div>
              </div>

              {/* Platforms */}
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">Platforms?</label>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={platforms.indeed}
                      onChange={(e) => setPlatforms({...platforms, indeed: e.target.checked})}
                      className="mr-3 accent-blue-500 w-4 h-4"
                    />
                    <span className="text-gray-700">Indeed</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={platforms.linkedin}
                      onChange={(e) => setPlatforms({...platforms, linkedin: e.target.checked})}
                      className="mr-3 accent-blue-500 w-4 h-4"
                    />
                    <span className="text-gray-700">LinkedIn</span>
                  </label>
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-gray-200">
              <button
                onClick={handleSubmit}
                className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-4 rounded-xl font-semibold hover:from-blue-600 hover:to-blue-700 hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-200"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RecruitmentDashboard;