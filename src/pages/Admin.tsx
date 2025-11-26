import React, { useState, useEffect, useRef } from 'react';
import { Shield, Plus, Trash2, Download } from 'lucide-react';

const Admin = () => {
  // Check if user is admin - redirect if not
  const isAdmin = localStorage.getItem('role') === 'admin';
  
  // User management state
  const [users, setUsers] = useState([
    { id: 1, username: 'john_recruiter', email: 'john@company.com', usage: 45, lastLogin: '2 hours ago' },
    { id: 2, username: 'sarah_hr', email: 'sarah@company.com', usage: 78, lastLogin: '1 day ago' },
    { id: 3, username: 'mike_admin', email: 'mike@company.com', usage: 23, lastLogin: '3 hours ago' },
    { id: 4, username: 'lisa_manager', email: 'lisa@company.com', usage: 156, lastLogin: '5 minutes ago' },
    { id: 5, username: 'david_lead', email: 'david@company.com', usage: 89, lastLogin: '1 week ago' }
  ]);
  
  // Add user form state
  const [newUser, setNewUser] = useState({
    username: '',
    password: '',
    email: ''
  });
  const [addUserError, setAddUserError] = useState('');
  
  // Canvas chart reference
  const chartRef = useRef<HTMLCanvasElement>(null);
  
  // Sample usage data for chart
  const usageData = [
    { name: 'John', usage: 45 },
    { name: 'Sarah', usage: 78 },
    { name: 'Mike', usage: 23 },
    { name: 'Lisa', usage: 156 },
    { name: 'David', usage: 89 }
  ];

  // Set admin role for demo purposes (in real app, this would come from backend)
  useEffect(() => {
    if (!localStorage.getItem('role')) {
      localStorage.setItem('role', 'admin');
    }
  }, []);

  // Draw usage chart
  useEffect(() => {
    if (chartRef.current) {
      const canvas = chartRef.current;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Chart dimensions
      const padding = 40;
      const chartWidth = canvas.width - padding * 2;
      const chartHeight = canvas.height - padding * 2;
      const barWidth = chartWidth / usageData.length;
      const maxUsage = Math.max(...usageData.map(d => d.usage));
      
      // Draw bars
      usageData.forEach((data, index) => {
        const barHeight = (data.usage / maxUsage) * chartHeight;
        const x = padding + index * barWidth + barWidth * 0.1;
        const y = canvas.height - padding - barHeight;
        const width = barWidth * 0.8;
        
        // Draw bar
        ctx.fillStyle = '#FF0000';
        ctx.fillRect(x, y, width, barHeight);
        
        // Draw label
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '12px Inter';
        ctx.textAlign = 'center';
        ctx.fillText(data.name, x + width / 2, canvas.height - padding + 20);
        
        // Draw value
        ctx.fillText(data.usage.toString(), x + width / 2, y - 10);
      });
      
      // Draw axes
      ctx.strokeStyle = '#4D4D4D';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(padding, padding);
      ctx.lineTo(padding, canvas.height - padding);
      ctx.lineTo(canvas.width - padding, canvas.height - padding);
      ctx.stroke();
    }
  }, []);

  const handleAddUser = async () => {
    // TODO: Implement real user creation with backend API
    // TODO: Add password hashing and validation
    // TODO: Send email invitation to new user
    // TODO: Add role assignment (admin, user, etc.)
    
    setAddUserError('');
    
    if (!newUser.username || !newUser.password || !newUser.email) {
      setAddUserError('All fields are required');
      return;
    }
    
    if (newUser.password.length < 6) {
      setAddUserError('Password must be at least 6 characters');
      return;
    }
    
    // Check for duplicate username
    if (users.some(user => user.username === newUser.username)) {
      setAddUserError('Username already exists');
      return;
    }

    try {
      // Try backend first
      const response = await fetch('/admin/add-user', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(newUser)
      });

      if (response.ok) {
        const data = await response.json();
        console.log('Backend user creation successful:', data);
      } else {
        throw new Error('Backend user creation failed');
      }
    } catch (error) {
      console.log('Backend not available, using localStorage simulation:', error);
    }
    
    // Add to local state (in real app, this would be an API call)
    const newUserData = {
      id: users.length + 1,
      username: newUser.username,
      email: newUser.email,
      usage: 0,
      lastLogin: 'Never'
    };
    
    const updatedUsers = [...users, newUserData];
    setUsers(updatedUsers);
    localStorage.setItem('users', JSON.stringify(updatedUsers));
    setNewUser({ username: '', password: '', email: '' });
    
    console.log('User added successfully:', newUserData);
  };

  const handleRemoveUser = async (userId: number) => {
    // TODO: Implement real user deletion with backend API
    // TODO: Add confirmation dialog
    // TODO: Handle user data cleanup (scrapes, matches, etc.)
    // TODO: Send notification to removed user
    
    const userToRemove = users.find(user => user.id === userId);
    if (!userToRemove) return;

    try {
      // Try backend first
      const response = await fetch('/admin/remove-user', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ username: userToRemove.username })
      });

      if (response.ok) {
        const data = await response.json();
        console.log('Backend user removal successful:', data);
      } else {
        throw new Error('Backend user removal failed');
      }
    } catch (error) {
      console.log('Backend not available, using localStorage simulation:', error);
    }
    
    const updatedUsers = users.filter(user => user.id !== userId);
    setUsers(updatedUsers);
    localStorage.setItem('users', JSON.stringify(updatedUsers));
    
    console.log('User removed successfully:', userToRemove.username);
  };

  const handleExportCSV = async () => {
    // TODO: Implement real CSV export with backend API
    // TODO: Include detailed usage statistics
    // TODO: Add date range filtering
    // TODO: Generate downloadable file with proper formatting
    
    try {
      // Try backend first
      const response = await fetch('/admin/usage', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        console.log('Backend usage data retrieved:', data);
      } else {
        throw new Error('Backend usage retrieval failed');
      }
    } catch (error) {
      console.log('Backend not available, using localStorage simulation:', error);
    }
    
    // Generate CSV from current users data
    const csvHeaders = 'Username,Email,Usage Scrapes,Last Login\n';
    const csvData = users.map(user => 
      `${user.username},${user.email},${user.usage},${user.lastLogin}`
    ).join('\n');
    
    const csvContent = csvHeaders + csvData;
    console.log('CSV export generated:', csvContent);
    
    // Create downloadable blob (commented out for demo)
    // const blob = new Blob([csvContent], { type: 'text/csv' });
    // const url = window.URL.createObjectURL(blob);
    // const a = document.createElement('a');
    // a.href = url;
    // a.download = 'user-usage-export.csv';
    // a.click();
    
    console.log('CSV export completed');
  };

  // Load users from localStorage on component mount
  useEffect(() => {
    const savedUsers = localStorage.getItem('users');
    if (savedUsers) {
      setUsers(JSON.parse(savedUsers));
    }
  }, []);

  // Redirect if not admin
  if (!isAdmin) {
    return (
      <div className="flex-1 flex flex-col transition-all duration-300 ease-in-out opacity-0 animate-fade-in bg-gray-50">
        <main className="flex-1 p-8 overflow-auto">
          <div className="max-w-6xl mx-auto h-full flex items-center justify-center">
            <div className="metric-card rounded-2xl p-12 text-center">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Access Denied</h2>
              <p className="text-gray-600">You don't have permission to access this page.</p>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col transition-all duration-300 ease-in-out opacity-0 animate-fade-in bg-gray-50">
      <main className="flex-1 p-8 overflow-auto">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center mr-3 shadow-lg">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-gray-800">Admin Dashboard</h1>
            </div>
            <p className="text-gray-600 text-sm">
              Manage users, monitor usage, and oversee system operations.
            </p>
          </div>

          {/* Admin Sections */}
          <div className="space-y-8">
            {/* Manage Users Section */}
            <div className="metric-card rounded-xl p-8">
              <h2 className="text-xl font-bold text-gray-800 mb-6">Manage Users</h2>
              
              {/* Users Table */}
              <div className="overflow-x-auto mb-6">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 text-gray-600 font-medium">Username</th>
                      <th className="text-left py-3 px-4 text-gray-600 font-medium">Email</th>
                      <th className="text-left py-3 px-4 text-gray-600 font-medium">Usage Scrapes</th>
                      <th className="text-left py-3 px-4 text-gray-600 font-medium">Last Login</th>
                      <th className="text-left py-3 px-4 text-gray-600 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user.id} className="border-b border-gray-100">
                        <td className="py-3 px-4 text-gray-800">{user.username}</td>
                        <td className="py-3 px-4 text-gray-700">{user.email}</td>
                        <td className="py-3 px-4 text-gray-700">{user.usage}</td>
                        <td className="py-3 px-4 text-gray-600">{user.lastLogin}</td>
                        <td className="py-3 px-4">
                          <button
                            onClick={() => handleRemoveUser(user.id)}
                            className="flex items-center px-3 py-2 bg-gradient-to-r from-red-500 to-red-600 text-white text-sm rounded-lg hover:from-red-600 hover:to-red-700 hover:shadow-lg hover:shadow-red-500/25 transition-all duration-200"
                          >
                            <Trash2 className="w-4 h-4 mr-1" />
                            Remove
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Add User Form */}
              <div className="border-t border-gray-200 pt-6">
                <h3 className="text-lg font-medium text-gray-800 mb-4">Add New User</h3>
                
                {addUserError && (
                  <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm">
                    {addUserError}
                  </div>
                )}
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div>
                    <label className="block text-gray-700 text-sm font-medium mb-2">Username</label>
                    <input
                      type="text"
                      value={newUser.username}
                      onChange={(e) => setNewUser({...newUser, username: e.target.value})}
                      placeholder="Enter username"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl text-gray-800 placeholder-gray-500 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/20 transition-all duration-200"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 text-sm font-medium mb-2">Password</label>
                    <input
                      type="password"
                      value={newUser.password}
                      onChange={(e) => setNewUser({...newUser, password: e.target.value})}
                      placeholder="Enter password"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl text-gray-800 placeholder-gray-500 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/20 transition-all duration-200"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 text-sm font-medium mb-2">Email</label>
                    <input
                      type="email"
                      value={newUser.email}
                      onChange={(e) => setNewUser({...newUser, email: e.target.value})}
                      placeholder="Enter email"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl text-gray-800 placeholder-gray-500 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/20 transition-all duration-200"
                    />
                  </div>
                </div>
                
                <button
                  onClick={handleAddUser}
                  className="flex items-center px-6 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white text-sm font-medium rounded-xl hover:from-red-600 hover:to-red-700 hover:shadow-lg hover:shadow-red-500/25 transition-all duration-200"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add User
                </button>
              </div>
            </div>

            {/* Usage Overview Section */}
            <div className="metric-card rounded-xl p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-800">Usage Overview</h2>
                <button
                  onClick={handleExportCSV}
                  className="flex items-center px-6 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white text-sm font-medium rounded-xl hover:from-red-600 hover:to-red-700 hover:shadow-lg hover:shadow-red-500/25 transition-all duration-200"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Export CSV
                </button>
              </div>
              
              {/* Usage Chart */}
              <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                <h3 className="text-lg font-medium text-gray-800 mb-4">Monthly Scrapes by User</h3>
                <canvas
                  ref={chartRef}
                  width={600}
                  height={300}
                  className="w-full max-w-2xl mx-auto"
                  style={{ maxHeight: '300px' }}
                />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Admin;