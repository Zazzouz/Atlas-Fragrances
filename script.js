/**
 * Atlas Fragrances - Main JavaScript
 * Handles mobile navigation and contact form validation
 */

document.addEventListener('DOMContentLoaded', function() {
    initMobileNav();
    initContactForm();
});

/**
 * Mobile Navigation Toggle
 */
function initMobileNav() {
    const navToggle = document.querySelector('.nav-toggle');
    const nav = document.querySelector('.nav');

    if (!navToggle || !nav) return;

    navToggle.addEventListener('click', function() {
        const isOpen = navToggle.getAttribute('aria-expanded') === 'true';

        navToggle.setAttribute('aria-expanded', !isOpen);
        nav.classList.toggle('open');

        // Prevent body scroll when menu is open
        document.body.style.overflow = isOpen ? '' : 'hidden';
    });

    // Close menu when clicking a link
    nav.querySelectorAll('.nav-link').forEach(function(link) {
        link.addEventListener('click', function() {
            navToggle.setAttribute('aria-expanded', 'false');
            nav.classList.remove('open');
            document.body.style.overflow = '';
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
        if (!nav.contains(event.target) && !navToggle.contains(event.target)) {
            navToggle.setAttribute('aria-expanded', 'false');
            nav.classList.remove('open');
            document.body.style.overflow = '';
        }
    });

    // Close menu on escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && nav.classList.contains('open')) {
            navToggle.setAttribute('aria-expanded', 'false');
            nav.classList.remove('open');
            document.body.style.overflow = '';
            navToggle.focus();
        }
    });
}

/**
 * Contact Form Validation
 */
function initContactForm() {
    const form = document.getElementById('contact-form');
    const successMessage = document.getElementById('form-success');

    if (!form || !successMessage) return;

    form.addEventListener('submit', function(event) {
        event.preventDefault();

        // Clear previous errors
        clearErrors();

        // Validate form
        const isValid = validateForm();

        if (isValid) {
            // Hide form and show success message
            form.classList.add('hidden');
            successMessage.classList.remove('hidden');

            // Scroll to success message
            successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    });

    // Real-time validation on blur
    const inputs = form.querySelectorAll('input, textarea');
    inputs.forEach(function(input) {
        input.addEventListener('blur', function() {
            validateField(input);
        });

        // Clear error on input
        input.addEventListener('input', function() {
            clearFieldError(input);
        });
    });
}

/**
 * Validate all form fields
 */
function validateForm() {
    const nameField = document.getElementById('name');
    const emailField = document.getElementById('email');
    const messageField = document.getElementById('message');

    let isValid = true;

    if (!validateField(nameField)) isValid = false;
    if (!validateField(emailField)) isValid = false;
    if (!validateField(messageField)) isValid = false;

    return isValid;
}

/**
 * Validate a single field
 */
function validateField(field) {
    const value = field.value.trim();
    const fieldId = field.id;
    const errorElement = document.getElementById(fieldId + '-error');

    // Check required fields
    if (field.hasAttribute('required') && !value) {
        showError(field, errorElement, 'This field is required.');
        return false;
    }

    // Email validation
    if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            showError(field, errorElement, 'Please enter a valid email address.');
            return false;
        }
    }

    // Clear error if valid
    clearFieldError(field);
    return true;
}

/**
 * Show error for a field
 */
function showError(field, errorElement, message) {
    field.classList.add('error');
    if (errorElement) {
        errorElement.textContent = message;
    }
}

/**
 * Clear error for a field
 */
function clearFieldError(field) {
    field.classList.remove('error');
    const errorElement = document.getElementById(field.id + '-error');
    if (errorElement) {
        errorElement.textContent = '';
    }
}

/**
 * Clear all form errors
 */
function clearErrors() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.querySelectorAll('.error').forEach(function(el) {
        el.classList.remove('error');
    });

    form.querySelectorAll('.error-message').forEach(function(el) {
        el.textContent = '';
    });
}
