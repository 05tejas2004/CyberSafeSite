// Password Strength Checker
function checkPasswordStrength(password) {
    let strength = 0;
    let feedback = [];
    
    if (password.length >= 8) {
        strength++;
    } else {
        feedback.push("Use at least 8 characters");
    }
    
    if (password.match(/[a-z]/) && password.match(/[A-Z]/)) {
        strength++;
    } else {
        feedback.push("Use uppercase and lowercase letters");
    }
    
    if (password.match(/\d/)) {
        strength++;
    } else {
        feedback.push("Include numbers");
    }
    
    if (password.match(/[^a-zA-Z0-9]/)) {
        strength++;
    } else {
        feedback.push("Include special characters");
    }
    
    return { strength, feedback };
}

// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', () => {
    console.log('CyberSafe Website Loaded');
});