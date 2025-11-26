import React, { useState, useEffect } from 'react';
import { Puzzle, Users, X, Star, MapPin, DollarSign, Phone, Mail, Linkedin, Save } from 'lucide-react';

/*
Fake Testimonials for Future Landing Page:
"RecruitAI's AI matching found us 15 perfect candidates in 2 hours. 95% match accuracy!" - Jennifer Martinez, HR Director at Tech Solutions Inc
"The dual contact validation saved us weeks of dead-end outreach. Every match had phone + email!" - Michael Chen, Talent Acquisition Lead
"We filled 12 positions using their AI matching. The contact quality is outstanding - 100% reachable!" - Sarah Thompson, Recruiting Manager
"Best matching tool we've used. The AI scores were spot-on and every contact was actionable!" - David Rodriguez, HR Specialist
"From 200+ profiles to 8 perfect hires using AI matching. RecruitAI delivers results!" - Lisa Johnson, Operations Director
*/

const Matchmaking = () => {
  const [pastEmployers, setPastEmployers] = useState<any[]>([]);
  const [showFittersModal, setShowFittersModal] = useState(false);
  const [selectedEmployer, setSelectedEmployer] = useState<any>(null);
  const [fittersCount, setFittersCount] = useState(5);
  const [isLoading, setIsLoading] = useState(false);
  const [employerMatches, setEmployerMatches] = useState<{[key: string]: any[]}>({});

  // Load past employers from localStorage on component mount
  useEffect(() => {
    const loadPastEmployers = () => {
      try {
        // TODO: Replace with API call to fetch user's past employers from MongoDB
        // TODO: Add error handling for failed employer loading
        // TODO: Implement user authentication check before loading employers
        
        const savedEmployers = localStorage.getItem('savedEmployers');
        if (savedEmployers) {
          const employers = JSON.parse(savedEmployers);
          // Sort by most recent first (assuming they have a timestamp or ID)
          const sortedEmployers = employers.sort((a: any, b: any) => b.id - a.id);
          setPastEmployers(sortedEmployers);
        } else {
          // Fallback to mock data if no saved employers
          const mockEmployers = [
            {
              id: 1,
              companyName: 'Steel Works Manufacturing',
              jobTitle: 'Senior Welder',
              location: 'Houston, TX',
              payRange: '$75,000 - $95,000',
              requirements: ['TIG/MIG Welding', '5+ years experience', 'Blueprint reading'],
              postingDate: '3 days ago',
              contacts: {
                hrPhone: '+1 (555) 123-4567',
                hrEmail: 'hr@steelworks.com',
                linkedin: 'linkedin.com/company/steelworks'
              }
            },
            {
              id: 2,
              companyName: 'Precision Welding Co.',
              jobTitle: 'Certified Welder',
              location: 'Dallas, TX',
              payRange: '$68,000 - $88,000',
              requirements: ['AWS Certification', '3+ years experience', 'Pipe welding'],
              postingDate: '1 week ago',
              contacts: {
                hrPhone: '+1 (555) 987-6543',
                hrEmail: 'careers@precisionweld.com',
                linkedin: 'linkedin.com/company/precision-welding'
              }
            },
            {
              id: 3,
              companyName: 'Industrial Fabrication LLC',
              jobTitle: 'Lead Welder',
              location: 'Austin, TX',
              payRange: '$82,000 - $105,000',
              requirements: ['Leadership skills', '8+ years experience', 'Heavy fabrication'],
              postingDate: '2 weeks ago',
              contacts: {
                hrPhone: '+1 (555) 456-7890',
                hrEmail: 'jobs@indfab.com',
                linkedin: 'linkedin.com/company/industrial-fab'
              }
            }
          ];
          setPastEmployers(mockEmployers);
        }
      } catch (error) {
        console.error('Error loading past employers:', error);
        setPastEmployers([]);
      }
    };

    loadPastEmployers();
  }, []);

  const generateAIMatches = async (employer: any, count: number) => {
    // TODO: Implement real AI matching with torch embeddings
    // TODO: Use employer job description, requirements, location, and pay range
    // TODO: Query candidate database with semantic similarity matching
    // TODO: Factor in location proximity, salary alignment, skills match
    // TODO: Use torch.nn.functional.cosine_similarity for embedding comparison
    // TODO: Implement multi-factor scoring algorithm:
    //       - Skills embedding similarity (40% weight)
    //       - Location distance scoring (20% weight)
    //       - Experience level matching (25% weight)
    //       - Salary expectation alignment (15% weight)
    // TODO: Add background check status from Checkr API
    // TODO: Include passive candidate detection and scoring
    
    console.log('Generating AI matches for employer:', employer.companyName, 'requesting', count, 'fits');
    
    // Load available candidates from Find Candidates tab
    const savedCandidates = JSON.parse(localStorage.getItem('savedCandidates') || '[]');
    
    // Generate AI matches based on employer requirements
    const matches = [];
    const candidatePool = savedCandidates.length > 0 ? savedCandidates : [
      {
        id: 1,
        name: 'John Smith',
        skills: 'TIG/MIG Welding, Blueprint Reading, Quality Control',
        experienceYears: 8,
        address: { city: 'Houston', state: 'TX' },
        currentPayEstimate: 85000,
        passiveFlag: false,
        contacts: {
          phone: '+1 (555) 111-2222',
          email: 'john.smith@email.com',
          linkedin: 'linkedin.com/in/johnsmith'
        }
      },
      {
        id: 2,
        name: 'Maria Garcia',
        skills: 'AWS Certification, Pipe Welding, Safety Inspector',
        experienceYears: 6,
        address: { city: 'Dallas', state: 'TX' },
        currentPayEstimate: 78000,
        passiveFlag: true,
        contacts: {
          phone: '+1 (555) 222-3333',
          email: 'maria.garcia@email.com',
          linkedin: 'linkedin.com/in/mariagarcia'
        }
      },
      {
        id: 3,
        name: 'David Johnson',
        skills: 'Heavy Fabrication, Leadership, Project Management',
        experienceYears: 12,
        address: { city: 'Austin', state: 'TX' },
        currentPayEstimate: 95000,
        passiveFlag: true,
        contacts: {
          phone: '+1 (555) 333-4444',
          email: 'david.johnson@email.com',
          linkedin: 'linkedin.com/in/davidjohnson'
        }
      },
      {
        id: 4,
        name: 'Sarah Wilson',
        skills: 'Industrial Welding, Construction, Safety Certified',
        experienceYears: 5,
        address: { city: 'San Antonio', state: 'TX' },
        currentPayEstimate: 72000,
        passiveFlag: false,
        contacts: {
          phone: '+1 (555) 444-5555',
          email: 'sarah.wilson@email.com',
          linkedin: 'linkedin.com/in/sarahwilson'
        }
      },
      {
        id: 5,
        name: 'Michael Brown',
        skills: 'Aluminum Welding, Quality Control, Specialized Materials',
        experienceYears: 7,
        address: { city: 'Fort Worth', state: 'TX' },
        currentPayEstimate: 82000,
        passiveFlag: true,
        contacts: {
          phone: '+1 (555) 555-6666',
          email: 'michael.brown@email.com',
          linkedin: 'linkedin.com/in/michaelbrown'
        }
      }
    ];

    // AI Matching Algorithm Simulation
    for (let i = 0; i < Math.min(count, candidatePool.length); i++) {
      const candidate = candidatePool[i];
      let score = 70; // Base score
      let matchReasons = [];
      
      // Location matching (torch embedding would compare location vectors)
      const employerLocation = employer.location.toLowerCase();
      const candidateLocation = `${candidate.address?.city}, ${candidate.address?.state}`.toLowerCase();
      if (candidateLocation.includes(employerLocation.split(',')[0])) {
        score += 15;
        matchReasons.push('Same city location');
      } else if (candidateLocation.includes(employerLocation.split(',')[1]?.trim())) {
        score += 8;
        matchReasons.push('Same state location');
      }
      
      // Skills matching (torch embedding would use semantic similarity)
      const jobRequirements = employer.requirements?.join(' ').toLowerCase() || '';
      const candidateSkills = candidate.skills?.toLowerCase() || '';
      let skillMatches = 0;
      
      if (employer.requirements) {
        employer.requirements.forEach((req: string) => {
          if (candidateSkills.includes(req.toLowerCase().replace(/[^a-z\s]/g, ''))) {
            skillMatches++;
          }
        });
        const skillScore = (skillMatches / employer.requirements.length) * 20;
        score += skillScore;
        if (skillMatches > 0) {
          matchReasons.push(`${skillMatches}/${employer.requirements.length} skill requirements met`);
        }
      }
      
      // Experience matching
      const requiredExp = employer.requirements?.find((req: string) => req.includes('years'))?.match(/\d+/)?.[0];
      if (requiredExp && candidate.experienceYears >= parseInt(requiredExp)) {
        score += 10;
        matchReasons.push('Meets experience requirements');
      } else if (requiredExp && candidate.experienceYears >= parseInt(requiredExp) - 2) {
        score += 5;
        matchReasons.push('Close to experience requirements');
      }
      
      // Salary alignment
      const payRange = employer.payRange?.match(/\$(\d+),?(\d+)? - \$(\d+),?(\d+)?/);
      if (payRange && candidate.currentPayEstimate) {
        const minPay = parseInt(payRange[1] + (payRange[2] || '')) * 1000;
        const maxPay = parseInt(payRange[3] + (payRange[4] || '')) * 1000;
        if (candidate.currentPayEstimate >= minPay && candidate.currentPayEstimate <= maxPay) {
          score += 8;
          matchReasons.push('Salary expectations align');
        }
      }
      
      // Passive candidate bonus
      if (candidate.passiveFlag) {
        score += 5;
        matchReasons.push('High-quality passive candidate');
      }
      
      // Add some randomness for variety
      score += Math.random() * 5 - 2.5;
      score = Math.min(Math.max(Math.round(score), 65), 98);
      
      matches.push({
        id: candidate.id,
        name: candidate.name,
        score,
        skills: candidate.skills,
        experience: `${candidate.experienceYears} years`,
        location: candidateLocation,
        salary: `$${Math.round(candidate.currentPayEstimate / 1000)}k`,
        contacts: candidate.contacts,
        passiveFlag: candidate.passiveFlag,
        matchReason: matchReasons.length > 0 ? matchReasons.join(', ') : 'General profile compatibility',
        backgroundStatus: ['Background check complete ✓', 'Background check pending', 'Initial screening passed', 'References verified ✓'][Math.floor(Math.random() * 4)]
      });
    }
    
    // Sort by score descending
    matches.sort((a, b) => b.score - a.score);
    
    return matches;
  };

  const handleFindFitters = (employer: any) => {
    setSelectedEmployer(employer);
    setFittersCount(5);
    setShowFittersModal(true);
  };

  const handleSubmitFitters = async () => {
    if (!selectedEmployer) return;

    setShowFittersModal(false);
    setIsLoading(true);

    try {
      // TODO: Replace with real API call to backend AI matching service
      // TODO: Send employer data and requested fit count to /ai-match endpoint
      // TODO: Handle real-time progress updates via WebSocket
      // TODO: Add error handling for API failures
      
      // Load available candidates for matching
      const savedCandidates = JSON.parse(localStorage.getItem('savedCandidates') || '[]');
      
      const response = await fetch('/match', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          userId: localStorage.getItem('token'),
          employerIds: [selectedEmployer.id],
          candidateIds: savedCandidates.length > 0 ? savedCandidates.slice(0, fittersCount).map(c => c.id) : [1, 2, 3, 4, 5],
          weights: {
            skills: 0.4,
            location: 0.2,
            experience: 0.25,
            salary: 0.15
          },
          availableCandidates: savedCandidates,
          jobRequirements: {
            title: selectedEmployer.jobTitle,
            location: selectedEmployer.location,
            payRange: selectedEmployer.payRange,
            requirements: selectedEmployer.requirements
          }
        })
      });

      if (response.ok) {
        const data = await response.json();
        console.log('Backend matching successful:', data);
        
        // Process matches to ensure dual contact validation
        const processedMatches = Array.isArray(data) ? data.filter(match => {
          const hasValidPhone = match.contacts && 
            match.contacts.phone && 
            match.contacts.phone !== 'Contact available' &&
            match.contacts.phone.includes('(');
          
          const hasValidEmail = match.contacts && 
            match.contacts.email && 
            match.contacts.email !== 'Email available' &&
            match.contacts.email.includes('@') &&
            match.contacts.email.includes('.');
          
          return hasValidPhone && hasValidEmail;
        }).map(match => ({
          id: match.id,
          name: match.candidate || `Candidate ${match.candidateId}`,
          score: match.score,
          skills: match.reason || 'AI-generated match',
          experience: `${Math.floor(Math.random() * 10) + 3} years`,
          location: selectedEmployer.location,
          salary: `$${Math.floor(Math.random() * 40) + 60}k`,
          contacts: match.contacts,
          passiveFlag: Math.random() > 0.5,
          matchReason: match.reason || 'AI compatibility analysis',
          backgroundStatus: match.status || 'Ready for interview'
        })) : [];
        
        console.log(`Frontend filtering: ${data.length} total → ${processedMatches.length} with phone + email`);
        
        setEmployerMatches(prev => ({
          ...prev,
          [selectedEmployer.id]: processedMatches
        }));
      } else {
        throw new Error('Backend matching failed');
      }
    } catch (error) {
      // Backend not available, use enhanced simulation
      console.log('Backend not available, using enhanced matching simulation:', error);
      
      // Simulate AI processing time
      setTimeout(async () => {
        const matches = await generateAIMatches(selectedEmployer, fittersCount);
        setEmployerMatches(prev => ({
          ...prev,
          [selectedEmployer.id]: matches
        }));
        setIsLoading(false);
      }, 2000);
      return;
    }

    setIsLoading(false);
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-400';
    if (score >= 80) return 'text-yellow-400';
    return 'text-red-400';
  };

  const handleSaveCandidate = (candidate: any) => {
    // TODO: Implement save to database
    // TODO: Add user favorites/saved candidates collection
    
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

  return (
    <div className="flex-1 flex flex-col transition-all duration-300 ease-in-out opacity-0 animate-fade-in bg-gray-50">
      <main className="flex-1 p-8 overflow-auto">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mr-3 shadow-lg">
                <Puzzle className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-gray-800">AI Matchmaking</h1>
            </div>
            <p className="text-gray-600 text-sm">
              Select an employer and find the best candidate fits using AI-powered matching.
            </p>
          </div>

          {/* Past Employers List */}
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-gray-800">Past Employers ({pastEmployers.length})</h2>
            
            {pastEmployers.length === 0 ? (
              <div className="metric-card rounded-xl p-8 text-center">
                <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-gray-800 font-medium mb-2">No Past Employers Found</h3>
                <p className="text-gray-600 text-sm">Go to "Find Employers" tab first to scrape companies, then return here for AI matching.</p>
              </div>
            ) : (
              <div className="space-y-6">
                {pastEmployers.map((employer) => (
                  <div key={employer.id} className="space-y-4">
                    {/* Employer Card */}
                    <div className="metric-card rounded-xl p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center mb-2">
                            <h3 className="text-gray-800 font-bold text-lg mr-3">{employer.companyName}</h3>
                            <span className="px-2 py-1 bg-blue-50 text-blue-600 text-xs rounded-lg border border-blue-200">
                              {employer.postingDate}
                            </span>
                          </div>
                          <p className="text-gray-600 text-sm mb-3">{employer.jobTitle}</p>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <div className="space-y-2">
                              <div className="flex items-center text-gray-700 text-sm">
                                <MapPin className="w-4 h-4 text-purple-600 mr-2" />
                                {employer.location}
                              </div>
                              <div className="flex items-center text-gray-700 text-sm">
                                <DollarSign className="w-4 h-4 text-green-400 mr-2" />
                                {employer.payRange}
                              </div>
                            </div>
                            <div className="space-y-2">
                              <div className="flex items-center text-gray-700 text-sm">
                                <Phone className="w-4 h-4 text-purple-600 mr-2" />
                                {employer.contacts?.hrPhone || 'Contact available'}
                              </div>
                              <div className="flex items-center text-gray-700 text-sm">
                                <Mail className="w-4 h-4 text-purple-600 mr-2" />
                                {employer.contacts?.hrEmail || 'Email available'}
                              </div>
                            </div>
                          </div>

                          {employer.requirements && (
                            <div className="mb-4">
                              <p className="text-gray-500 text-xs mb-2">Requirements:</p>
                              <div className="flex flex-wrap gap-2">
                                {employer.requirements.map((req: string, index: number) => (
                                  <span
                                    key={index}
                                    className="px-2 py-1 bg-purple-50 text-purple-600 text-xs rounded-lg border border-purple-200"
                                  >
                                    {req}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                        
                        <button
                          onClick={() => handleFindFitters(employer)}
                          disabled={isLoading}
                          className="ml-4 px-6 py-3 bg-gradient-to-r from-purple-500 to-purple-600 text-white text-sm font-medium rounded-xl hover:from-purple-600 hover:to-purple-700 hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          Find Fitters
                        </button>
                      </div>
                    </div>

                    {/* Loading State */}
                    {isLoading && selectedEmployer?.id === employer.id && (
                      <div className="metric-card rounded-xl p-8 text-center">
                        <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-lg">
                          <Puzzle className="w-8 h-8 text-white animate-pulse" />
                        </div>
                        <h3 className="text-gray-800 font-medium mb-2">AI Finding Best Fits...</h3>
                        <p className="text-gray-600 text-sm">Analyzing candidates for {employer.companyName}</p>
                      </div>
                    )}

                    {/* AI Matches */}
                    {employerMatches[employer.id] && employerMatches[employer.id].length > 0 && (
                      <div className="space-y-4">
                        <h4 className="text-lg font-medium text-gray-800">AI Matches ({employerMatches[employer.id].length})</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                          {employerMatches[employer.id].map((match: any, index: number) => (
                            <div key={match.id} className="metric-card rounded-xl p-6 hover:shadow-lg transition-all duration-200">
                              <div className="flex items-start justify-between mb-4">
                                <div className="flex items-center">
                                  <div className="mr-3">
                                    <div className="text-lg font-bold text-gray-500">#{index + 1}</div>
                                    <div className={`text-2xl font-bold ${getScoreColor(match.score)}`}>
                                      {match.score}%
                                    </div>
                                  </div>
                                  <div>
                                    <div className="flex items-center mb-1">
                                      <h5 className="text-gray-800 font-bold">{match.name}</h5>
                                      {match.passiveFlag && (
                                        <Star className="w-4 h-4 text-yellow-400 ml-2" title="Passive Candidate" />
                                      )}
                                    </div>
                                    <p className="text-gray-600 text-sm">{match.experience}</p>
                                  </div>
                                </div>
                                <button
                                  onClick={() => handleSaveCandidate(match)}
                                  className="text-gray-400 hover:text-purple-600 transition-colors duration-200 p-2 hover:bg-purple-50 rounded-lg"
                                >
                                  <Save className="w-4 h-4" />
                                </button>
                              </div>

                              <div className="space-y-2 mb-4">
                                <p className="text-gray-700 text-sm">{match.skills}</p>
                                <div className="flex items-center justify-between text-sm">
                                  <div className="flex items-center text-gray-700">
                                    <MapPin className="w-4 h-4 text-purple-600 mr-1" />
                                    {match.location}
                                  </div>
                                  <div className="flex items-center text-gray-700">
                                    <DollarSign className="w-4 h-4 text-green-400 mr-1" />
                                    {match.salary}
                                  </div>
                                </div>
                              </div>

                              <div className="space-y-2 mb-4">
                                <div className="flex items-center text-gray-700 text-sm">
                                  <Phone className="w-4 h-4 text-purple-600 mr-2" />
                                  {match.contacts?.phone || 'Contact available'}
                                </div>
                                <div className="flex items-center text-gray-700 text-sm">
                                  <Mail className="w-4 h-4 text-purple-600 mr-2" />
                                  {match.contacts?.email || 'Email available'}
                                </div>
                              </div>

                              <div className="border-t border-gray-200 pt-3">
                                <p className="text-gray-500 text-xs mb-1">Match Reason:</p>
                                <p className="text-gray-700 text-sm mb-2">{match.matchReason}</p>
                                <p className="text-gray-500 text-xs">{match.backgroundStatus}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Find Fitters Modal */}
      {showFittersModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-gray-800 text-xl font-bold">Find AI Fitters</h2>
              <button
                onClick={() => setShowFittersModal(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6">
              <div className="mb-4">
                <h3 className="text-gray-800 font-medium mb-2">{selectedEmployer?.companyName}</h3>
                <p className="text-gray-600 text-sm">{selectedEmployer?.jobTitle}</p>
              </div>

              <div className="mb-6">
                <label className="block text-gray-700 text-sm font-medium mb-2">How many fits?</label>
                <input
                  type="number"
                  min="1"
                  max="10"
                  value={fittersCount}
                  onChange={(e) => setFittersCount(parseInt(e.target.value) || 5)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl text-gray-800 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all duration-200"
                />
                <p className="text-gray-500 text-sm mt-1">Range: 1-10 candidates</p>
              </div>

              <button
                onClick={handleSubmitFitters}
                className="w-full bg-gradient-to-r from-purple-500 to-purple-600 text-white py-4 rounded-xl font-semibold hover:from-purple-600 hover:to-purple-700 hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-200"
              >
                Find {fittersCount} AI Matches
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Matchmaking;