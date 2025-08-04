// Part 1: JavaScript Event Handling and Interactive Elements

// Theme Toggle Functionality
const themeToggle = document.getElementById('themeToggle');

// Check for saved theme preference or respect OS preference
const savedTheme = localStorage.getItem('theme');
const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');

// Apply saved theme or OS preference
if (savedTheme === 'dark' || (!savedTheme && prefersDarkScheme.matches)) {
    document.body.classList.add('dark-mode');
}

// Toggle theme when button is clicked
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    
    // Save theme preference
    if (document.body.classList.contains('dark-mode')) {
        localStorage.setItem('theme', 'dark');
    } else {
        localStorage.setItem('theme', 'light');
    }
});

// Part 2: Building Interactive Elements

// Interactive Counter
const countElement = document.getElementById('count');
const incrementButton = document.getElementById('increment');
const decrementButton = document.getElementById('decrement');
const resetButton = document.getElementById('reset');

let count = 0;

// Update count display
function updateCount() {
    countElement.textContent = count;
    
    // Add visual feedback based on count value
    if (count > 0) {
        countElement.style.color = '#27ae60';
    } else if (count < 0) {
        countElement.style.color = '#e74c3c';
    } else {
        countElement.style.color = '';
    }
}

// Increment button event
incrementButton.addEventListener('click', () => {
    count++;
    updateCount();
});

// Decrement button event
decrementButton.addEventListener('click', () => {
    count--;
    updateCount();
});

// Reset button event
resetButton.addEventListener('click', () => {
    count = 0;
    updateCount();
});

// Collapsible FAQ Section
const faqQuestions = document.querySelectorAll('.faq-question');

// Add event listeners to all FAQ questions
faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
        // Toggle the active class on the answer
        const answer = question.nextElementSibling;
        answer.classList.toggle('active');
        
        // Optional: Close other open FAQs when opening a new one
        // Uncomment the following code if you want this behavior:
        /*
        faqQuestions.forEach(otherQuestion => {
            if (otherQuestion !== question) {
                const otherAnswer = otherQuestion.nextElementSibling;
                otherAnswer.classList.remove('active');
            }
        });
        */
    });
});

// Part 3: Form Validation with JavaScript

const userForm = document.getElementById('userForm');

// Form submission event
userForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Prevent default form submission
    
    // Get form values
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    // Reset previous error messages
    clearErrors();
    
    // Validate form
    let isValid = true;
    
    // Name validation
    if (name === '') {
        showError('nameError', 'Name is required');
        isValid = false;
    } else if (name.length < 2) {
        showError('nameError', 'Name must be at least 2 characters');
        isValid = false;
    }
    
    // Email validation
    if (email === '') {
        showError('emailError', 'Email is required');
        isValid = false;
    } else if (!isValidEmail(email)) {
        showError('emailError', 'Please enter a valid email address');
        isValid = false;
    }
    
    // Password validation
    if (password === '') {
        showError('passwordError', 'Password is required');
        isValid = false;
    } else if (password.length < 6) {
        showError('passwordError', 'Password must be at least 6 characters');
        isValid = false;
    }
    
    // Confirm password validation
    if (confirmPassword === '') {
        showError('confirmPasswordError', 'Please confirm your password');
        isValid = false;
    } else if (password !== confirmPassword) {
        showError('confirmPasswordError', 'Passwords do not match');
        isValid = false;
    }
    
    // If form is valid, show success message
    if (isValid) {
        showSuccess();
        // In a real application, you would submit the form data to a server here
        // For this example, we'll just reset the form
        userForm.reset();
    }
});

// Helper function to show error messages
function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    errorElement.textContent = message;
}

// Helper function to clear all error messages
function clearErrors() {
    const errorElements = document.querySelectorAll('.error');
    errorElements.forEach(element => {
        element.textContent = '';
    });
}

// Helper function to show success message
function showSuccess() {
    const successMessage = document.getElementById('successMessage');
    successMessage.style.display = 'block';
    
    // Hide success message after 3 seconds
    setTimeout(() => {
        successMessage.style.display = 'none';
    }, 3000);
}

// Helper function to validate email format
function isValidEmail(email) {
    // Regular expression for email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Real-time validation as user types (optional enhancement)
const formInputs = document.querySelectorAll('#userForm input');

formInputs.forEach(input => {
    input.addEventListener('blur', () => {
        // Trigger validation for the specific field when it loses focus
        validateField(input);
    });
});

// Validate individual field
function validateField(field) {
    const fieldName = field.name;
    const value = field.value.trim();
    
    // Clear previous error for this field
    const errorElement = document.getElementById(fieldName + 'Error');
    if (errorElement) {
        errorElement.textContent = '';
    }
    
    // Validate based on field name
    switch (fieldName) {
        case 'name':
            if (value === '') {
                showError('nameError', 'Name is required');
            } else if (value.length < 2) {
                showError('nameError', 'Name must be at least 2 characters');
            }
            break;
        case 'email':
            if (value === '') {
                showError('emailError', 'Email is required');
            } else if (!isValidEmail(value)) {
                showError('emailError', 'Please enter a valid email address');
            }
            break;
        case 'password':
            if (value === '') {
                showError('passwordError', 'Password is required');
            } else if (value.length < 6) {
                showError('passwordError', 'Password must be at least 6 characters');
            }
            break;
        case 'confirmPassword':
            const password = document.getElementById('password').value;
            if (value === '') {
                showError('confirmPasswordError', 'Please confirm your password');
            } else if (value !== password) {
                showError('confirmPasswordError', 'Passwords do not match');
            }
            break;
    }
}
