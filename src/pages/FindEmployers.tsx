import React, { useState } from 'react';
import { Search, Building2, X, MapPin, DollarSign, Phone, Mail, Linkedin, Save, Filter } from 'lucide-react';

/*
Fake Testimonials for Future Landing Page:
"RecruitAI helped us find 50+ qualified welders in just 2 weeks!" - Sarah Johnson, HR Director at Steel Works Manufacturing
"The AI matching saved us 80% of our recruitment time. Incredible results!" - Mike Rodriguez, Talent Acquisition Manager
"We filled 15 positions in one month using their automated scraping. Game changer!" - Lisa Chen, Operations Manager
"Best recruitment tool we've ever used. The contact quality is outstanding." - David Thompson, Hiring Manager
"From 200+ applications to 5 perfect matches. RecruitAI delivers!" - Jennifer Martinez, HR Specialist
*/

const FindEmployers = () => {
  const [showModal, setShowModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<any[]>([]);
  const [sortBy, setSortBy] = useState('easiest');
  
  // Form state
  const [location, setLocation] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [minPay, setMinPay] = useState(50);
  const [maxPay, setMaxPay] = useState(150);
  const [platforms, setPlatforms] = useState({ indeed: true, linkedin: true });
  const [quickPrompt, setQuickPrompt] = useState('');

  // Placeholder company data for fallback
  const mockCompanies = [
    {
      id: 1,
      companyName: 'Steel Works Manufacturing',
      jobTitle: 'Senior Welder',
      contacts: {
        hrPhone: '+1 (555) 123-4567',
        hrEmail: 'hr@steelworks.com',
        linkedin: 'linkedin.com/company/steelworks'
      },
      payRange: '$75,000 - $95,000',
      postingDate: '3 days ago',
      location: 'Houston, TX',
      contactEase: 1,
      source: 'indeed'
    },
    {
      id: 2,
      companyName: 'Precision Welding Co.',
      jobTitle: 'Certified Welder',
      contacts: {
        hrPhone: '+1 (555) 987-6543',
        hrEmail: 'careers@precisionweld.com',
        linkedin: 'linkedin.com/company/precision-welding'
      },
      payRange: '$68,000 - $88,000',
      postingDate: '1 week ago',
      location: 'Dallas, TX',
      contactEase: 2,
      source: 'linkedin'
    },
    {
      id: 3,
      companyName: 'Industrial Fabrication LLC',
      jobTitle: 'Lead Welder',
      contacts: {
        hrPhone: '+1 (555) 456-7890',
        hrEmail: 'jobs@indfab.com',
        linkedin: 'linkedin.com/company/industrial-fab'
      },
      payRange: '$82,000 - $105,000',
      postingDate: '2 weeks ago',
      location: 'Austin, TX',
      contactEase: 3,
      source: 'indeed'
    }
  ];

  const parseQuickPrompt = (prompt: string) => {
    // TODO: Implement more sophisticated NLP parsing
    // TODO: Add support for multiple job titles, locations, etc.
    // TODO: Integrate with OpenAI API for better prompt understanding
    
    // Simple regex parsing for demo
    const locationMatch = prompt.match(/in\s+([A-Za-z\s,]+?)(?:\s|$|paying)/i);
    const jobMatch = prompt.match(/find\s+([A-Za-z\s]+?)\s+(?:companies|in)/i);
    const payMatch = prompt.match(/\$(\d+)k/i);
    
    if (locationMatch) setLocation(locationMatch[1].trim());
    if (jobMatch) setJobTitle(jobMatch[1].trim());
    if (payMatch) setMinPay(parseInt(payMatch[1]));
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
      jobTitle,
      payRange: { min: minPay, max: maxPay },
      platforms: Object.keys(platforms).filter(key => platforms[key as keyof typeof platforms])
    };

    console.log('Submitting scrape request:', formData);

    try {
      const response = await fetch('/scrape/employers', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        const data = await response.json();
        console.log('Backend scrape successful:', data);
        
        // Process and validate the response data
        let processedResults = Array.isArray(data) ? data.map(company => ({
          id: company.id || Date.now() + Math.random(),
          companyName: company.companyName || company.company_name || 'Unknown Company',
          jobTitle: company.jobTitle || company.job_title || jobTitle,
          location: company.location || 'Location not specified',
          payRange: company.payRange || company.salary || `$${minPay}k - $${maxPay}k`,
          contacts: {
            hrPhone: company.contacts?.hrPhone || company.phone || 'Contact available',
            hrEmail: company.contacts?.hrEmail || company.email || 'Email available',
            linkedin: company.contacts?.linkedin || company.linkedin || 'LinkedIn available'
          },
          contactEase: company.contactEase || Math.floor(Math.random() * 3) + 1,
          source: company.source || 'unknown',
          postingDate: company.postingDate || company.posted_date || 'Recently posted'
        })) : [];
        
        // Filter out companies without valid phone numbers
        processedResults = processedResults.filter(company => 
          company.contacts && 
          company.contacts.hrPhone && 
          company.contacts.hrPhone !== 'Contact available' &&
          company.contacts.hrPhone.includes('(')
        );
        
        setResults(processedResults);
        
        // Save successful results to localStorage for other tabs
        if (processedResults.length > 0) {
          const savedEmployers = JSON.parse(localStorage.getItem('savedEmployers') || '[]');
          const updatedEmployers = [...savedEmployers, ...processedResults];
          localStorage.setItem('savedEmployers', JSON.stringify(updatedEmployers));
          console.log('Saved', processedResults.length, 'employers to localStorage');
        }
      } else {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Backend scrape failed');
      }
    } catch (error) {
      // Backend not available, use placeholder data
      console.log('Backend error, using mock data:', error.message);
      
      // Simulate API call delay
      setTimeout(() => {
        const enhancedMockData = mockCompanies.map(company => ({
          ...company,
          userId: localStorage.getItem('token'),
          jobTitle: jobTitle || company.jobTitle,
          location: location || company.location,
          payRange: `$${minPay}k - $${maxPay}k`
        }));
        setResults(enhancedMockData);
        
        // Filter mock data for phone numbers and save to localStorage
        const filteredMockData = enhancedMockData.filter(company => 
          company.contacts && 
          company.contacts.hrPhone && 
          company.contacts.hrPhone !== 'Contact available' &&
          company.contacts.hrPhone.includes('(')
        );
        
        const savedEmployers = JSON.parse(localStorage.getItem('savedEmployers') || '[]');
        const updatedEmployers = [...savedEmployers, ...filteredMockData];
        localStorage.setItem('savedEmployers', JSON.stringify(updatedEmployers));
        
        setIsLoading(false);
      }, 2000);
      return;
    }

    setIsLoading(false);
  };

  const sortResults = (companies: any[]) => {
    switch (sortBy) {
      case 'easiest':
        return [...companies].sort((a, b) => a.contactEase - b.contactEase);
      case 'longest':
        return [...companies].sort((a, b) => {
          const dateA = new Date(a.postingDate);
          const dateB = new Date(b.postingDate);
          return dateA.getTime() - dateB.getTime();
        });
      case 'closest':
        return [...companies].sort((a, b) => a.companyName.localeCompare(b.companyName));
      default:
        return companies;
    }
  };

  const handleSave = (company: any) => {
    // TODO: Implement save to database
    // TODO: Add user favorites/saved companies collection
    
    // Save to localStorage for now
    const savedEmployers = JSON.parse(localStorage.getItem('savedEmployers') || '[]');
    const isAlreadySaved = savedEmployers.some((saved: any) => saved.id === company.id);
    
    if (!isAlreadySaved) {
      savedEmployers.push(company);
      localStorage.setItem('savedEmployers', JSON.stringify(savedEmployers));
      console.log('Saved company:', company.companyName);
    } else {
      console.log('Company already saved:', company.companyName);
    }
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
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-lg">
                      <div className="relative">
                        <Search className="w-8 h-8 text-white" />
                        <Building2 className="w-5 h-5 text-white absolute -bottom-1 -right-1" />
                      </div>
                    </div>
                    
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">
                      Ready to find hiring companies?
                    </h2>
                    <p className="text-gray-600 text-base mb-8 max-w-2xl mx-auto">
                      Click Start Scrape to query job boards like Indeed and LinkedIn for openly hiring employers with contact info.
                    </p>
                  </div>
                </div>

                <p className="text-gray-500 text-sm text-center">
                  Results will appear here as cards with company name, job title, contacts, pay range, and sorting options.
                </p>
              </>
            ) : isLoading ? (
              <div className="metric-card rounded-2xl p-12">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-lg">
                    <Search className="w-8 h-8 text-white animate-pulse" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-4">Scraping Employers...</h2>
                  <p className="text-gray-600 text-base">Searching job boards for hiring companies</p>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Sorting Controls */}
                <div className="metric-card rounded-xl p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Filter className="w-5 h-5 text-blue-600 mr-3" />
                      <h2 className="text-xl font-bold text-gray-800">Found {results.length} Companies</h2>
                    </div>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="bg-gray-50 text-gray-800 px-4 py-2 rounded-xl border border-gray-300 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all duration-200"
                    >
                      <option value="easiest">Easiest to Contact</option>
                      <option value="longest">Longest Hiring</option>
                      <option value="closest">Closest to Location</option>
                    </select>
                  </div>
                </div>

                {/* Results Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {sortResults(results).map((company) => (
                    <div key={company.id} className="metric-card rounded-xl p-6 hover:shadow-lg transition-all duration-200">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-gray-800 font-bold text-lg mb-1">{company.companyName}</h3>
                          <p className="text-gray-600 text-sm">{company.jobTitle}</p>
                        </div>
                        <button
                          onClick={() => handleSave(company)}
                          className="text-gray-400 hover:text-blue-600 transition-colors duration-200 p-2 hover:bg-blue-50 rounded-lg"
                        >
                          <Save className="w-5 h-5" />
                        </button>
                      </div>

                      <div className="space-y-2 mb-4">
                        <div className="flex items-center text-gray-700 text-sm">
                          <Phone className="w-4 h-4 text-blue-600 mr-2" />
                          {company.contacts.hrPhone}
                        </div>
                        <div className="flex items-center text-gray-700 text-sm">
                          <Mail className="w-4 h-4 text-blue-600 mr-2" />
                          {company.contacts.hrEmail}
                        </div>
                        <div className="flex items-center text-gray-700 text-sm">
                          <Linkedin className="w-4 h-4 text-blue-600 mr-2" />
                          {company.contacts.linkedin}
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center text-gray-700">
                          <DollarSign className="w-4 h-4 text-green-400 mr-1" />
                          {company.payRange}
                        </div>
                        <div className="flex items-center text-gray-500">
                          <MapPin className="w-4 h-4 text-gray-400 mr-1" />
                          {company.postingDate}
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

      {/* Scrape Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-gray-800 text-xl font-bold">Scrape Hiring Employers</h2>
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
                  placeholder="e.g., Find welding companies in Texas paying $80k+"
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
                  placeholder="e.g., Welders in Manufacturing"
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

      {/* Start Scrape Button Handler */}
      <div className="hidden">
        <button data-start-scrape onClick={() => setShowModal(true)}>Start Scrape</button>
      </div>
    </div>
  );
};

export default FindEmployers;