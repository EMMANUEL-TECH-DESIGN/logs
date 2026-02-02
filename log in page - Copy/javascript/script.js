        // Current page tracking
        let currentPage = 1;
        const totalPages = 8;
        
        // DOM Elements
        const pages = document.querySelectorAll('.card');
        const progressSteps = document.querySelectorAll('.step');
        const backBtn = document.getElementById('backBtn');
        const forwardBtn = document.getElementById('forwardBtn');
        const signUpBtn = document.getElementById('signUpBtn');
        const nextFromEmail = document.getElementById('nextFromEmail');
        const nextFromMobile = document.getElementById('nextFromMobile');
        const nextFromPassword = document.getElementById('nextFromPassword');
        const nextFromName = document.getElementById('nextFromName');
        const nextFromDOB = document.getElementById('nextFromDOB');
        const nextFromGender = document.getElementById('nextFromGender');
        const useMobileLink = document.getElementById('useMobileLink');
        const useEmailLink = document.getElementById('useEmailLink');
        const saveBtn = document.getElementById('saveBtn');
        const notNowBtn = document.getElementById('notNowBtn');
        
        // Form inputs
        const emailInput = document.getElementById('email');
        const mobileInput = document.getElementById('mobile');
        const passwordInput = document.getElementById('password');
        const firstNameInput = document.getElementById('firstName');
        const lastNameInput = document.getElementById('lastName');
        const displayName = document.getElementById('displayName');
        const ageDisplay = document.getElementById('ageDisplay');
        
        // Error elements
        const emailError = document.getElementById('emailError');
        const mobileError = document.getElementById('mobileError');
        const passwordError = document.getElementById('passwordError');
        const firstNameError = document.getElementById('firstNameError');
        const lastNameError = document.getElementById('lastNameError');
        const dobError = document.getElementById('dobError');
        const ageWarning = document.getElementById('ageWarning');
        
        // Gender options
        const genderOptions = document.querySelectorAll('.gender-option');
        
        // Calculate age from date of birth
        function calculateAge(birthDate) {
            const today = new Date();
            let age = today.getFullYear() - birthDate.getFullYear();
            const monthDiff = today.getMonth() - birthDate.getMonth();
            
            if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
                age--;
            }
            
            return age;
        }
        
        // Check if user is 18 or older
        function isUser18OrOlder(birthDate) {
            return calculateAge(birthDate) >= 18;
        }
        
        // Format date for display
        function formatDate(month, day, year) {
            if (!month || !day || !year) return "Select your date of birth";
            
            const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
            const monthName = monthNames[parseInt(month) - 1];
            return `${monthName} ${day}, ${year}`;
        }
        
        // Update age display
        function updateAgeDisplay() {
            const month = document.getElementById('birthMonth').value;
            const day = document.getElementById('birthDay').value;
            const year = document.getElementById('birthYear').value;
            
            if (month && day && year) {
                const birthDate = new Date(year, month - 1, day);
                const age = calculateAge(birthDate);
                const formattedDate = formatDate(month, day, year);
                
                ageDisplay.innerHTML = `<strong>${formattedDate}</strong> (${age} years old)`;
                
                // Show warning if under 18
                if (age < 18) {
                    ageWarning.style.display = 'block';
                } else {
                    ageWarning.style.display = 'none';
                }
            } else {
                ageDisplay.textContent = "Select your date of birth";
                ageWarning.style.display = 'none';
            }
        }
        
        // Initialize the date selectors
        function initializeDateSelectors() {
            // Populate days (1-31)
            const daySelect = document.getElementById('birthDay');
            for (let i = 1; i <= 31; i++) {
                const day = i < 10 ? '0' + i : i.toString();
                const option = document.createElement('option');
                option.value = day;
                option.textContent = day;
                daySelect.appendChild(option);
            }
            
            // Populate years (1905-current year)
            const yearSelect = document.getElementById('birthYear');
            const currentYear = new Date().getFullYear();
            for (let i = currentYear; i >= 1905; i--) {
                const option = document.createElement('option');
                option.value = i;
                option.textContent = i;
                yearSelect.appendChild(option);
            }
            
            // Set default to 2006 (18 years old from 2024)
            const defaultYear = new Date().getFullYear() - 18;
            document.getElementById('birthMonth').value = '01';
            document.getElementById('birthDay').value = '01';
            document.getElementById('birthYear').value = defaultYear;
            
            // Add event listeners for date change
            document.getElementById('birthMonth').addEventListener('change', updateAgeDisplay);
            document.getElementById('birthDay').addEventListener('change', updateAgeDisplay);
            document.getElementById('birthYear').addEventListener('change', updateAgeDisplay);
            
            // Update initial display
            updateAgeDisplay();
        }
        
        // Show a specific page
        function showPage(pageNumber) {
            // Don't go out of bounds
            if (pageNumber < 1 || pageNumber > totalPages) return;
            
            // Update current page
            currentPage = pageNumber;
            
            // Hide all pages
            pages.forEach(page => page.classList.add('hidden'));
            
            // Show the requested page
            document.getElementById(`page${pageNumber}`).classList.remove('hidden');
            
            // Update progress bar
            updateProgressBar();
            
            // Update navigation buttons
            updateNavigationButtons();
        }
        
        // Update progress bar
        function updateProgressBar() {
            progressSteps.forEach(step => {
                step.classList.remove('active', 'completed');
                const stepNumber = parseInt(step.getAttribute('data-step'));
                
                if (stepNumber < currentPage) {
                    step.classList.add('completed');
                } else if (stepNumber === currentPage) {
                    step.classList.add('active');
                }
            });
        }
        
        // Update navigation buttons state
        function updateNavigationButtons() {
            // Back button disabled on first page
            backBtn.disabled = currentPage === 1;
            
            // Forward button disabled on last page
            forwardBtn.disabled = currentPage === totalPages;
        }
        
        // Go to previous page
        function goBack() {
            if (currentPage > 1) {
                showPage(currentPage - 1);
            }
        }
        
        // Go to next page (with validation for current page)
        function goForward() {
            if (currentPage < totalPages) {
                // Validate current page before proceeding
                if (!validateCurrentPage()) {
                    return;
                }
                showPage(currentPage + 1);
            }
        }
        
        // Validate email
        function validateEmail(email) {
            const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return re.test(email);
        }
        
        // Validate mobile number (simple validation)
        function validateMobile(mobile) {
            const re = /^[\+]?[1-9][\d]{0,15}$/;
            return re.test(mobile.replace(/\D/g, ''));
        }
        
        // Validate password
        function validatePassword(password) {
            return password.length >= 6;
        }
        
        // Validate name
        function validateName(name) {
            return name.trim().length > 0;
        }
        
        // Validate date of birth
        function validateDOB() {
            const month = document.getElementById('birthMonth').value;
            const day = document.getElementById('birthDay').value;
            const year = document.getElementById('birthYear').value;
            
            // Check if all fields are filled
            if (!month || !day || !year) {
                return false;
            }
            
            // Create date object
            const birthDate = new Date(year, month - 1, day);
            
            // Check if date is valid
            if (isNaN(birthDate.getTime())) {
                return false;
            }
            
            // Check if user is 18 or older
            return isUser18OrOlder(birthDate);
        }
        
        // Validate current page before proceeding
        function validateCurrentPage() {
            let isValid = true;
            
            // Clear all errors first
            const errors = document.querySelectorAll('.error');
            errors.forEach(error => error.style.display = 'none');
            
            ageWarning.style.display = 'none';
            
            // Validate based on current page
            switch(currentPage) {
                case 2: // Email page
                    const email = emailInput.value.trim();
                    if (!validateEmail(email)) {
                        emailError.style.display = 'block';
                        isValid = false;
                    }
                    break;
                    
                case 3: // Mobile page
                    const mobile = mobileInput.value.trim();
                    if (!validateMobile(mobile)) {
                        mobileError.style.display = 'block';
                        isValid = false;
                    }
                    break;
                    
                case 4: // Password page
                    const password = passwordInput.value;
                    if (!validatePassword(password)) {
                        passwordError.style.display = 'block';
                        isValid = false;
                    }
                    break;
                    
                case 5: // Name page
                    const firstName = firstNameInput.value.trim();
                    const lastName = lastNameInput.value.trim();
                    
                    if (!validateName(firstName)) {
                        firstNameError.style.display = 'block';
                        isValid = false;
                    }
                    
                    if (!validateName(lastName)) {
                        lastNameError.style.display = 'block';
                        isValid = false;
                    }
                    
                    if (isValid) {
                        // Update display name for the save login page
                        displayName.textContent = `${firstName} ${lastName}`;
                    }
                    break;
                    
                case 6: // Date of birth page
                    const month = document.getElementById('birthMonth').value;
                    const day = document.getElementById('birthDay').value;
                    const year = document.getElementById('birthYear').value;
                    
                    // Check if all fields are filled
                    if (!month || !day || !year) {
                        dobError.style.display = 'block';
                        isValid = false;
                        break;
                    }
                    
                    // Create date object
                    const birthDate = new Date(year, month - 1, day);
                    
                    // Check if date is valid
                    if (isNaN(birthDate.getTime())) {
                        dobError.style.display = 'block';
                        isValid = false;
                        break;
                    }
                    
                    // Check if user is 18 or older
                    if (!isUser18OrOlder(birthDate)) {
                        ageWarning.style.display = 'block';
                        isValid = false;
                        // Update age display to show current age
                        updateAgeDisplay();
                    }
                    break;
                    
                case 7: // Gender page
                    // Check if a gender is selected
                    const selectedGender = document.querySelector('input[name="gender"]:checked');
                    if (!selectedGender) {
                        // If no gender selected, select "More options" by default
                        document.getElementById('moreOption').click();
                    }
                    break;
            }
            
            return isValid;
        }
        
        // Initialize event listeners
        function initEventListeners() {
            // Navigation buttons
            backBtn.addEventListener('click', goBack);
            forwardBtn.addEventListener('click', goForward);
            
            // Keyboard navigation
            document.addEventListener('keydown', (e) => {
                // Don't navigate if user is typing in an input field
                if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') {
                    return;
                }
                
                // Left arrow key to go back
                if (e.key === 'ArrowLeft' || e.key === 'Left') {
                    goBack();
                    e.preventDefault();
                }
                
                // Right arrow key to go forward
                if (e.key === 'ArrowRight' || e.key === 'Right') {
                    goForward();
                    e.preventDefault();
                }
            });
            
            // Start sign up process
            signUpBtn.addEventListener('click', () => showPage(2));
            
            // Email page
            nextFromEmail.addEventListener('click', () => {
                if (validateCurrentPage()) {
                    showPage(4); // Skip to password page
                }
            });
            
            // Mobile page
            nextFromMobile.addEventListener('click', () => {
                if (validateCurrentPage()) {
                    showPage(4); // Skip to password page
                }
            });
            
            // Password page
            nextFromPassword.addEventListener('click', () => {
                if (validateCurrentPage()) {
                    showPage(5);
                }
            });
            
            // Name page
            nextFromName.addEventListener('click', () => {
                if (validateCurrentPage()) {
                    showPage(6);
                }
            });
            
            // Date of birth page
            nextFromDOB.addEventListener('click', () => {
                if (validateCurrentPage()) {
                    showPage(7);
                }
            });
            
            // Gender page
            nextFromGender.addEventListener('click', () => {
                if (validateCurrentPage()) {
                    showPage(8);
                }
            });
            
            // Toggle between email and mobile
            useMobileLink.addEventListener('click', () => showPage(3));
            useEmailLink.addEventListener('click', () => showPage(2));
            
            // Save login info or skip
            saveBtn.addEventListener('click', () => {
                alert('Account created successfully! Login info saved.');
                resetForm();
                showPage(1);
            });
            
            notNowBtn.addEventListener('click', () => {
                alert('Account created successfully!');
                resetForm();
                showPage(1);
            });
            
            // Gender selection styling
            genderOptions.forEach(option => {
                option.addEventListener('click', () => {
                    genderOptions.forEach(opt => opt.classList.remove('selected'));
                    option.classList.add('selected');
                });
            });
        }
        
        // Reset form for a new sign-up
        function resetForm() {
            emailInput.value = '';
            mobileInput.value = '';
            passwordInput.value = '';
            firstNameInput.value = '';
            lastNameInput.value = '';
            
            // Reset gender selection
            genderOptions.forEach(option => {
                option.classList.remove('selected');
                option.querySelector('input').checked = false;
            });
            
            // Reset date to default (18 years old)
            const defaultYear = new Date().getFullYear() - 18;
            document.getElementById('birthMonth').value = '01';
            document.getElementById('birthDay').value = '01';
            document.getElementById('birthYear').value = defaultYear;
            
            // Reset errors
            const errors = document.querySelectorAll('.error');
            errors.forEach(error => error.style.display = 'none');
            
            ageWarning.style.display = 'none';
            
            // Update age display
            updateAgeDisplay();
        }
        
        // Initialize the application
        function initApp() {
            initializeDateSelectors();
            initEventListeners();
            showPage(1);
            updateNavigationButtons();
        }
        
        // Start the application when the page loads
        document.addEventListener('DOMContentLoaded', initApp);
    