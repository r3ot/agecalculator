// Age Calculator App - JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const form = document.getElementById('ageForm');
    const dayInput = document.getElementById('day');
    const monthInput = document.getElementById('month');
    const yearInput = document.getElementById('year');
    const dayError = document.getElementById('dayError');
    const monthError = document.getElementById('monthError');
    const yearError = document.getElementById('yearError');
    const results = document.getElementById('results');
    const yearsDisplay = document.getElementById('years');
    const monthsDisplay = document.getElementById('months');
    const daysDisplay = document.getElementById('days');

    // Clear all error states
    function clearErrors() {
        dayInput.classList.remove('error');
        monthInput.classList.remove('error');
        yearInput.classList.remove('error');
        dayError.textContent = '';
        monthError.textContent = '';
        yearError.textContent = '';
    }

    // Show error on specific input
    function showError(input, errorElement, message) {
        input.classList.add('error');
        errorElement.textContent = message;
    }

    // Validate if date is valid
    function isValidDate(day, month, year) {
        const date = new Date(year, month - 1, day);
        return date.getFullYear() === year &&
               date.getMonth() === month - 1 &&
               date.getDate() === day;
    }

    // Calculate age in years, months, days
    function calculateAge(day, month, year) {
        const today = new Date();
        const birthDate = new Date(year, month - 1, day);

        let years = today.getFullYear() - birthDate.getFullYear();
        let months = today.getMonth() - birthDate.getMonth();
        let days = today.getDate() - birthDate.getDate();

        // Adjust for negative days
        if (days < 0) {
            months--;
            const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
            days += lastMonth.getDate();
        }

        // Adjust for negative months
        if (months < 0) {
            years--;
            months += 12;
        }

        return { years, months, days };
    }

    // Animate number counting up
    function animateNumber(element, target) {
        let current = 0;
        const duration = 1000;
        const step = target / (duration / 16);

        function update() {
            current += step;
            if (current < target) {
                element.textContent = Math.floor(current);
                requestAnimationFrame(update);
            } else {
                element.textContent = target;
            }
        }

        update();
    }

    // Handle form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        clearErrors();
        results.classList.remove('visible');

        const day = parseInt(dayInput.value);
        const month = parseInt(monthInput.value);
        const year = parseInt(yearInput.value);
        const today = new Date();

        let hasError = false;

        // Validate empty fields
        if (!dayInput.value || dayInput.value === '') {
            showError(dayInput, dayError, 'This field is required');
            hasError = true;
        }
        if (!monthInput.value || monthInput.value === '') {
            showError(monthInput, monthError, 'This field is required');
            hasError = true;
        }
        if (!yearInput.value || yearInput.value === '') {
            showError(yearInput, yearError, 'This field is required');
            hasError = true;
        }

        if (hasError) return;

        // Validate day range
        if (day < 1 || day > 31) {
            showError(dayInput, dayError, 'Must be a valid day');
            hasError = true;
        }

        // Validate month range
        if (month < 1 || month > 12) {
            showError(monthInput, monthError, 'Must be a valid month');
            hasError = true;
        }

        // Validate year is not in future
        if (year > today.getFullYear()) {
            showError(yearInput, yearError, 'Must be in the past');
            hasError = true;
        }

        // Check if date is in current year but future
        if (year === today.getFullYear()) {
            const currentMonth = today.getMonth() + 1;
            if (month > currentMonth) {
                showError(monthInput, monthError, 'Must be in the past');
                hasError = true;
            }
            if (month === currentMonth && day > today.getDate()) {
                showError(dayInput, dayError, 'Must be in the past');
                hasError = true;
            }
        }

        if (hasError) return;

        // Validate actual date (e.g., 31/04/1991)
        if (!isValidDate(day, month, year)) {
            showError(dayInput, dayError, 'Must be a valid date');
            hasError = true;
        }

        if (hasError) return;

        // Calculate age
        const age = calculateAge(day, month, year);

        // Show results with animation
        results.classList.add('visible');
        animateNumber(yearsDisplay, age.years);
        animateNumber(monthsDisplay, age.months);
        animateNumber(daysDisplay, age.days);
    });

    // Clear error on input change
    const inputs = [dayInput, monthInput, yearInput];
    inputs.forEach(function(input) {
        input.addEventListener('input', function() {
            this.classList.remove('error');
            const errorElement = document.getElementById(this.id + 'Error');
            if (errorElement) {
                errorElement.textContent = '';
            }
        });
    });
});