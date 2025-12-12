document.addEventListener('DOMContentLoaded', function() {
    // A. Create a “Change Theme” Button (Dark Mode / Light Mode)
    const themeBtn = document.getElementById('themeBtn');
    const body = document.body;

    function toggleTheme() {
        body.classList.toggle('dark-mode');
        if (body.classList.contains('dark-mode')) {
            themeBtn.textContent = 'Toggle Light Mode';
        } else {
            themeBtn.textContent = 'Toggle Dark Mode';
        }
    }

    themeBtn.addEventListener('click', toggleTheme);

    // B. Add “Edit Job Title” Feature
    const editJobBtn = document.getElementById('editJobBtn');
    const jobTitleElement = document.getElementById('jobTitle');

    function editJobTitle() {
        const currentTitle = jobTitleElement.textContent;
        const newTitle = prompt('Enter your new Job Title/Status:', currentTitle);
        if (newTitle !== null && newTitle.trim() !== '') {
            jobTitleElement.textContent = newTitle.trim();
        } else if (newTitle !== null) {
            alert('Job title update cancelled or left blank.');
        }
    }

    editJobBtn.addEventListener('click', editJobTitle);

    // C. Add “Show/Hide Skills” Feature
    const toggleSkillsBtn = document.getElementById('toggleSkillsBtn');
    const skillsSection = document.getElementById('skillsSection');

    function toggleSkills() {
        if (skillsSection.style.display === 'none') {
            skillsSection.style.display = 'block'; // SHOW
            toggleSkillsBtn.textContent = 'Hide Skills';
        } else {
            skillsSection.style.display = 'none'; // HIDE
            toggleSkillsBtn.textContent = 'Show Skills';
        }
    }

    toggleSkillsBtn.addEventListener('click', toggleSkills);
    
    // D. Add a “Live Character Counter” to the Message Textarea
    
    const msgBox = document.getElementById('msgBox');
    const counterSpan = document.getElementById('counter');
    const maxLength = parseInt(msgBox.getAttribute('maxlength')); 

    function updateCounter() {
        const currentLength = msgBox.value.length;
        const charsLeft = maxLength - currentLength;
        counterSpan.textContent = charsLeft;
    }

    msgBox.addEventListener('keyup', updateCounter);


    // F. Automatically Display Today’s Date in Footer
    const dateDisplay = document.getElementById('dateDisplay');
    const today = new Date();
    const options = { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' };
    const formattedDate = today.toLocaleDateString('en-US', options);

    dateDisplay.textContent = formattedDate;


    // G. Extra Feature: Greeting Based on Time
    const greetingElement = document.getElementById('greetingMessage');
    const hour = today.getHours(); 
    let greeting;

    if (hour < 12) {
        greeting = 'Good Morning! Lets start the day strong.';
    } else if (hour < 18) {
        greeting = 'Good Afternoon! Hope youre having a great day.';
    } else {
        greeting = 'Good Evening! Thanks for visiting my profile.';
    }

    greetingElement.textContent = greeting;
    
}); 

function validateForm() {
    const nameField = document.getElementById('nameField').value;
    const emailField = document.getElementById('emailField').value;

    if (nameField.trim() === '') {
        alert('Validation Error: The Name field cannot be empty!');
        return false; 
    }

    if (emailField.trim() === '' || !emailField.includes('@') || !emailField.includes('.')) {
        alert('Validation Error: Please enter a valid email address.');
        return false;
    }

    alert('Form validated successfully! Your message is ready to send.');
    return false; 
}