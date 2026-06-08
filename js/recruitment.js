/**
 * HexStarHR - Recruitment JavaScript
 * Handles job application form validation and submission.
 */

// ============================================
// JOB APPLICATION FORM
// ============================================

/**
 * Handles the job application form submission with validation.
 */
function handleApplicationForm(event) {
  event.preventDefault();

  const fullName = document.getElementById('appFullName');
  const email = document.getElementById('appEmail');
  const phone = document.getElementById('appPhone');
  const position = document.getElementById('appPosition');
  const resume = document.getElementById('appResume');
  const coverLetter = document.getElementById('appCoverLetter');

  let isValid = true;
  isValid = validateField(fullName, 'appNameError', isNotEmpty) && isValid;
  isValid = validateField(email, 'appEmailError', isValidEmail) && isValid;
  isValid = validateField(phone, 'appPhoneError', isValidPhone) && isValid;
  isValid = validateField(position, 'appPositionError', isNotEmpty) && isValid;

  // Validate resume file is selected
  if (!resume.files || resume.files.length === 0) {
    document.getElementById('appResumeError').classList.add('show');
    resume.classList.add('error');
    isValid = false;
  } else {
    document.getElementById('appResumeError').classList.remove('show');
    resume.classList.remove('error');
  }

  if (!isValid) return;

  // Simulate storing the application (in a real app, this would go to a server)
  const application = {
    fullName: fullName.value.trim(),
    email: email.value.trim(),
    phone: phone.value.trim(),
    position: position.value,
    coverLetter: coverLetter.value.trim(),
    submittedAt: new Date().toLocaleString()
  };

  console.log('Application submitted:', application);

  showSuccessMessage('appSuccessMsg');
  event.target.reset();
}

// ============================================
// INITIALIZE RECRUITMENT PAGE
// ============================================

document.addEventListener('DOMContentLoaded', function () {
  const appForm = document.getElementById('applicationForm');
  if (appForm) {
    appForm.addEventListener('submit', handleApplicationForm);
  }
});
