document.getElementById('portfolioForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('name').value,
        title: document.getElementById('title').value,
        bio: document.getElementById('bio').value,
        skills: document.getElementById('skills').value.split(',').map(s => s.trim()),
        experience: parseInt(document.getElementById('experience').value)
    };
    
    try {
        const response = await fetch('/api/generate-portfolio', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });
        
        const result = await response.json();
        
        if (result.success) {
            displayPortfolio(result.portfolio);
        } else {
            alert('Error generating portfolio: ' + result.error);
        }
    } catch (error) {
        alert('Error: ' + error.message);
    }
});

function displayPortfolio(portfolio) {
    const previewContainer = document.getElementById('previewContainer');
    const portfolioPreview = document.getElementById('portfolioPreview');
    
    const skillsHTML = portfolio.skills.map(skill => 
        `<span class="skill-tag">${skill}</span>`
    ).join('');
    
    portfolioPreview.innerHTML = `
        <h3>${portfolio.name}</h3>
        <div class="title">${portfolio.title}</div>
        <div class="bio">${portfolio.bio}</div>
        <div class="experience-badge">
            ${portfolio.experience} ${portfolio.experience === 1 ? 'Year' : 'Years'} of Experience
        </div>
        <div class="skills">
            <h4>Skills & Expertise</h4>
            ${skillsHTML}
        </div>
    `;
    
    document.querySelector('.form-container').style.display = 'none';
    previewContainer.style.display = 'block';
}

function resetForm() {
    document.getElementById('portfolioForm').reset();
    document.querySelector('.form-container').style.display = 'block';
    document.getElementById('previewContainer').style.display = 'none';
}
