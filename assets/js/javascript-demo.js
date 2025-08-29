// JavaScript Demo Implementation
document.addEventListener('DOMContentLoaded', function() {
    
    // ==================== DARK MODE TOGGLE ====================
    const currentThemeSpan = document.getElementById('currentTheme');
    
    // Function to update the current theme display
    function updateCurrentThemeDisplay() {
        if (currentThemeSpan) {
            // Read from html[data-theme] with a fallback to saved preference
            const attrTheme = document.documentElement.getAttribute('data-theme');
            const currentTheme = attrTheme || localStorage.getItem('theme') || 'light';
            currentThemeSpan.textContent = currentTheme === 'dark' ? 'Dark' : 'Light';
        }
    }
    
    // Update theme display on page load
    updateCurrentThemeDisplay();
    
    // Listen for theme changes (when the theme toggle button is clicked)
    const themeToggle = document.querySelector('.theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            // Use a small delay to ensure the theme has been updated by enhanced-interactions.js
            setTimeout(updateCurrentThemeDisplay, 50);
        });
    }
    
    // Also listen for storage changes in case theme is changed in another tab
    window.addEventListener('storage', function(e) {
        if (e.key === 'theme') {
            updateCurrentThemeDisplay();
        }
    });
    
    // ==================== FORM VALIDATION ====================
    const validationForm = document.getElementById('validationForm');
    const nameInput = document.getElementById('fullName');
    const emailInput = document.getElementById('userEmail');
    const ageInput = document.getElementById('userAge');
    const passwordInput = document.getElementById('userPassword');
    const submitBtn = document.getElementById('submitBtn');
    
    // Validation rules
    const validationRules = {
        name: {
            minLength: 2,
            maxLength: 50,
            pattern: /^[a-zA-Z\s]+$/
        },
        email: {
            pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        },
        age: {
            min: 13,
            max: 120
        },
        password: {
            minLength: 8,
            pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/
        }
    };
    
    // Real-time validation functions
    function validateName() {
        const value = nameInput.value.trim();
        const errorElement = document.getElementById('nameError');
        const successElement = document.getElementById('nameSuccess');
        
        if (value.length < validationRules.name.minLength) {
            showError(nameInput, errorElement, 'Name must be at least 2 characters long');
            hideSuccess(successElement);
            return false;
        } else if (value.length > validationRules.name.maxLength) {
            showError(nameInput, errorElement, 'Name must be less than 50 characters');
            hideSuccess(successElement);
            return false;
        } else if (!validationRules.name.pattern.test(value)) {
            showError(nameInput, errorElement, 'Name can only contain letters and spaces');
            hideSuccess(successElement);
            return false;
        } else {
            showSuccess(nameInput, successElement, 'Valid name');
            hideError(errorElement);
            return true;
        }
    }
    
    function validateEmail() {
        const value = emailInput.value.trim();
        const errorElement = document.getElementById('emailError');
        const successElement = document.getElementById('emailSuccess');
        
        if (!validationRules.email.pattern.test(value)) {
            showError(emailInput, errorElement, 'Please enter a valid email address');
            hideSuccess(successElement);
            return false;
        } else {
            showSuccess(emailInput, successElement, 'Valid email address');
            hideError(errorElement);
            return true;
        }
    }
    
    function validateAge() {
        const value = parseInt(ageInput.value);
        const errorElement = document.getElementById('ageError');
        const successElement = document.getElementById('ageSuccess');
        
        if (isNaN(value) || value < validationRules.age.min) {
            showError(ageInput, errorElement, 'Age must be at least 13');
            hideSuccess(successElement);
            return false;
        } else if (value > validationRules.age.max) {
            showError(ageInput, errorElement, 'Age must be less than 120');
            hideSuccess(successElement);
            return false;
        } else {
            showSuccess(ageInput, successElement, 'Valid age');
            hideError(errorElement);
            return true;
        }
    }
    
    function validatePassword() {
        const value = passwordInput.value;
        const errorElement = document.getElementById('passwordError');
        const successElement = document.getElementById('passwordSuccess');
        const strengthBar = document.getElementById('strengthBar');
        const strengthText = document.getElementById('strengthText');
        
        if (value.length < validationRules.password.minLength) {
            showError(passwordInput, errorElement, 'Password must be at least 8 characters long');
            hideSuccess(successElement);
            updatePasswordStrength('weak', 'Too short');
            return false;
        } else if (!validationRules.password.pattern.test(value)) {
            showError(passwordInput, errorElement, 'Password must contain uppercase, lowercase, number, and special character');
            hideSuccess(successElement);
            updatePasswordStrength('fair', 'Missing requirements');
            return false;
        } else {
            showSuccess(passwordInput, successElement, 'Strong password');
            hideError(errorElement);
            updatePasswordStrength('strong', 'Strong password');
            return true;
        }
    }
    
    function updatePasswordStrength(level, text) {
        const strengthBar = document.getElementById('strengthBar');
        const strengthText = document.getElementById('strengthText');
        
        strengthBar.className = `strength-bar ${level}`;
        strengthText.textContent = text;
    }
    
    function showError(input, errorElement, message) {
        input.classList.add('invalid');
        input.classList.remove('valid');
        errorElement.textContent = message;
    }
    
    function showSuccess(input, successElement, message) {
        input.classList.add('valid');
        input.classList.remove('invalid');
        successElement.textContent = message;
    }
    
    function hideError(errorElement) {
        errorElement.textContent = '';
    }
    
    function hideSuccess(successElement) {
        successElement.textContent = '';
    }
    
    function checkFormValidity() {
        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isAgeValid = validateAge();
        const isPasswordValid = validatePassword();
        
        submitBtn.disabled = !(isNameValid && isEmailValid && isAgeValid && isPasswordValid);
    }
    
    // Attach event listeners for real-time validation
    if (nameInput) nameInput.addEventListener('input', checkFormValidity);
    if (emailInput) emailInput.addEventListener('input', checkFormValidity);
    if (ageInput) ageInput.addEventListener('input', checkFormValidity);
    if (passwordInput) passwordInput.addEventListener('input', checkFormValidity);
    
    // Form submission
    if (validationForm) {
        validationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (!submitBtn.disabled) {
                const formResult = document.getElementById('formResult');
                const formData = new FormData(validationForm);
                
                formResult.innerHTML = `
                    <h5>Form Submitted Successfully!</h5>
                    <p><strong>Name:</strong> ${formData.get('fullName')}</p>
                    <p><strong>Email:</strong> ${formData.get('userEmail')}</p>
                    <p><strong>Age:</strong> ${formData.get('userAge')}</p>
                    <p><em>This is a demonstration - no data was actually sent.</em></p>
                `;
                formResult.style.display = 'block';
                validationForm.reset();
                checkFormValidity();
            }
        });
    }
    
    // ==================== TO-DO LIST ====================
    let todos = JSON.parse(localStorage.getItem('todos')) || [];
    let currentFilter = 'all';
    
    const taskInput = document.getElementById('taskInput');
    const addTaskBtn = document.getElementById('addTaskBtn');
    const todoList = document.getElementById('todoList');
    const totalTasksSpan = document.getElementById('totalTasks');
    const completedTasksSpan = document.getElementById('completedTasks');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const clearCompletedBtn = document.getElementById('clearCompleted');
    const clearAllBtn = document.getElementById('clearAll');
    
    function saveTodos() {
        localStorage.setItem('todos', JSON.stringify(todos));
    }
    
    function generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }
    
    function addTask(text) {
        const task = {
            id: generateId(),
            text: text.trim(),
            completed: false,
            createdAt: new Date().toISOString()
        };
        
        todos.unshift(task);
        saveTodos();
        renderTodos();
        updateStats();
    }
    
    function toggleTask(id) {
        const todo = todos.find(t => t.id === id);
        if (todo) {
            todo.completed = !todo.completed;
            saveTodos();
            renderTodos();
            updateStats();
        }
    }
    
    function deleteTask(id) {
        todos = todos.filter(t => t.id !== id);
        saveTodos();
        renderTodos();
        updateStats();
    }
    
    function clearCompleted() {
        todos = todos.filter(t => !t.completed);
        saveTodos();
        renderTodos();
        updateStats();
    }
    
    function clearAll() {
        todos = [];
        saveTodos();
        renderTodos();
        updateStats();
    }
    
    function filterTodos() {
        switch (currentFilter) {
            case 'active':
                return todos.filter(t => !t.completed);
            case 'completed':
                return todos.filter(t => t.completed);
            default:
                return todos;
        }
    }
    
    function renderTodos() {
        if (!todoList) return;
        
        const filteredTodos = filterTodos();
        
        todoList.innerHTML = '';
        
        if (filteredTodos.length === 0) {
            todoList.innerHTML = '<li class="todo-item"><span class="todo-text">No tasks found</span></li>';
            return;
        }
        
        filteredTodos.forEach(todo => {
            const li = document.createElement('li');
            li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
            li.innerHTML = `
                <input type="checkbox" class="todo-checkbox" ${todo.completed ? 'checked' : ''} onchange="toggleTask('${todo.id}')">
                <span class="todo-text">${todo.text}</span>
                <button class="delete-btn" onclick="deleteTask('${todo.id}')">Delete</button>
            `;
            todoList.appendChild(li);
        });
    }
    
    function updateStats() {
        if (totalTasksSpan) totalTasksSpan.textContent = todos.length;
        if (completedTasksSpan) completedTasksSpan.textContent = todos.filter(t => t.completed).length;
    }
    
    // Make functions global for onclick handlers
    window.toggleTask = toggleTask;
    window.deleteTask = deleteTask;
    
    // Event listeners for to-do list
    if (addTaskBtn) {
        addTaskBtn.addEventListener('click', function() {
            const text = taskInput.value.trim();
            if (text) {
                addTask(text);
                taskInput.value = '';
            }
        });
    }
    
    if (taskInput) {
        taskInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                const text = taskInput.value.trim();
                if (text) {
                    addTask(text);
                    taskInput.value = '';
                }
            }
        });
    }
    
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentFilter = this.dataset.filter;
            renderTodos();
        });
    });
    
    if (clearCompletedBtn) {
        clearCompletedBtn.addEventListener('click', clearCompleted);
    }
    
    if (clearAllBtn) {
        clearAllBtn.addEventListener('click', function() {
            if (confirm('Are you sure you want to clear all tasks?')) {
                clearAll();
            }
        });
    }
    
    // ==================== CONTENT GENERATOR ====================
    const contentData = {
        quote: [
            "The only way to do great work is to love what you do. - Steve Jobs",
            "Innovation distinguishes between a leader and a follower. - Steve Jobs",
            "Code is like humor. When you have to explain it, it's bad. - Cory House",
            "First, solve the problem. Then, write the code. - John Johnson",
            "Programming isn't about what you know; it's about what you can figure out. - Chris Pine"
        ],
        fact: [
            "The first computer bug was an actual bug - a moth trapped in a Harvard Mark II computer in 1947.",
            "JavaScript was created in just 10 days by Brendan Eich in 1995.",
            "The term 'bug' in programming was popularized by Grace Hopper.",
            "Python was named after the British comedy series 'Monty Python's Flying Circus'.",
            "The first website ever created is still online at info.cern.ch."
        ],
        tip: [
            "Always comment your code - your future self will thank you!",
            "Use meaningful variable names that describe what the data represents.",
            "Break complex problems into smaller, manageable functions.",
            "Test your code frequently to catch errors early.",
            "Learn to use version control systems like Git from the beginning."
        ]
    };
    
    const contentTypeSelect = document.getElementById('contentType');
    const generateBtn = document.getElementById('generateBtn');
    const generatedContent = document.getElementById('generatedContent');
    const generationCount = document.getElementById('generationCount');
    
    let contentGeneratedCount = parseInt(localStorage.getItem('contentGeneratedCount')) || 0;
    
    if (generationCount) {
        generationCount.textContent = contentGeneratedCount;
    }
    
    if (generateBtn && contentTypeSelect && generatedContent) {
        generateBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            const contentType = contentTypeSelect.value;
            const content = contentData[contentType];
            
            if (content && content.length > 0) {
                const randomContent = content[Math.floor(Math.random() * content.length)];
                generatedContent.innerHTML = `<p><strong>${randomContent}</strong></p>`;
                
                contentGeneratedCount++;
                if (generationCount) {
                    generationCount.textContent = contentGeneratedCount;
                }
                localStorage.setItem('contentGeneratedCount', contentGeneratedCount.toString());
            }
        });
    }
    
    // ==================== INITIALIZATION ====================
    // Initialize to-do list
    renderTodos();
    updateStats();
    
    // Initial form validation check
    if (validationForm) {
        checkFormValidity();
    }
    
    console.log('JavaScript Demo loaded successfully!');
    console.log('Features available:');
    console.log('1. Dark mode toggle with localStorage');
    console.log('2. Real-time form validation');
    console.log('3. Interactive to-do list');
    console.log('4. Dynamic content generator');
    console.log('5. Local storage persistence');
});
