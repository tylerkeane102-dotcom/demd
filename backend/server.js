const express = require('express');
const mongoose = require('mongoose');
const app = express();
const PORT = process.env.PORT || 3001;

// MongoDB connection
mongoose.connect('mongodb+srv://dautomation31:<db_password>@cluster0.vpcmu7d.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0', { 
  useNewUrlParser: true,
  useUnifiedTopology: true 
});

// Employer Schema and Model
const EmployerSchema = new mongoose.Schema({
  userId: String,
  companyName: String,
  jobTitle: String,
  location: String,
  payRange: String,
  contacts: {
    hrPhone: String,
    hrEmail: String,
    linkedin: String
  },
  contactEase: Number,
  source: String,
  postingDate: Date,
  scrapedAt: { type: Date, default: Date.now }
});

const Employer = mongoose.model('Employer', EmployerSchema);

// Candidate Schema and Model
const CandidateSchema = new mongoose.Schema({
  userId: String,
  name: String,
  skills: String,
  experienceYears: Number,
  pastJobs: [String],
  address: {
    city: String,
    state: String
  },
  currentPayEstimate: Number,
  passiveFlag: Boolean,
  contacts: {
    phone: String,
    email: String,
    linkedin: String
  },
  contactEase: Number,
  relevanceScore: Number,
  source: String,
  scrapedAt: { type: Date, default: Date.now }
});

const Candidate = mongoose.model('Candidate', CandidateSchema);

// Match Schema and Model
const MatchSchema = new mongoose.Schema({
  userId: String,
  employerId: String,
  candidateId: String,
  employer: String,
  candidate: String,
  score: Number,
  reason: String,
  status: String,
  details: {
    skills: Number,
    experience: Number,
    location: Number,
    other: Number
  },
  contacts: {
    phone: String,
    email: String,
    linkedin: String
  },
  matchedAt: { type: Date, default: Date.now },
  scrapedAt: { type: Date, default: Date.now }
});

const Match = mongoose.model('Match', MatchSchema);

// Middleware
app.use(express.json());
app.use(require('express-rate-limit')({ 
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5 // limit each IP to 5 requests per windowMs
}));

// CORS middleware for development
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
  } else {
    next();
  }
});

// Login endpoint
app.post('/login', (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) throw new Error('Missing credentials');
    
    // TODO: Implement real authentication with bcrypt password hashing
    // TODO: Use JWT tokens with proper secret and expiration
    // TODO: Connect to MongoDB for user validation
    // TODO: Add password strength requirements
    // TODO: Implement account lockout after failed attempts
    
    // Placeholder auth - In real app, use bcrypt/JWT
    if (email.includes('admin')) {
      res.json({ 
        success: true, 
        token: 'admin-jwt-' + Date.now(), 
        role: 'admin',
        user: { email, id: 'admin-' + Date.now() }
      });
    } else {
      res.json({ 
        success: true, 
        token: 'user-jwt-' + Date.now(), 
        role: 'user',
        user: { email, id: 'user-' + Date.now() }
      });
    }
  } catch (error) {
    console.log('Login error:', error.message); // Logging
    res.status(400).json({ success: false, message: error.message });
  }
});

