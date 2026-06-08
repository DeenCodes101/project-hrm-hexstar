/**
 * HexStarHR Management System - Main JavaScript
 * Handles navigation, dashboard stats, and shared utilities.
 */

// ============================================
// MOBILE NAVIGATION (Hamburger Menu)
// ============================================

/**
 * Toggles the mobile navigation menu open/closed.
 * Called when the hamburger button is clicked.
 */
function initMobileNav() {
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  if (!navToggle || !navMenu) return;

  // Toggle menu when hamburger is clicked
  navToggle.addEventListener('click', function () {
    navMenu.classList.toggle('active');

    // Change icon between bars and X
    const icon = navToggle.querySelector('i');
    if (navMenu.classList.contains('active')) {
      icon.classList.remove('fa-bars');
      icon.classList.add('fa-times');
    } else {
      icon.classList.remove('fa-times');
      icon.classList.add('fa-bars');
    }
  });

  // Close menu when a nav link is clicked (mobile)
  const navLinks = navMenu.querySelectorAll('.nav-link');
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      navMenu.classList.remove('active');
      const icon = navToggle.querySelector('i');
      icon.classList.remove('fa-times');
      icon.classList.add('fa-bars');
    });
  });
}

// ============================================
// DASHBOARD STATISTICS
// ============================================

/**
 * Simulated data for dashboard statistics.
 * In a real application, this would come from a database.
 */
const dashboardData = {
  totalEmployees: 24,
  departments: 6,
  newApplicants: 12,
  attendanceRate: 94
};

/**
 * Updates the dashboard stat cards on the home page.
 * Animates numbers counting up for a polished effect.
 */
function initDashboardStats() {
  const statElements = {
    totalEmployees: document.getElementById('statEmployees'),
    departments: document.getElementById('statDepartments'),
    newApplicants: document.getElementById('statApplicants'),
    attendanceRate: document.getElementById('statAttendance')
  };

  // Only run if we're on the home page with stat elements
  if (!statElements.totalEmployees) return;

  // Animate each stat number counting up
  animateCounter(statElements.totalEmployees, dashboardData.totalEmployees);
  animateCounter(statElements.departments, dashboardData.departments);
  animateCounter(statElements.newApplicants, dashboardData.newApplicants);
  animateCounter(statElements.attendanceRate, dashboardData.attendanceRate, '%');
}

/**
 * Animates a number counting from 0 to the target value.
 * @param {HTMLElement} element - The element to update
 * @param {number} target - The final number to display
 * @param {string} suffix - Optional suffix (e.g., '%')
 */
function animateCounter(element, target, suffix = '') {
  let current = 0;
  const increment = Math.ceil(target / 40);
  const timer = setInterval(function () {
    current += increment;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    element.textContent = current + suffix;
  }, 30);
}

// ============================================
// FORM VALIDATION UTILITY
// ============================================

/**
 * Validates a single form field and shows/hides error message.
 * @param {HTMLElement} input - The input element to validate
 * @param {string} errorId - ID of the error message element
 * @param {Function} validationFn - Function that returns true if valid
 * @returns {boolean} Whether the field is valid
 */
function validateField(input, errorId, validationFn) {
  const errorElement = document.getElementById(errorId);
  const isValid = validationFn(input.value.trim());

  if (!isValid) {
    input.classList.add('error');
    if (errorElement) errorElement.classList.add('show');
    return false;
  }

  input.classList.remove('error');
  if (errorElement) errorElement.classList.remove('show');
  return true;
}

/**
 * Checks if a value is not empty.
 */
function isNotEmpty(value) {
  return value.length > 0;
}

/**
 * Validates email format using a simple regex pattern.
 */
function isValidEmail(value) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(value);
}

/**
 * Validates phone number (at least 10 digits).
 */
function isValidPhone(value) {
  const phonePattern = /^[\d\s\-+()]{10,}$/;
  return phonePattern.test(value);
}

/**
 * Shows a success message element for a few seconds.
 * @param {string} elementId - ID of the success message element
 * @param {number} duration - How long to show (milliseconds)
 */
function showSuccessMessage(elementId, duration = 4000) {
  const message = document.getElementById(elementId);
  if (!message) return;

  message.classList.add('show');
  setTimeout(function () {
    message.classList.remove('show');
  }, duration);
}

// ============================================
// INITIALIZE ON PAGE LOAD
// ============================================

document.addEventListener('DOMContentLoaded', function () {
  initMobileNav();
  initDashboardStats();
});
