const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static('public'));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.post('/api/generate-portfolio', async (req, res) => {
  try {
    const { name, title, skills, experience, bio } = req.body;
    
    const portfolio = {
      name: name || 'Your Name',
      title: title || 'Freelancer',
      skills: skills || [],
      experience: experience || [],
      bio: bio || 'Tell us about yourself...',
      generatedAt: new Date().toISOString()
    };
    
    res.json({
      success: true,
      portfolio
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

app.listen(PORT, () => {
  console.log(`FreelanceForge is running on port ${PORT}`);
  console.log(`Visit http://localhost:${PORT} to get started!`);
});
