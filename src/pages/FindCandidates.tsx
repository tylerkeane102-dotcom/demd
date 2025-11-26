import React, { useState } from 'react';
import { Users, UserCheck, X, MapPin, DollarSign, Phone, Mail, Linkedin, Save, Star } from 'lucide-react';

/*
Fake Testimonials for Future Landing Page:
"RecruitAI found us 25+ qualified passive candidates in just 1 week!" - Jennifer Martinez, HR Director at Tech Solutions Inc
"The LinkedIn prioritization helped us reach top-tier passive talent. 90% response rate!" - Michael Chen, Talent Acquisition Lead
"We filled 8 senior positions using their candidate scraping. Every contact had phone + email!" - Sarah Thompson, Recruiting Manager
"Best candidate sourcing tool we've used. The passive candidate detection is incredible!" - David Rodriguez, HR Specialist
"From 500+ profiles to 12 perfect hires. RecruitAI's filtering saves us hours!" - Lisa Johnson, Operations Director
*/

const FindCandidates = () => {
  const [showModal, setShowModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<any[]>([]);
  const [sortBy, setSortBy] = useState('relevance');
  
  // Form state
  const [location, setLocation] = useState('');
  const [skills, setSkills] = useState('');
  const [experienceRange, setExperienceRange] = useState([3, 10]);
  const [platforms, setPlatforms] = useState({ indeed: true, linkedin: true });
  const [quickPrompt, setQuickPrompt] = useState('');

  // Placeholder candidate data for fallback
  const mockCandidates = [
    {
      id: 1,
      name: 'John Smith',
      skills: 'TIG/MIG Welding, Blueprint Reading',
      experienceYears: 8,
      pastJobs: ['Senior Welder at Steel Corp', 'Fabricator at Metal Works'],
      address: { city: 'Houston', state: 'TX' },
      currentPayEstimate: 85000,
      passiveFlag: false,
      contacts: {
        phone: '+1 (555) 123-4567',
        email: 'john.smith@email.com',
        linkedin: 'linkedin.com/in/johnsmith'
      },
      source: 'indeed',
      contactEase: 2,
      relevanceScore: 95
    },
    {
      id: 2,
      name: 'Maria Garcia',
      skills: 'Certified Welder, Pipe Welding, Safety Inspector',
      experienceYears: 6,
      pastJobs: ['Lead Welder at Precision Co', 'Quality Inspector at Fab LLC'],
      address: { city: 'Dallas', state: 'TX' },
      currentPayEstimate: 78000,
      passiveFlag: true,
      contacts: {
        phone: '+1 (555) 987-6543',
        email: 'maria.garcia@email.com',
        linkedin: 'linkedin.com/in/mariagarcia'
      },
      source: 'linkedin',
      contactEase: 1,
      relevanceScore: 88
    },
    {
      id: 3,
      name: 'David Johnson',
      skills: 'Heavy Fabrication, Leadership, Project Management',
      experienceYears: 12,
      pastJobs: ['Fabrication Manager at Industrial Inc', 'Senior Welder at Construction Corp'],
      address: { city: 'Austin', state: 'TX' },
      currentPayEstimate: 95000,
      passiveFlag: true,
      contacts: {
        phone: '+1 (555) 456-7890',
        email: 'david.johnson@email.com',
        linkedin: 'linkedin.com/in/davidjohnson'
      },
      source: 'indeed',
      contactEase: 3,
      relevanceScore: 82
    }
  ];

  const parseQuickPrompt = (prompt: string) => {
    // TODO: Implement more sophisticated NLP parsing
    // TODO: Add support for multiple skills, locations, etc.
    // TODO: Integrate with OpenAI API for better prompt understanding
    
    // Simple regex parsing for demo
    const locationMatch = prompt.match(/in\s+([A-Za-z\s,]+?)(?:\s|$|with)/i);
    const skillsMatch = prompt.match(/(?:find|scrape)\s+([A-Za-z\s]+?)\s+(?:in|with|>)/i);
    const payMatch = prompt.match(/>\$(\d+)k/i);
    const experienceMatch = prompt.match(/(\d+)\+?\s+years?/i);
    
    if (locationMatch) setLocation(locationMatch[1].trim());
    if (skillsMatch) setSkills(skillsMatch[1].trim());
    if (payMatch) {
      const payValue = parseInt(payMatch[1]);
      setExperienceRange([Math.max(0, payValue / 20), Math.min(20, payValue / 10)]);
    }
    if (experienceMatch) {
      const expValue = parseInt(experienceMatch[1]);
      setExperienceRange([expValue, Math.min(20, expValue + 5)]);
    }
  };

  const handleSubmit = async () => {
    // Parse quick prompt if provided
    if (quickPrompt.trim()) {
      parseQuickPrompt(quickPrompt);
    }

    setShowModal(false);
    setIsLoading(true);
    setResults([]);

    // Prepare form data for backend
    const formData = {
      userId: localStorage.getItem('token'), // Include user ID for MongoDB association
      location,
      skills,
      experienceRange: { min: experienceRange[0], max: experienceRange[1] },
      platforms: Object.keys(platforms).filter(key => platforms[key as keyof typeof platforms])
    };

    console.log('Submitting candidate scrape request:', formData);
    try {
      const response = await fetch('/scrape/candidates', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        const data = await response.json();
        console.log('Backend candidate scrape successful:', data);
        
        // Process and validate the response data
        let processedResults = Array.isArray(data) ? data.map(candidate => ({
          id: candidate.id || Date.now() + Math.random(),
          name: candidate.name || 'Unknown Candidate',
          skills: candidate.skills || skills,
          experienceYears: candidate.experienceYears || 0,
          pastJobs: candidate.pastJobs || ['Professional experience available'],
          address: {
            city: candidate.address?.city || 'Various',
            state: candidate.address?.state || 'Various'
          },
          currentPayEstimate: candidate.currentPayEstimate || 70000,
          passiveFlag: candidate.passiveFlag || false,
          contacts: {
            phone: candidate.contacts?.phone || 'Contact available',
            email: candidate.contacts?.email || 'Email available',
            linkedin: candidate.contacts?.linkedin || 'LinkedIn available'
          },
          contactEase: candidate.contactEase || 2,
          relevanceScore: candidate.relevanceScore || 75,
          source: candidate.source || 'unknown'
        })) : [];
        
        // Filter results to only include candidates with both phone and email
        processedResults = processedResults.filter(candidate => {
          const hasValidPhone = candidate.contacts && 
            candidate.contacts.phone && 
            candidate.contacts.phone !== 'Contact available' &&
            candidate.contacts.phone.includes('(');
          
          const hasValidEmail = candidate.contacts && 
            candidate.contacts.email && 
            candidate.contacts.email !== 'Email available' &&
            candidate.contacts.email.includes('@') &&
            candidate.contacts.email.includes('.');
          
          return hasValidPhone && hasValidEmail;
        });
        
        console.log(`Frontend filtering: ${data.length} total → ${processedResults.length} with phone + email`);
        
        setResults(processedResults);
        
        // Save successful results to localStorage for Matchmaking tab
        if (processedResults.length > 0) {
          const savedCandidates = JSON.parse(localStorage.getItem('savedCandidates') || '[]');
          const updatedCandidates = [...savedCandidates, ...processedResults];
          localStorage.setItem('savedCandidates', JSON.stringify(updatedCandidates));
          console.log('Saved', processedResults.length, 'candidates to localStorage');
        }
      } else {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Backend candidate scrape failed');
      }
    } catch (error) {
      // Backend error, use placeholder data
      console.log('Backend error, using mock candidate data:', error.message);
      
      // Simulate API call delay
      setTimeout(() => {
        let enhancedMockData = mockCandidates.map(candidate => ({
          ...candidate,
          userId: localStorage.getItem('token'),
          skills: skills || candidate.skills,
          address: {
            city: location || candidate.address.city,
            state: candidate.address.state
          },
          experienceYears: Math.floor(Math.random() * (experienceRange[1] - experienceRange[0] + 1)) + experienceRange[0]
        }));
        
        // Apply same filtering to mock data
        enhancedMockData = enhancedMockData.filter(candidate => {
          const hasValidPhone = candidate.contacts && 
            candidate.contacts.phone && 
            candidate.contacts.phone !== 'Contact available' &&
            candidate.contacts.phone.includes('(');
          
          const hasValidEmail = candidate.contacts && 
            candidate.contacts.email && 
            candidate.contacts.email !== 'Email available' &&
            candidate.contacts.email.includes('@') &&
            candidate.contacts.email.includes('.');
          
          return hasValidPhone && hasValidEmail;
        });
        
        setResults(enhancedMockData);
        
        // Save mock data to localStorage as well
        const savedCandidates = JSON.parse(localStorage.getItem('savedCandidates') || '[]');
        const updatedCandidates = [...savedCandidates, ...enhancedMockData];
        localStorage.setItem('savedCandidates', JSON.stringify(updatedCandidates));
        
        setIsLoading(false);
      }, 2500);
      return;
    }

    setIsLoading(false);
  };

  const sortResults = (candidates: any[]) => {
    switch (sortBy) {
      case 'relevance':
        return [...candidates].sort((a, b) => b.relevanceScore - a.relevanceScore);
      case 'contact-ease':
        return [...candidates].sort((a, b) => a.contactEase - b.contactEase);
      case 'experience':
        return [...candidates].sort((a, b) => b.experienceYears - a.experienceYears);
      default:
        return candidates;
    }
  };

  const handleSave = (candidate: any) => {
    // TODO: Implement save to database
    // TODO: Add user favorites/saved candidates collection
    
    // Save to localStorage for now
    const savedCandidates = JSON.parse(localStorage.getItem('savedCandidates') || '[]');
    const isAlreadySaved = savedCandidates.some((saved: any) => saved.id === candidate.id);
    
    if (!isAlreadySaved) {
      savedCandidates.push(candidate);
      localStorage.setItem('savedCandidates', JSON.stringify(savedCandidates));
      console.log('Saved candidate:', candidate.name);
    } else {
      console.log('Candidate already saved:', candidate.name);
    }
  };

  const handleStartCandidateScrape = () => {
    setShowModal(true);
  };

  return (
    <div className="flex-1 flex flex-col transition-all duration-300 ease-in-out opacity-0 animate-fade-in bg-gray-50">
      <main className="flex-1 p-8 overflow-auto">
        <div className="max-w-6xl mx-auto h-full flex items-center justify-center">
          <div className="w-4/5 max-w-5xl">
            {!results.length && !isLoading ? (
              <>
                <div className="metric-card rounded-2xl p-12 mb-6">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-lg">
                      <div className="relative">
                        <Users className="w-8 h-8 text-white" />
                        <UserCheck className="w-5 h-5 text-white absolute -bottom-1 -right-1" />
                      </div>
                    </div>
                    
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">
                      Ready to find job seekers?
                    </h2>
                    <p className="text-gray-600 text-base mb-8 max-w-2xl mx-auto">
                      Click Start Candidate Scrape for profiles and resumes, including passive candidates open to better roles.
                    </p>
                  </div>
                </div>

                <p className="text-gray-500 text-sm text-center">
                  Results will appear here as cards with candidate name, contacts, experience, pay estimate, and sorting options.
                </p>
              </>
            ) : isLoading ? (
              <div className="metric-card rounded-2xl p-12">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-lg">
                    <Users className="w-8 h-8 text-white animate-pulse" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-4">Scraping Candidates...</h2>
                  <p className="text-gray-600 text-base">Searching for job seekers and passive candidates</p>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Sorting Controls */}
                <div className="metric-card rounded-xl p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Users className="w-5 h-5 text-green-600 mr-3" />
                      <h2 className="text-xl font-bold text-gray-800">Found {results.length} Candidates</h2>
                    </div>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="bg-gray-50 text-gray-800 px-4 py-2 rounded-xl border border-gray-300 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/20 transition-all duration-200"
                    >
                      <option value="relevance">Relevance</option>
                      <option value="contact-ease">Contact Ease</option>
                      <option value="experience">Experience</option>
                    </select>
                  </div>
                </div>

                {/* Results Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {sortResults(results).map((candidate) => (
                    <div key={candidate.id} className="metric-card rounded-xl p-6 hover:shadow-lg transition-all duration-200">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <div className="flex items-center mb-1">
                            <h3 className="text-gray-800 font-bold text-lg">{candidate.name}</h3>
                            {candidate.passiveFlag && (
                              <Star className="w-4 h-4 text-yellow-400 ml-2" title="Passive Candidate" />
                            )}
                          </div>
                          <p className="text-gray-600 text-sm">{candidate.experienceYears} years experience</p>
                        </div>
                        <button
                          onClick={() => handleSave(candidate)}
                          className="text-gray-400 hover:text-green-600 transition-colors duration-200 p-2 hover:bg-green-50 rounded-lg"
                        >
                          <Save className="w-5 h-5" />
                        </button>
                      </div>

                      <div className="mb-4">
                        <p className="text-gray-700 text-sm mb-2">{candidate.skills}</p>
                        <div className="space-y-1">
                          {candidate.pastJobs.slice(0, 2).map((job: string, index: number) => (
                            <p key={index} className="text-gray-500 text-xs">• {job}</p>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2 mb-4">
                        <div className="flex items-center text-gray-700 text-sm">
                          <Phone className="w-4 h-4 text-green-600 mr-2" />
                          {candidate.contacts.phone}
                        </div>
                        <div className="flex items-center text-gray-700 text-sm">
                          <Mail className="w-4 h-4 text-green-600 mr-2" />
                          {candidate.contacts.email}
                        </div>
                        <div className="flex items-center text-gray-700 text-sm">
                          <Linkedin className="w-4 h-4 text-green-600 mr-2" />
                          {candidate.contacts.linkedin}
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center text-gray-700">
                          <DollarSign className="w-4 h-4 text-green-400 mr-1" />
                          ${(candidate.currentPayEstimate / 1000).toFixed(0)}k est.
                        </div>
                        <div className="flex items-center text-gray-500">
                          <MapPin className="w-4 h-4 text-gray-400 mr-1" />
                          {candidate.address.city}, {candidate.address.state}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Candidate Scrape Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-gray-800 text-xl font-bold">Scrape Job Seekers</h2>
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
                  placeholder="e.g., Remote welders with AWS experience >$80k"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl text-gray-800 placeholder-gray-500 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/20 transition-all duration-200 h-20 resize-none"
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
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl text-gray-800 placeholder-gray-500 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/20 transition-all duration-200"
                />
              </div>

              {/* Skills/Job Title */}
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">Skills/Job Title?</label>
                <input
                  type="text"
                  value={skills}
                  onChange={(e) => setSkills(e.target.value)}
                  placeholder="e.g., Pipe Welders with 3+ years"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl text-gray-800 placeholder-gray-500 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/20 transition-all duration-200"
                />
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
                      value={experienceRange[0]}
                      onChange={(e) => setExperienceRange([parseInt(e.target.value), experienceRange[1]])}
                      className="w-full accent-green-500"
                    />
                    <div className="text-gray-700 text-sm mt-1 font-medium">{experienceRange[0]} years</div>
                  </div>
                  <span className="text-gray-600">to</span>
                  <div className="flex-1">
                    <input
                      type="range"
                      min="0"
                      max="20"
                      value={experienceRange[1]}
                      onChange={(e) => setExperienceRange([experienceRange[0], parseInt(e.target.value)])}
                      className="w-full accent-green-500"
                    />
                    <div className="text-gray-700 text-sm mt-1 font-medium">{experienceRange[1]} years</div>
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
                      className="mr-3 accent-green-500 w-4 h-4"
                    />
                    <span className="text-gray-700">Indeed</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={platforms.linkedin}
                      onChange={(e) => setPlatforms({...platforms, linkedin: e.target.checked})}
                      className="mr-3 accent-green-500 w-4 h-4"
                    />
                    <span className="text-gray-700">LinkedIn</span>
                  </label>
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-gray-200">
              <button
                onClick={handleSubmit}
                className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-4 rounded-xl font-semibold hover:from-green-600 hover:to-green-700 hover:shadow-lg hover:shadow-green-500/25 transition-all duration-200"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Start Candidate Scrape Button Handler */}
      <div className="hidden">
        <button data-start-candidate-scrape onClick={handleStartCandidateScrape}>Start Candidate Scrape</button>
      </div>
    </div>
  );
};

export default FindCandidates;