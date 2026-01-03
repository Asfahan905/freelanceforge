# FreelanceForge 🔨

An AI-assisted interactive builder for creating freelancer portfolios and bio profiles, designed to run on Replit platform.

## Features

- Interactive web-based portfolio builder
- Clean, modern user interface with responsive design
- Real-time portfolio preview
- Easy-to-use form with professional styling
- API endpoint for portfolio generation (ready for AI integration)

## Getting Started

### Installation

```bash
npm install
```

### Running the Application

```bash
npm start
```

The application will start on port 3000. Visit `http://localhost:3000` in your browser.

### On Replit

Simply click the "Run" button - the `.replit` configuration file handles everything automatically.

## Project Structure

```
freelanceforge/
├── server.js           # Express server
├── package.json        # Dependencies and scripts
├── .replit            # Replit configuration
├── replit.nix         # Replit environment setup
└── public/            # Frontend files
    ├── index.html     # Main HTML page
    ├── styles.css     # Styling
    └── script.js      # Client-side JavaScript
```

## API Endpoints

### POST /api/generate-portfolio

Generate a portfolio with the provided data.

**Request Body:**
```json
{
  "name": "John Doe",
  "title": "Full Stack Developer",
  "bio": "Experienced developer with passion for clean code",
  "skills": ["JavaScript", "Python", "React"],
  "experience": 5
}
```

**Response:**
```json
{
  "success": true,
  "portfolio": {
    "name": "John Doe",
    "title": "Full Stack Developer",
    "skills": ["JavaScript", "Python", "React"],
    "experience": 5,
    "bio": "Experienced developer with passion for clean code",
    "generatedAt": "2024-01-03T12:00:00.000Z"
  }
}
```

## Future Enhancements

- AI-powered bio and skill suggestions
- Multiple portfolio templates
- Export to PDF/HTML
- Portfolio hosting and sharing
- Integration with LinkedIn and other platforms
- Project showcase section
- Testimonials and recommendations

## Tech Stack

- **Backend:** Node.js + Express
- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Platform:** Replit

## License

ISC
