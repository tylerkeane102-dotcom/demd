import React from 'react';
import { useLocation } from 'react-router-dom';
import { User } from 'lucide-react';

const Header = () => {
  const location = useLocation();

  const getButtonText = () => {
    switch (location.pathname) {
      case '/find-employers':
        return 'Start Scrape';
      case '/find-candidates':
        return 'Start Candidate Scrape';
      case '/matchmaking':
        return 'Start Matching';
      case '/settings':
        return null; // No button for settings page
      case '/admin':
        return null; // No button for admin page
      default:
        return null;
    }
  };

  const handleButtonClick = () => {
    // Trigger modal for Find Employers page
    if (location.pathname === '/find-employers') {
      const startScrapeButton = document.querySelector('[data-start-scrape]') as HTMLButtonElement;
      if (startScrapeButton) {
        startScrapeButton.click();
      }
    }
    // Trigger modal for Find Candidates page
    if (location.pathname === '/find-candidates') {
      const startCandidateScrapeButton = document.querySelector('[data-start-candidate-scrape]') as HTMLButtonElement;
      if (startCandidateScrapeButton) {
        startCandidateScrapeButton.click();
      }
    }
    // Trigger modal for Matchmaking page
    if (location.pathname === '/matchmaking') {
      const startMatchingButton = document.querySelector('[data-start-matching]') as HTMLButtonElement;
      if (startMatchingButton) {
        startMatchingButton.click();
      }
    }
    // TODO: Add real-time progress tracking
    console.log(`Button clicked for ${location.pathname}`);
  };

  const buttonText = getButtonText();

  return (
    <header className="bg-white border-b border-gray-200 px-8 py-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Recruitment Dashboard</h1>
          <p className="text-sm text-gray-600 mt-1">
            Automate finding employers, candidates, and matches with AI-powered tools.
          </p>
        </div>
        <div className="flex items-center space-x-4">
          {buttonText && (
            <button 
              onClick={handleButtonClick}
              className="px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white text-base font-medium rounded-xl hover:from-blue-600 hover:to-blue-700 hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-200"
            >
              {buttonText}
            </button>
          )}
          <div className="w-10 h-10 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center hover:from-gray-200 hover:to-gray-300 transition-all duration-200 cursor-pointer shadow-sm border border-gray-300">
            <User className="w-5 h-5 text-gray-600" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;