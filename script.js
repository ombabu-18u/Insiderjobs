// // JavaScript will be added as we build
// console.log('Insiderjobs website loaded');


// Insiderjobs Website Interactions

console.log('Insiderjobs website loaded successfully!');

// Smooth scrolling for buttons
document.querySelectorAll('.learn-btn, .apply-btn').forEach(button => {
    button.addEventListener('click', function() {
        const jobCard = this.closest('.job-card');
        const jobTitle = jobCard.querySelector('.job-title').textContent;
        
        if (this.classList.contains('apply-btn')) {
            alert(`You clicked Apply now for: ${jobTitle}\nThis would connect to the application form.`);
        } else {
            alert(`You clicked Learn more about: ${jobTitle}\nThis would show more job details.`);
        }
    });
});

// Search button interaction
document.querySelector('.search-btn').addEventListener('click', function() {
    const searchInput = document.querySelector('.search-box input:first-child').value;
    const locationInput = document.querySelector('.search-box input:last-child').value;
    
    if (searchInput || locationInput) {
        alert(`Searching for: ${searchInput || 'all jobs'} in ${locationInput || 'all locations'}`);
    } else {
        alert('Please enter a job title or location to search.');
    }
});

// Category card interaction
document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', function() {
        const category = this.querySelector('h3').textContent;
        alert(`Browse all ${category} jobs`);
    });
});

// Login button interaction
document.querySelector('.login-btn').addEventListener('click', function() {
    alert('Login functionality would open here');
});

// Recruiter login link
document.querySelector('.recruiter-link').addEventListener('click', function(e) {
    e.preventDefault();
    alert('Recruiter login portal would open here');
});

// App button interactions
document.querySelectorAll('.app-btn').forEach(button => {
    button.addEventListener('click', function() {
        const store = this.classList.contains('google-btn') ? 'Google Play' : 'App Store';
        alert(`Download from ${store} (would link to app store)`);
    });
});

// Add hover animation to job cards
const jobCards = document.querySelectorAll('.job-card');
jobCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s ease';
    });
});

// Current year in footer (optional enhancement)
const currentYear = new Date().getFullYear();
const copyright = document.querySelector('.footer-copyright p');
if (copyright) {
    copyright.innerHTML = copyright.innerHTML.replace('@GreatStack.dev', `@GreatStack.dev ${currentYear}`);
}