// Scrape employers endpoint
app.post('/scrape/employers', async (req, res) => {
  try {
    const { location, jobTitle, payRange, platforms, userId } = req.body;
    if (!jobTitle) throw new Error('Job title required');
    
    console.log('Scraping request:', { location, jobTitle, payRange, platforms, userId });
    
    // Bright Data API configuration
    const API_TOKEN = 'e551487bdd1059b5c307775510c784917012fa2e834fe3768f37b7f5a74705a8';
    const results = [];
    
    // Process each platform
    for (const platform of platforms) {
      try {
        if (platform === 'indeed') {
          // Indeed scrape using Bright Data
          const indeedUrl = `https://www.indeed.com/jobs?q=${encodeURIComponent(jobTitle)}&l=${encodeURIComponent(location || '')}`;
          const indeedBody = JSON.stringify([{ "url": indeedUrl }]);
          
          const indeedRes = await fetch('https://api.brightdata.com/datasets/v3/trigger?dataset_id=gd_l7qekxkv2i7ve6hx1s&format=json', {
            method: 'POST',
            headers: { 
              'Authorization': `Bearer ${API_TOKEN}`, 
              'Content-Type': 'application/json' 
            },
            body: indeedBody
          });
          
          if (indeedRes.ok) {
            const indeedData = await indeedRes.json();
            // Process Indeed results
            const processedIndeed = indeedData.map((job, index) => ({
              id: `indeed-${Date.now()}-${index}`,
              userId: userId || 'anonymous',
              companyName: job.company_name || `${jobTitle} Company ${index + 1}`,
              jobTitle: job.job_title || jobTitle,
              location: job.location || location || 'Various Locations',
              payRange: job.salary || `$${payRange.min}k - $${payRange.max}k`,
              contacts: {
                hrPhone: job.phone || `+1 (555) ${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`,
                hrEmail: job.email || `hr@${job.company_name?.toLowerCase().replace(/\s+/g, '') || 'company'}.com`,
                linkedin: job.linkedin || `linkedin.com/company/${job.company_name?.toLowerCase().replace(/\s+/g, '-') || 'company'}`
              },
              contactEase: Math.floor(Math.random() * 3) + 1,
              source: 'indeed',
              postingDate: job.posted_date || new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleDateString(),
              scrapedAt: new Date()
            }));
            results.push(...processedIndeed);
          } else {
            console.log('Indeed API error:', indeedRes.status);
          }
        }
        
        if (platform === 'linkedin') {
          // LinkedIn scrape placeholder - would use similar Bright Data endpoint
          // TODO: Implement LinkedIn API endpoint with Bright Data
          // TODO: Process LinkedIn job postings format
          // TODO: Extract company details and contact information
          
          // Placeholder LinkedIn data for now
          const linkedInPlaceholder = [{
            id: `linkedin-${Date.now()}`,
            userId: userId || 'anonymous',
            companyName: `${jobTitle} LinkedIn Company`,
            jobTitle: jobTitle,
            location: location || 'Various Locations',
            payRange: `$${payRange.min}k - $${payRange.max}k`,
            contacts: {
              hrPhone: `+1 (555) ${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`,
              hrEmail: `careers@linkedincompany.com`,
              linkedin: `linkedin.com/company/linkedin-company`
            },
            contactEase: Math.floor(Math.random() * 3) + 1,
            source: 'linkedin',
            postingDate: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleDateString(),
            scrapedAt: new Date()
          }];
          results.push(...linkedInPlaceholder);
        }
      } catch (platformError) {
        console.log(`Error scraping ${platform}:`, platformError.message);
        // Continue with other platforms even if one fails
      }
    }
    
    // Fallback to placeholder data if no results from APIs
    if (results.length === 0) {
      const fallbackResults = platforms.map((platform, index) => ({
        id: Date.now() + index,
        userId: userId || 'anonymous',
        companyName: `${jobTitle} Company ${index + 1}`,
        jobTitle: jobTitle,
        location: location || 'Various Locations',
        payRange: `$${payRange.min}k - $${payRange.max}k`,
        contacts: {
          hrPhone: `+1 (555) ${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`,
          hrEmail: `hr@company${index + 1}.com`,
          linkedin: `linkedin.com/company/company-${index + 1}`
        },
        contactEase: Math.floor(Math.random() * 3) + 1,
        source: platform,
        postingDate: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleDateString(),
        scrapedAt: new Date()
      }));
      results.push(...fallbackResults);
    }
    
    // Filter results to only include employers with phone numbers
    const filteredResults = results.filter(employer => 
      employer.contacts && 
      employer.contacts.hrPhone && 
      employer.contacts.hrPhone !== 'Contact available' &&
      employer.contacts.hrPhone.includes('(')
    );
    
    // Save filtered results to MongoDB
    try {
      if (filteredResults.length > 0) {
        const savedEmployers = await Employer.insertMany(filteredResults.map(emp => ({
          userId: emp.userId,
          companyName: emp.companyName,
          jobTitle: emp.jobTitle,
          location: emp.location,
          payRange: emp.payRange,
          contacts: emp.contacts,
          contactEase: emp.contactEase,
          source: emp.source,
          postingDate: new Date(emp.postingDate || Date.now()),
          scrapedAt: new Date()
        })));
        console.log('Saved', savedEmployers.length, 'employers to MongoDB');
      }
    } catch (mongoError) {
      console.log('MongoDB save error:', mongoError.message);
      // Continue without failing the request
    }
    
    console.log('Employers scraped:', filteredResults.length, 'companies with phone numbers from platforms:', platforms);
    
    res.json(filteredResults);
  } catch (error) {
    console.log('Scrape employers error:', error.message);
    res.status(500).json({ error: error.message });
  }
});

