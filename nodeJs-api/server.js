const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// In-memory storage for feedback
let feedbackArray = [];

// GET /status endpoint
app.get('/status', (req, res) => {
  res.json({ message: "Server is running" });
});

// POST /feedback endpoint
app.post('/feedback', (req, res) => {
  const { name, email, message } = req.body;

  // Validation
  if (!name || !email || !message) {
    return res.status(400).json({ 
      error: "All fields (name, email, message) are required" 
    });
  }

  // Email validation (simple regex)
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ 
      error: "Invalid email format" 
    });
  }

  // Create feedback object
  const feedback = {
    id: feedbackArray.length + 1,
    name,
    email,
    message,
    timestamp: new Date().toISOString()
  };

  // Save to in-memory array
  feedbackArray.push(feedback);

  res.status(201).json({ 
    success: true,
    message: "Feedback submitted successfully",
    data: feedback
  });
});

// GET /feedback endpoint (bonus)
app.get('/feedback', (req, res) => {
  res.json({
    success: true,
    count: feedbackArray.length,
    data: feedbackArray
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});


// resources:
// https://www.geeksforgeeks.org/node-js/rest-api-using-the-express-to-perform-crud-create-read-update-delete/
// https://apidog.com/blog/how-to-create-a-rest-api-with-node-js-and-express/?utm_source=google_dsa&utm_medium=g&utm_campaign=23049168614&utm_content=187495137804&utm_term=&gad_source=1&gad_campaignid=23049168614&gbraid=0AAAAA-gKXrD6rAU2FdDnfrqKvofdqNKEc&gclid=CjwKCAiAkbbMBhB2EiwANbxtbVuCwgRMDak78ieZVVPqfwmBX50S7ny1CY7SLpBkOUJeGk4nfgLDfxoCzZsQAvD_BwE