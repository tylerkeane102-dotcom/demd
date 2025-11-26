import React, { useState, useEffect } from 'react';
import { Settings as SettingsIcon } from 'lucide-react';

const Settings = () => {
  // Default preferences state
  const [defaultPayMin, setDefaultPayMin] = useState(50);
  const [defaultPayMax, setDefaultPayMax] = useState(150);
  const [defaultPlatforms, setDefaultPlatforms] = useState({ indeed: true, linkedin: true });
  const [defaultLocation, setDefaultLocation] = useState('');
  const [autoSave, setAutoSave] = useState(true);
  
  // Account state
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');

  // Usage state (placeholder data)
  const [usageLimit] = useState(200);
  const [usageUsed] = useState(100);

  // Load preferences from localStorage on component mount
  useEffect(() => {
    // TODO: Replace with API call to fetch user preferences from MongoDB
    // TODO: Add error handling for failed preference loading
    // TODO: Implement user authentication check before loading prefs
    
    const savedPrefs = localStorage.getItem('recruitmentPrefs');
    if (savedPrefs) {
      const prefs = JSON.parse(savedPrefs);
      setDefaultPayMin(prefs.defaultPayMin || 50);
      setDefaultPayMax(prefs.defaultPayMax || 150);
      setDefaultPlatforms(prefs.defaultPlatforms || { indeed: true, linkedin: true });
      setDefaultLocation(prefs.defaultLocation || '');
      setAutoSave(prefs.autoSave !== undefined ? prefs.autoSave : true);
    }
  }, []);

  // Save preferences to localStorage
  const savePreferences = () => {
    // TODO: Replace with API call to save user preferences to MongoDB
    // TODO: Add success/error notifications
    // TODO: Implement user authentication for secure preference saving
    
    const prefs = {
      defaultPayMin,
      defaultPayMax,
      defaultPlatforms,
      defaultLocation,
      autoSave,
      lastUpdated: new Date().toISOString()
    };
    
    localStorage.setItem('recruitmentPrefs', JSON.stringify(prefs));
    console.log('Preferences saved:', prefs);
  };

  // Auto-save preferences when they change
  useEffect(() => {
    if (autoSave) {
      savePreferences();
    }
  }, [defaultPayMin, defaultPayMax, defaultPlatforms, defaultLocation, autoSave]);

  const handlePasswordChange = () => {
    // TODO: Implement real password change with backend API
    // TODO: Add password strength validation
    // TODO: Hash passwords before sending to backend
    // TODO: Add email confirmation for password changes
    
    setPasswordError('');
    
    if (!oldPassword || !newPassword || !confirmPassword) {
      setPasswordError('All password fields are required');
      return;
    }
    
    if (newPassword !== confirmPassword) {
      setPasswordError('New passwords do not match');
      return;
    }
    
    if (newPassword.length < 8) {
      setPasswordError('New password must be at least 8 characters');
      return;
    }
    
    console.log('Password change requested:', { oldPassword, newPassword });
    
    // Clear form on success
    setOldPassword('');
    setNewPassword('');
    setConfirmPassword('');
    
    // TODO: Show success message
    console.log('Password changed successfully');
  };

  const usagePercentage = (usageUsed / usageLimit) * 100;

  return (
    <div className="flex-1 flex flex-col transition-all duration-300 ease-in-out opacity-0 animate-fade-in bg-gray-50">
      <main className="flex-1 p-8 overflow-auto">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-gray-500 to-gray-600 rounded-xl flex items-center justify-center mr-3 shadow-lg">
                <SettingsIcon className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-gray-800">Settings</h1>
            </div>
            <p className="text-gray-600 text-sm">
              Manage your preferences, account settings, and usage limits.
            </p>
          </div>

          {/* Settings Sections */}
          <div className="space-y-8">
            {/* Defaults Section */}
            <div className="metric-card rounded-xl p-8">
              <h2 className="text-xl font-bold text-gray-800 mb-6">Defaults</h2>
              
              <div className="space-y-6">
                {/* Default Location */}
                <div>
                  <label className="block text-gray-700 text-sm font-medium mb-2">Default Location</label>
                  <input
                    type="text"
                    value={defaultLocation}
                    onChange={(e) => setDefaultLocation(e.target.value)}
                    placeholder="e.g., Texas"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl text-gray-800 placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all duration-200"
                  />
                </div>

                {/* Default Pay Range */}
                <div>
                  <label className="block text-gray-700 text-sm font-medium mb-2">Default Pay Range</label>
                  <div className="flex items-center space-x-4">
                    <div className="flex-1">
                      <input
                        type="range"
                        min="0"
                        max="300"
                        value={defaultPayMin}
                        onChange={(e) => setDefaultPayMin(parseInt(e.target.value))}
                        className="w-full accent-blue-500"
                      />
                      <div className="text-gray-700 text-sm mt-1 font-medium">${defaultPayMin}k</div>
                    </div>
                    <span className="text-gray-600">to</span>
                    <div className="flex-1">
                      <input
                        type="range"
                        min="0"
                        max="300"
                        value={defaultPayMax}
                        onChange={(e) => setDefaultPayMax(parseInt(e.target.value))}
                        className="w-full accent-blue-500"
                      />
                      <div className="text-gray-700 text-sm mt-1 font-medium">${defaultPayMax}k</div>
                    </div>
                  </div>
                </div>

                {/* Default Platforms */}
                <div>
                  <label className="block text-gray-700 text-sm font-medium mb-2">Default Platforms</label>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={defaultPlatforms.indeed}
                        onChange={(e) => setDefaultPlatforms({...defaultPlatforms, indeed: e.target.checked})}
                        className="mr-3 accent-blue-500 w-4 h-4"
                      />
                      <span className="text-gray-700">Indeed</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={defaultPlatforms.linkedin}
                        onChange={(e) => setDefaultPlatforms({...defaultPlatforms, linkedin: e.target.checked})}
                        className="mr-3 accent-blue-500 w-4 h-4"
                      />
                      <span className="text-gray-700">LinkedIn</span>
                    </label>
                  </div>
                </div>

                {/* Auto-save Toggle */}
                <div>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={autoSave}
                      onChange={(e) => setAutoSave(e.target.checked)}
                      className="mr-3 accent-blue-500 w-4 h-4"
                    />
                    <span className="text-gray-700">Auto-save preferences</span>
                  </label>
                </div>

                {/* Manual Save Button */}
                {!autoSave && (
                  <button
                    onClick={savePreferences}
                    className="px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white text-sm font-medium rounded-xl hover:from-blue-600 hover:to-blue-700 hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-200"
                  >
                    Save Preferences
                  </button>
                )}
              </div>
            </div>

            {/* Account Section */}
            <div className="metric-card rounded-xl p-8">
              <h2 className="text-xl font-bold text-gray-800 mb-6">Account</h2>
              
              <div className="space-y-4">
                <h3 className="text-lg font-medium text-gray-800">Change Password</h3>
                
                {passwordError && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm">
                    {passwordError}
                  </div>
                )}
                
                <div>
                  <label className="block text-gray-700 text-sm font-medium mb-2">Current Password</label>
                  <input
                    type="password"
                    value={oldPassword}
                    onChange={(e) => setOldPassword(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl text-gray-800 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all duration-200"
                  />
                </div>
                
                <div>
                  <label className="block text-gray-700 text-sm font-medium mb-2">New Password</label>
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl text-gray-800 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all duration-200"
                  />
                </div>
                
                <div>
                  <label className="block text-gray-700 text-sm font-medium mb-2">Confirm New Password</label>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl text-gray-800 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all duration-200"
                  />
                </div>
                
                <button
                  onClick={handlePasswordChange}
                  className="px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white text-sm font-medium rounded-xl hover:from-blue-600 hover:to-blue-700 hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-200"
                >
                  Save Password
                </button>
              </div>
            </div>

            {/* Usage Section */}
            <div className="metric-card rounded-xl p-8">
              <h2 className="text-xl font-bold text-gray-800 mb-6">Usage</h2>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Your scrape limit:</span>
                  <span className="text-gray-800 font-medium">{usageUsed}/{usageLimit} per month</span>
                </div>
                
                {/* Usage Progress Bar */}
                <div className="w-full bg-gray-200 rounded-full h-4">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-blue-600 h-4 rounded-full transition-all duration-500 ease-out"
                    style={{ width: `${usagePercentage}%` }}
                  ></div>
                </div>
                
                <div className="text-gray-600 text-sm">
                  {usagePercentage.toFixed(1)}% of monthly limit used
                </div>
                
                {/* TODO: Add upgrade plan button for premium users */}
                {usagePercentage > 80 && (
                  <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-xl text-yellow-600 text-sm">
                    You're approaching your monthly limit. Consider upgrading your plan.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Settings;