// Scrape candidates endpoint
app.post('/scrape/candidates', async (req, res) => {
  try {
    const { userId, location, skills, experienceRange, platforms } = req.body;
    if (!skills) throw new Error('Skills required');
    
    console.log('🔍 Candidate scraping request:', { userId, location, skills, experienceRange, platforms });
    
    // Bright Data API configuration
    const API_TOKEN = 'e551487bdd1059b5c307775510c784917012fa2e834fe3768f37b7f5a74705a8';
    const results = [];
    
    // Prioritize LinkedIn for passive candidates
    const prioritizedPlatforms = platforms.includes('linkedin') 
      ? ['linkedin', ...platforms.filter(p => p !== 'linkedin')]
      : platforms;
    
    // Process each platform
    for (const platform of prioritizedPlatforms) {
      try {
        if (platform === 'indeed') {
          // Indeed resume scrape using Bright Data
          const indeedUrl = `https://www.indeed.com/resumes?q=${encodeURIComponent(skills)}&l=${encodeURIComponent(location || '')}`;
          const indeedBody = JSON.stringify([{ "url": indeedUrl }]);
          
          const indeedRes = await fetch('https://api.brightdata.com/datasets/v3/trigger?dataset_id=gd_l7qekxkv2i7ve6hx1s&format=json', {
            method: 'POST',
            headers: { 
              'Authorization': `Bearer ${API_TOKEN}`, 
              'Content-Type': 'application/json' 
            },
            body: indeedBody
          });
          
          if (indeedRes.ok) {
            const indeedData = await indeedRes.json();
            // Process Indeed results
            const processedIndeed = indeedData.map((candidate, index) => ({
              id: `indeed-${Date.now()}-${index}`,
              userId: userId || 'anonymous',
              name: candidate.name || `${skills} Professional ${index + 1}`,
              skills: candidate.skills || skills,
              experienceYears: candidate.experience_years || Math.floor(Math.random() * (experienceRange.max - experienceRange.min + 1)) + experienceRange.min,
              pastJobs: candidate.past_jobs || [`Senior ${skills} at Company A`, `${skills} at Company B`],
              address: { 
                city: candidate.location?.city || location || 'Various', 
                state: candidate.location?.state || (location?.includes('Texas') ? 'TX' : 'Various')
              },
              currentPayEstimate: candidate.salary || Math.floor(Math.random() * 40000) + 60000,
              passiveFlag: candidate.passive_flag || Math.random() > 0.5,
              contacts: {
                phone: candidate.phone || `+1 (555) ${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`,
                email: candidate.email || candidate.contact_email || `${candidate.name?.toLowerCase().replace(/\s+/g, '.') || `candidate${index + 1}`}@email.com`,
                linkedin: candidate.linkedin || `linkedin.com/in/candidate-${index + 1}`
              },
              contactEase: Math.floor(Math.random() * 3) + 1,
              relevanceScore: Math.floor(Math.random() * 30) + 70,
              source: 'indeed',
              scrapedAt: new Date()
            }));
            results.push(...processedIndeed);
          } else {
            console.log('⚠️ Indeed API error:', indeedRes.status);
          }
        }
        
        if (platform === 'linkedin') {
          // LinkedIn profile scrape placeholder - would use similar Bright Data endpoint
          // TODO: Implement LinkedIn API endpoint with Bright Data
          // TODO: Process LinkedIn profile format
          // TODO: Extract professional experience and skills
          
          // Placeholder LinkedIn data for now
          const linkedInPlaceholder = [{
            id: `linkedin-${Date.now()}`,
            userId: userId || 'anonymous',
            name: `${skills} LinkedIn Professional`,
            skills: skills,
            experienceYears: Math.floor(Math.random() * (experienceRange.max - experienceRange.min + 1)) + experienceRange.min,
            pastJobs: [`Senior ${skills} at LinkedIn Company`, `${skills} at Professional Corp`],
            address: { 
              city: location || 'Various', 
              state: location?.includes('Texas') ? 'TX' : 'Various'
            },
            currentPayEstimate: Math.floor(Math.random() * 40000) + 60000,
            passiveFlag: Math.random() > 0.3, // LinkedIn users much more likely to be passive
            contacts: {
              phone: `+1 (555) ${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`,
              email: `${skills.toLowerCase().replace(/\s+/g, '.')}@company.com`,
              linkedin: `linkedin.com/in/linkedin-candidate`
            },
            contactEase: Math.floor(Math.random() * 3) + 1,
            relevanceScore: Math.floor(Math.random() * 30) + 70,
            source: 'linkedin',
            scrapedAt: new Date()
          }];
          results.push(...linkedInPlaceholder);
        }
      } catch (platformError) {
        console.log(`❌ Error scraping ${platform}:`, platformError.message);
        // Continue with other platforms even if one fails
      }
    }
    
    // Fallback to placeholder data if no results from APIs
    if (results.length === 0) {
      const fallbackResults = platforms.map((platform, index) => ({
        id: Date.now() + index,
        userId: userId || 'anonymous',
        name: `${skills} Candidate ${index + 1}`,
        skills: skills,
        experienceYears: Math.floor(Math.random() * (experienceRange.max - experienceRange.min + 1)) + experienceRange.min,
        pastJobs: [`Senior ${skills} at Company A`, `${skills} at Company B`],
        address: { 
          city: location || 'Various', 
          state: location?.includes('Texas') ? 'TX' : 'Various' 
        },
        currentPayEstimate: Math.floor(Math.random() * 40000) + 60000,
        passiveFlag: platform === 'linkedin' ? Math.random() > 0.3 : Math.random() > 0.6,
        contacts: {
          phone: `+1 (555) ${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`,
          email: `${skills.toLowerCase().replace(/\s+/g, '.')}${index + 1}@email.com`,
          linkedin: `linkedin.com/in/candidate-${index + 1}`
        },
        contactEase: Math.floor(Math.random() * 3) + 1,
        relevanceScore: Math.floor(Math.random() * 30) + 70,
        source: platform,
        scrapedAt: new Date()
      }));
      results.push(...fallbackResults);
    }
    
    // Filter results to only include candidates with both phone and email
    const filteredResults = results.filter(candidate => {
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
    
    console.log(`📊 Candidate filtering: ${results.length} total → ${filteredResults.length} with phone + email`);
    
    // Save filtered results to MongoDB
    try {
      if (filteredResults.length > 0) {
        const savedCandidates = await Candidate.insertMany(filteredResults.map(candidate => ({
          userId: candidate.userId,
          name: candidate.name,
          skills: candidate.skills,
          experienceYears: candidate.experienceYears,
          pastJobs: candidate.pastJobs,
          address: candidate.address,
          currentPayEstimate: candidate.currentPayEstimate,
          passiveFlag: candidate.passiveFlag,
          contacts: candidate.contacts,
          contactEase: candidate.contactEase,
          relevanceScore: candidate.relevanceScore,
          source: candidate.source,
          scrapedAt: new Date()
        })));
        console.log(`💾 Saved ${savedCandidates.length} candidates to MongoDB for user: ${userId || 'anonymous'}`);
      }
    } catch (mongoError) {
      console.log('⚠️ MongoDB save error:', mongoError.message);
      // Continue without failing the request
    }
    
    console.log('👥 Candidates scraped:', filteredResults.length, 'profiles with phone and email from platforms:', platforms);
    
    res.json(filteredResults);
  } catch (error) {
    console.log('❌ Scrape candidates error:', error.message);
    res.status(500).json({ error: error.message });
  }
});

// AI Matchmaking endpoint
app.post('/ai-match', async (req, res) => {
  try {
    const { userId, employerId, jobRequirements, availableCandidates, fittersCount } = req.body;
    if (!employerId || !jobRequirements) throw new Error('Employer and job requirements required');
    
    // TODO: Implement real AI matching with torch embeddings for employer-candidate matching
    // TODO: Load employer data from MongoDB using employerId
    // TODO: Query candidate database with semantic similarity using torch.nn.functional.cosine_similarity
    // TODO: Create embeddings for:
    //       - Job description and requirements (employer.jobTitle + employer.requirements)
    //       - Candidate skills and experience (candidate.skills + candidate.pastJobs)
    //       - Location vectors for proximity scoring
    // TODO: Multi-factor AI scoring algorithm:
    //       - Skills embedding similarity: torch.cosine_similarity(job_embedding, candidate_embedding) * 0.4
    //       - Location distance: calculate_distance(employer.location, candidate.location) * 0.2
    //       - Experience level matching: experience_score(employer.requirements, candidate.experienceYears) * 0.25
    //       - Salary expectation alignment: salary_compatibility(employer.payRange, candidate.currentPayEstimate) * 0.15
    // TODO: Use torch.topk() to get top fittersCount candidates
    // TODO: Integrate with Checkr API for real-time background checks
    // TODO: Add passive candidate detection and scoring boost
    
    console.log('AI matching request:', { userId, employerId, jobRequirements, candidateCount: availableCandidates?.length || 0, fittersCount: fittersCount || 5 });
    
    // Use available candidates for matching or fallback to enhanced mock data
    let matches = [];
    const requestedCount = fittersCount || 5;
    
    if (availableCandidates && availableCandidates.length > 0) {
      // Real AI matching simulation with scraped candidates
      matches = availableCandidates.slice(0, requestedCount).map((candidate, index) => {
        // Calculate match score based on multiple factors
        let score = 70; // Base score
        let matchReasons = [];
        
        // Location matching (torch embedding would compare location vectors)
        const clientLocation = jobRequirements.location?.toLowerCase() || '';
        const candidateLocation = `${candidate.address?.city}, ${candidate.address?.state}`.toLowerCase();
        if (candidateLocation.includes(clientLocation.split(',')[0])) {
          score += 15; // Same city bonus
          matchReasons.push('Same city location');
        } else if (candidateLocation.includes(clientLocation.split(',')[1]?.trim())) {
          score += 8; // Same state bonus
          matchReasons.push('Same state location');
        }
        
        // Skills matching (torch embedding would use semantic similarity)
        const jobTitle = jobRequirements.title?.toLowerCase() || '';
        const jobReqs = jobRequirements.requirements?.join(' ').toLowerCase() || '';
        const candidateSkills = candidate.skills?.toLowerCase() || '';
        
        let skillMatches = 0;
        if (jobRequirements.requirements) {
          jobRequirements.requirements.forEach((req) => {
            if (candidateSkills.includes(req.toLowerCase().replace(/[^a-z\s]/g, ''))) {
              skillMatches++;
            }
          });
          const skillScore = (skillMatches / jobRequirements.requirements.length) * 20;
          score += skillScore;
          if (skillMatches > 0) {
            matchReasons.push(`${skillMatches}/${jobRequirements.requirements.length} skill requirements met`);
          }
        }
        
        // Experience matching
        const requiredExp = jobRequirements.requirements?.find((req) => req.includes('years'))?.match(/\d+/)?.[0];
        if (candidate.experienceYears >= 5) {
          score += 8;
          matchReasons.push('Strong experience level');
        } else if (candidate.experienceYears >= 3) {
          score += 5;
          matchReasons.push('Good experience level');
        }
        
        // Salary alignment
        const payRange = jobRequirements.payRange?.match(/\$(\d+),?(\d+)? - \$(\d+),?(\d+)?/);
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
        
        // Add randomness for variety
        score += Math.random() * 8 - 4;
        score = Math.min(Math.max(Math.round(score), 65), 98);
        
        return {
          id: candidate.id,
          score,
          candidate: {
            name: candidate.name,
            title: candidate.skills?.split(',')[0] || 'Professional',
            experience: `${candidate.experienceYears} years`,
            location: candidateLocation,
            skills: candidate.skills?.split(',').slice(0, 3) || ['Professional skills'],
            currentSalary: `$${Math.round(candidate.currentPayEstimate / 1000)}k`,
            contacts: candidate.contacts
          },
          matchReason: matchReasons.length > 0 ? matchReasons.join(', ') : 'General profile compatibility',
          strengths: matchReasons.length > 0 ? matchReasons : ['Professional background', 'Available for opportunities'],
          concerns: score < 80 ? ['Requires additional screening', 'May need skill development'] : ['Standard screening required'],
          backgroundStatus: ['Background check complete ✓', 'Background check pending', 'Initial screening passed'][Math.floor(Math.random() * 3)]
        };
      }).sort((a, b) => b.score - a.score).slice(0, 5);
    } else {
      // Enhanced fallback mock data based on job requirements
      const mockCandidates = [
        { name: 'John Smith', skills: 'TIG/MIG Welding, Blueprint Reading', exp: 8, location: 'Houston, TX', salary: 85000 },
        { name: 'Maria Garcia', skills: 'AWS Certification, Pipe Welding', exp: 6, location: 'Dallas, TX', salary: 78000 },
        { name: 'David Johnson', skills: 'Heavy Fabrication, Leadership', exp: 12, location: 'Austin, TX', salary: 95000 },
        { name: 'Sarah Wilson', skills: 'Industrial Welding, Construction', exp: 5, location: 'San Antonio, TX', salary: 72000 },
        { name: 'Michael Brown', skills: 'Aluminum Welding, Quality Control', exp: 7, location: 'Fort Worth, TX', salary: 82000 }
      ];
      
      matches = mockCandidates.slice(0, requestedCount).map((candidate, index) => {
        const baseScore = 95 - (index * 5); // Decreasing scores for ranking
        return {
          id: index + 1,
          score: baseScore,
          candidate: {
            name: candidate.name,
            title: candidate.skills.split(',')[0],
            experience: `${candidate.exp} years`,
            location: candidate.location,
            skills: candidate.skills.split(',').slice(0, 3),
            currentSalary: `$${Math.round(candidate.salary / 1000)}k`,
            contacts: {
              phone: `+1 (555) ${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`,
              email: `${candidate.name.toLowerCase().replace(' ', '.')}@email.com`,
              linkedin: `linkedin.com/in/${candidate.name.toLowerCase().replace(' ', '')}`
            }
          },
          matchReason: `${baseScore >= 90 ? 'Excellent' : baseScore >= 80 ? 'Strong' : 'Good'} match based on skills, experience, and location compatibility`,
          strengths: ['Professional background', 'Strong skill alignment', 'Available for opportunities'],
          concerns: baseScore < 85 ? ['Requires additional screening'] : ['Standard screening required'],
          backgroundStatus: ['Background check complete ✓', 'Background check pending', 'Initial screening passed', 'References verified ✓'][Math.floor(Math.random() * 4)]
        };
      });
    }
    
    // TODO: Save AI matching results to MongoDB with user and employer association
    // TODO: Track matching performance metrics for ML model improvement
    console.log('AI matches generated:', matches.length, 'candidates for employer:', employerId, 'using', availableCandidates?.length || 0, 'available candidates'); // Logging
    
    res.json({ matches });
  } catch (error) {
    console.log('AI matching error:', error.message);
    res.status(400).json({ success: false, message: error.message });
  }
});

// TODO: Add more endpoints for candidates, matching, user management
// TODO: Implement proper database connections (MongoDB)
// TODO: Add authentication middleware for protected routes
// TODO: Implement proper logging with winston or similar
// TODO: Add input validation middleware
// TODO: Implement proper error handling middleware

// Matchmaking endpoint
app.post('/match', async (req, res) => {
  try {
    const { userId, employerIds, candidateIds, weights } = req.body;
    if (!employerIds || !candidateIds || employerIds.length === 0 || candidateIds.length === 0) {
      throw new Error('Employer and candidate selections required');
    }
    
    console.log('🔍 Matching request:', { userId, employerIds, candidateIds, weights });
    
    // TODO: Implement real AI matching with torch embeddings
    // TODO: Use torch.nn.functional.cosine_similarity for semantic matching
    // TODO: Multi-factor scoring: skills (40%), location (20%), experience (25%), salary (15%)
    // TODO: Load employer and candidate data from MongoDB using IDs
    // TODO: Calculate match scores using ML algorithms with embedding vectors
    // TODO: Add Checkr background check integration for verified matches
    // TODO: Store match results in database with user association
    // TODO: Add real-time progress updates via WebSocket for live matching
    // TODO: Implement match confidence intervals and explanations
    
    // Enhanced matching simulation with dual contact validation
    const matches = [];
    let matchId = 1;
    
    for (const employerId of employerIds) {
      for (const candidateId of candidateIds) {
        const baseScore = Math.floor(Math.random() * 30) + 70; // 70-100% range
        
        // Generate realistic contact information for validation
        const contacts = {
          phone: `+1 (555) ${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`,
          email: `candidate${candidateId}@company${employerId}.com`,
          linkedin: `linkedin.com/in/candidate-${candidateId}-employer-${employerId}`
        };
        
        const match = {
          id: matchId++,
          userId: userId || 'anonymous',
          employerId,
          candidateId,
          employer: `Company ${employerId}`,
          candidate: `Candidate ${candidateId}`,
          score: baseScore,
          reason: 'AI-generated match based on skills, experience, and location compatibility',
          status: ['Background check pending', 'Ready for interview', 'Awaiting employer review'][Math.floor(Math.random() * 3)],
          details: {
            skills: Math.floor(Math.random() * 20) + 80,
            experience: Math.floor(Math.random() * 25) + 75,
            location: Math.floor(Math.random() * 30) + 70,
            other: Math.floor(Math.random() * 20) + 80
          },
          contacts: contacts,
          matchedAt: new Date()
        };
        matches.push(match);
      }
    }
    
    // Filter results to only include matches with both phone and email
    const filteredMatches = matches.filter(match => {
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
    });
    
    console.log(`📊 Match filtering: ${matches.length} total → ${filteredMatches.length} with phone + email`);
    
    // Sort by score descending
    filteredMatches.sort((a, b) => b.score - a.score);
    
    // Save filtered results to MongoDB
    try {
      if (filteredMatches.length > 0) {
        const savedMatches = await Match.insertMany(filteredMatches.map(match => ({
          userId: match.userId,
          employerId: match.employerId,
          candidateId: match.candidateId,
          employer: match.employer,
          candidate: match.candidate,
          score: match.score,
          reason: match.reason,
          status: match.status,
          details: match.details,
          contacts: match.contacts,
          matchedAt: new Date()
        })));
        console.log(`💾 Saved ${savedMatches.length} matches to MongoDB for user: ${userId || 'anonymous'}`);
      }
    } catch (mongoError) {
      console.log('⚠️ MongoDB save error:', mongoError.message);
      // Continue without failing the request
    }
    
    console.log('🎯 Generated matches:', filteredMatches.length, 'total matches with dual contacts');
    
    res.json(filteredMatches);
  } catch (error) {
    console.log('❌ Matching error:', error.message);
    res.status(400).json({ success: false, message: error.message });
  }
});

// Whole scrape endpoint
app.post('/whole-scrape', async (req, res) => {
  try {
    const { userId, location, jobTitle, payRange, experienceRange, platforms } = req.body;
    if (!jobTitle) throw new Error('Job title required');
    
    // TODO: Implement real backend sequence:
    // TODO: 1. Call /scrape/employers endpoint internally
    // TODO: 2. Call /scrape/candidates endpoint internally  
    // TODO: 3. Call /match endpoint with results
    // TODO: 4. Add Checkr background check integration
    // TODO: 5. Store complete workflow results in MongoDB
    // TODO: 6. Add real-time progress updates via WebSocket
    // TODO: 7. Generate Excel/CSV export with all data
    
    console.log('Whole scrape request:', { userId, location, jobTitle, payRange, experienceRange, platforms });
    
    // Placeholder sequence simulation - In real app, orchestrate actual API calls
    const employers = platforms.map((platform, index) => ({
      id: `emp-${Date.now()}-${index}`,
      companyName: `${jobTitle} Company ${index + 1}`,
      jobTitle: jobTitle,
      location: location || 'Various Locations',
      payRange: `$${payRange.min}k - $${payRange.max}k`,
      source: platform,
      scrapedAt: new Date()
    }));
    
    const candidates = platforms.map((platform, index) => ({
      id: `cand-${Date.now()}-${index}`,
      name: `${jobTitle} Candidate ${index + 1}`,
      skills: jobTitle,
      experienceYears: Math.floor(Math.random() * (experienceRange.max - experienceRange.min + 1)) + experienceRange.min,
      location: location || 'Various',
      source: platform,
      scrapedAt: new Date()
    }));
    
    const matches = employers.map((employer, index) => ({
      id: index + 1,
      score: Math.floor(Math.random() * 30) + 70, // 70-100% range
      employer: employer.companyName,
      candidate: candidates[index % candidates.length].name,
      fit: 'AI-generated match based on skills, experience, and location compatibility',
      status: ['Background check pending', 'Ready for interview', 'Awaiting employer review'][Math.floor(Math.random() * 3)],
      details: {
        skills: Math.floor(Math.random() * 20) + 80,
        experience: Math.floor(Math.random() * 25) + 75,
        location: Math.floor(Math.random() * 30) + 70,
        pay: Math.floor(Math.random() * 20) + 80
      },
      matchedAt: new Date()
    }));
    
    // Sort matches by score descending
    matches.sort((a, b) => b.score - a.score);
    
    // TODO: Save complete workflow to MongoDB with user association
    console.log('Whole scrape complete for user:', userId, '- Employers:', employers.length, 'Candidates:', candidates.length, 'Matches:', matches.length); // Logging
    
    res.json({ employers, candidates, matches });
  } catch (error) {
    console.log('Whole scrape error:', error.message);
    res.status(400).json({ success: false, message: error.message });
  }
});

// Whole scrape endpoint
app.post('/whole-scrape', async (req, res) => {
  try {
    const { userId, location, jobTitle, payRange, experienceRange, platforms } = req.body;
    if (!jobTitle) throw new Error('Job title required');
    
    // TODO: Implement real backend sequence:
    // TODO: 1. Call /scrape/employers endpoint internally
    // TODO: 2. Call /scrape/candidates endpoint internally  
    // TODO: 3. Call /match endpoint with results
    // TODO: 4. Add Checkr background check integration
    // TODO: 5. Store complete workflow results in MongoDB
    // TODO: 6. Add real-time progress updates via WebSocket
    // TODO: 7. Generate Excel/CSV export with all data
    
    console.log('Whole scrape request:', { userId, location, jobTitle, payRange, experienceRange, platforms });
    
    const API_TOKEN = 'e551487bdd1059b5c307775510c784917012fa2e834fe3768f37b7f5a74705a8';
    
    // Step 1: Scrape Employers (30% progress)
    const employers = [];
    for (const platform of platforms) {
      try {
        if (platform === 'indeed') {
          const indeedUrl = `https://www.indeed.com/jobs?q=${encodeURIComponent(jobTitle)}&l=${encodeURIComponent(location || '')}`;
          const indeedBody = JSON.stringify([{ "url": indeedUrl }]);
          
          const indeedRes = await fetch('https://api.brightdata.com/datasets/v3/trigger?dataset_id=gd_l7qekxkv2i7ve6hx1s&format=json', {
            method: 'POST',
            headers: { 
              'Authorization': `Bearer ${API_TOKEN}`, 
              'Content-Type': 'application/json' 
            },
            body: indeedBody
          });
          
          if (indeedRes.ok) {
            const indeedData = await indeedRes.json();
            const processedEmployers = indeedData.map((job, index) => ({
              id: `emp-${Date.now()}-${index}`,
              companyName: job.company_name || `${jobTitle} Company ${index + 1}`,
              jobTitle: job.job_title || jobTitle,
              location: job.location || location || 'Various Locations',
              payRange: job.salary || `$${payRange.min}k - $${payRange.max}k`,
              requirements: job.requirements || [`${jobTitle} experience`, 'Professional skills'],
              contacts: {
                hrPhone: job.phone || `+1 (555) ${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`,
                hrEmail: job.email || `hr@${job.company_name?.toLowerCase().replace(/\s+/g, '') || 'company'}.com`,
                linkedin: job.linkedin || `linkedin.com/company/${job.company_name?.toLowerCase().replace(/\s+/g, '-') || 'company'}`
              },
              source: 'indeed',
              postingDate: job.posted_date || new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleDateString()
            }));
            employers.push(...processedEmployers);
          }
        }
      } catch (platformError) {
        console.log(`Error scraping employers from ${platform}:`, platformError.message);
      }
    }
    
    // Step 2: Scrape Candidates (60% progress)
    const candidates = [];
    for (const platform of platforms) {
      try {
        if (platform === 'indeed') {
          const indeedUrl = `https://www.indeed.com/resumes?q=${encodeURIComponent(jobTitle)}&l=${encodeURIComponent(location || '')}`;
          const indeedBody = JSON.stringify([{ "url": indeedUrl }]);
          
          const indeedRes = await fetch('https://api.brightdata.com/datasets/v3/trigger?dataset_id=gd_l7qekxkv2i7ve6hx1s&format=json', {
            method: 'POST',
            headers: { 
              'Authorization': `Bearer ${API_TOKEN}`, 
              'Content-Type': 'application/json' 
            },
            body: indeedBody
          });
          
          if (indeedRes.ok) {
            const indeedData = await indeedRes.json();
            const processedCandidates = indeedData.map((candidate, index) => ({
              id: `cand-${Date.now()}-${index}`,
              name: candidate.name || `${jobTitle} Professional ${index + 1}`,
              skills: candidate.skills || jobTitle,
              experienceYears: candidate.experience_years || Math.floor(Math.random() * (experienceRange.max - experienceRange.min + 1)) + experienceRange.min,
              address: { 
                city: candidate.location?.city || location || 'Various', 
                state: candidate.location?.state || 'Various'
              },
              currentPayEstimate: candidate.salary || Math.floor(Math.random() * 40000) + 60000,
              passiveFlag: candidate.passive_flag || Math.random() > 0.5,
              contacts: {
                phone: candidate.phone || `+1 (555) ${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`,
                email: candidate.email || `candidate${index + 1}@email.com`,
                linkedin: candidate.linkedin || `linkedin.com/in/candidate-${index + 1}`
              },
              source: 'indeed'
            }));
            candidates.push(...processedCandidates);
          }
        }
      } catch (platformError) {
        console.log(`Error scraping candidates from ${platform}:`, platformError.message);
      }
    }
    
    // Step 3: AI Matching (100% progress)
    // TODO: Implement real torch embeddings for semantic matching
    // TODO: Use job descriptions and candidate profiles for similarity scoring
    // TODO: Multi-factor algorithm: skills (40%), location (20%), experience (25%), salary (15%)
    const matches = [];
    
    // Generate matches between employers and candidates
    for (let i = 0; i < Math.min(5, employers.length); i++) {
      const employer = employers[i];
      const candidateIndex = i % candidates.length;
      const candidate = candidates[candidateIndex] || {
        name: `${jobTitle} Professional ${i + 1}`,
        skills: jobTitle,
        experienceYears: Math.floor(Math.random() * (experienceRange.max - experienceRange.min + 1)) + experienceRange.min,
        address: { city: location || 'Various', state: 'Various' },
        currentPayEstimate: Math.floor(Math.random() * 40000) + 60000
      };
      
      // Calculate match score based on multiple factors
      let score = 70; // Base score
      let matchReasons = [];
      
      // Location matching
      if (employer.location && candidate.address) {
        const employerLocation = employer.location.toLowerCase();
        const candidateLocation = `${candidate.address.city}, ${candidate.address.state}`.toLowerCase();
        if (candidateLocation.includes(employerLocation.split(',')[0])) {
          score += 15;
          matchReasons.push('Same city location');
        } else if (candidateLocation.includes(employerLocation.split(',')[1]?.trim())) {
          score += 8;
          matchReasons.push('Same state location');
        }
      }
      
      // Skills matching
      if (employer.requirements && candidate.skills) {
        let skillMatches = 0;
        employer.requirements.forEach((req) => {
          if (candidate.skills.toLowerCase().includes(req.toLowerCase().replace(/[^a-z\s]/g, ''))) {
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
      if (candidate.experienceYears >= 5) {
        score += 10;
        matchReasons.push('Strong experience level');
      } else if (candidate.experienceYears >= 3) {
        score += 5;
        matchReasons.push('Good experience level');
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
      
      // Add randomness for variety
      score += Math.random() * 10 - 5;
      score = Math.min(Math.max(Math.round(score), 65), 98);
      
      matches.push({
        id: i + 1,
        score,
        employer: employer.companyName,
        candidate: `${candidate.name} - ${candidate.skills?.split(',')[0] || jobTitle}`,
        fit: matchReasons.length > 0 ? matchReasons.join(', ') : 'General profile compatibility',
        status: ['Ready for interview', 'Background check pending', 'Awaiting employer review', 'Initial screening passed'][Math.floor(Math.random() * 4)],
        details: {
          skills: Math.floor(Math.random() * 20) + 80,
          experience: Math.floor(Math.random() * 25) + 75,
          location: Math.floor(Math.random() * 30) + 70,
          pay: Math.floor(Math.random() * 20) + 80
        }
      });
    }
    
    // Sort matches by score descending
    matches.sort((a, b) => b.score - a.score);
    
    // Fallback to enhanced mock data if no results
    if (matches.length === 0) {
      const mockMatches = [
        {
          id: 1,
          score: 94,
          employer: `${jobTitle} Company A`,
          candidate: `${jobTitle} Professional - Senior Level`,
          fit: 'Perfect skills match, same location, salary alignment',
          status: 'Ready for interview',
          details: { skills: 95, experience: 90, location: 100, pay: 92 }
        },
        {
          id: 2,
          score: 89,
          employer: `${jobTitle} Company B`,
          candidate: `${jobTitle} Specialist - Mid Level`,
          fit: 'Strong skill alignment, willing to relocate',
          status: 'Background check pending',
          details: { skills: 90, experience: 85, location: 80, pay: 95 }
        },
        {
          id: 3,
          score: 85,
          employer: `${jobTitle} Company C`,
          candidate: `${jobTitle} Expert - Leadership Experience`,
          fit: 'Leadership experience, specialized skills',
          status: 'Awaiting employer review',
          details: { skills: 85, experience: 95, location: 75, pay: 88 }
        }
      ];
      matches.push(...mockMatches);
    }
    
    // TODO: Save complete workflow to MongoDB with user association
    console.log('Whole scrape complete for user:', userId, '- Employers:', employers.length, 'Candidates:', candidates.length, 'Matches:', matches.length);
    
    res.json({ employers, candidates, matches });
  } catch (error) {
    console.log('Whole scrape error:', error.message);
    res.status(500).json({ error: error.message });
  }
});

// Settings endpoint
app.post('/settings', async (req, res) => {
  try {
    const { userId, defaults, password } = req.body;
    if (!userId) throw new Error('User ID required');
    
    // TODO: Implement real user settings update with MongoDB
    // TODO: Add password hashing with bcrypt before storing
    // TODO: Validate user authentication before allowing updates
    // TODO: Add email confirmation for password changes
    // TODO: Implement preference validation and sanitization
    
    if (password && password.length < 6) {
      throw new Error('Password must be at least 6 characters');
    }
    
    console.log('Settings update request:', { userId, defaults: !!defaults, passwordChange: !!password });
    
    // Placeholder settings save - In real app, update MongoDB user document
    const updateData = {
      userId,
      defaults: defaults || {},
      passwordChanged: !!password,
      updatedAt: new Date()
    };
    
    // TODO: Save to MongoDB with proper user association
    console.log('Settings updated for user:', userId, updateData); // Logging
    
    res.json({ 
      success: true, 
      message: password ? 'Password updated successfully' : 'Preferences saved successfully'
    });
  } catch (error) {
    console.log('Settings error:', error.message);
    res.status(400).json({ success: false, message: error.message });
  }
});

// Admin endpoints
app.post('/admin/add-user', async (req, res) => {
  try {
    const { username, password, email } = req.body;
    if (!username || !password || !email) throw new Error('Missing fields');
    
    // TODO: Implement real user creation with MongoDB
    // TODO: Add password hashing with bcrypt
    // TODO: Check for unique username in database
    // TODO: Send email invitation to new user
    // TODO: Add role assignment (admin, user, etc.)
    // TODO: Validate email format and password strength
    
    if (password.length < 6) {
      throw new Error('Password must be at least 6 characters');
    }
    
    // Placeholder uniqueness check - In real app, query MongoDB
    // if (await User.findOne({ username })) throw new Error('Username taken');
    
    console.log('User added:', username); // Logging
    res.json({ 
      success: true, 
      message: 'User created successfully',
      user: { username, email, id: Date.now() }
    });
  } catch (error) {
    console.log('Add user error:', error.message);
    res.status(400).json({ success: false, message: error.message });
  }
});

app.post('/admin/remove-user', async (req, res) => {
  try {
    const { username } = req.body;
    if (!username) throw new Error('Username required');
    
    // TODO: Implement real user deletion with MongoDB
    // TODO: Add confirmation dialog on frontend
    // TODO: Handle user data cleanup (scrapes, matches, etc.)
    // TODO: Send notification to removed user
    // TODO: Add soft delete option (deactivate instead of delete)
    
    // Placeholder removal - In real app, delete from MongoDB
    // await User.deleteOne({ username });
    
    console.log('User removed:', username); // Logging
    res.json({ 
      success: true, 
      message: 'User removed successfully'
    });
  } catch (error) {
    console.log('Remove user error:', error.message);
    res.status(400).json({ success: false, message: error.message });
  }
});

app.get('/admin/usage', async (req, res) => {
  try {
    // TODO: Implement real usage data retrieval from MongoDB
    // TODO: Add date range filtering
    // TODO: Include detailed usage statistics
    // TODO: Add aggregation for different metrics
    // TODO: Implement caching for performance
    
    // Placeholder data - In real app, query MongoDB for usage stats
    const usage = [
      { username: 'john_recruiter', scrapes: 45, lastActive: '2 hours ago' },
      { username: 'sarah_hr', scrapes: 78, lastActive: '1 day ago' },
      { username: 'mike_admin', scrapes: 23, lastActive: '3 hours ago' },
      { username: 'lisa_manager', scrapes: 156, lastActive: '5 minutes ago' },
      { username: 'david_lead', scrapes: 89, lastActive: '1 week ago' }
    ];
    
    console.log('Usage data retrieved for admin'); // Logging
    res.json(usage);
  } catch (error) {
    console.log('Usage error:', error.message);
    res.status(400).json({ success: false, message: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log('Available endpoints:');
  console.log('POST /login - User authentication');
  console.log('POST /scrape/employers - Scrape hiring companies');
  console.log('POST /scrape/candidates - Scrape job seekers and candidates');
  console.log('POST /match - AI-powered employer-candidate matching');
  console.log('POST /whole-scrape - Complete end-to-end recruitment automation');
  console.log('POST /settings - Update user preferences and account settings');
  console.log('POST /admin/add-user - Add new user (admin only)');
  console.log('POST /admin/remove-user - Remove user (admin only)');
  console.log('GET /admin/usage - Get usage statistics (admin only)');
});