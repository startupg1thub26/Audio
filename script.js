// Application State
const appState = {
    currentUser: null,
    currentScreen: 'login-screen',
    currentTab: 'feed',
    isLoggedIn: false
};

// Navigation Functions
function showScreen(screenId) {
    // Hide all screens
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });

    // Show target screen
    document.getElementById(screenId).classList.add('active');
    appState.currentScreen = screenId;

    // Reset tabs when showing main screen
    if (screenId === 'main-screen') {
        switchTab('feed');
    }
}

function switchTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.content-tab').forEach(tab => {
        tab.classList.remove('active');
    });

    // Show target tab
    document.getElementById(tabName + '-tab').classList.add('active');
    appState.currentTab = tabName;

    // Update active nav item
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });

    // Find and mark active nav item
    const navItems = document.querySelectorAll('.nav-item');
    const tabMap = {
        'feed': 0,
        'library': 1,
        'search': 2,
        'settings': 3
    };

    if (tabMap[tabName] !== undefined) {
        navItems[tabMap[tabName]].classList.add('active');
    }
}

// Authentication Functions
function handleLogin(event) {
    event.preventDefault();

    const email = event.target.querySelector('input[type="email"]').value;
    const password = event.target.querySelector('input[type="password"]').value;

    if (email && password) {
        appState.currentUser = {
            email: email,
            name: 'Alex',
            premium: true
        };
        appState.isLoggedIn = true;

        // Show main app
        showScreen('main-screen');

        // Log the user in
        console.log('User logged in:', appState.currentUser);
    }
}

function handleSignup(event) {
    event.preventDefault();

    const name = event.target.querySelector('input[type="text"]').value;
    const email = event.target.querySelector('input[type="email"]').value;
    const password = event.target.querySelectorAll('input[type="password"]')[0].value;
    const confirmPassword = event.target.querySelectorAll('input[type="password"]')[1].value;

    if (password !== confirmPassword) {
        alert('Passwords do not match!');
        return;
    }

    if (name && email && password) {
        appState.currentUser = {
            name: name,
            email: email,
            premium: false
        };
        appState.isLoggedIn = true;

        // Show main app
        showScreen('main-screen');

        console.log('User signed up:', appState.currentUser);
    }
}

function handleSocialLogin() {
    alert('Social login would redirect to OAuth provider');
    appState.currentUser = {
        email: 'user@gmail.com',
        name: 'User',
        premium: false
    };
    appState.isLoggedIn = true;
    showScreen('main-screen');
}

function handleLogout() {
    if (confirm('Are you sure you want to log out?')) {
        appState.currentUser = null;
        appState.isLoggedIn = false;
        showScreen('login-screen');
        console.log('User logged out');
    }
}

// Upload Functions
function handleDragOver(event) {
    event.preventDefault();
    event.stopPropagation();
    event.currentTarget.classList.add('drag-over');
}

function handleDrop(event) {
    event.preventDefault();
    event.stopPropagation();
    event.currentTarget.classList.remove('drag-over');

    const files = event.dataTransfer.files;
    console.log('Files dropped:', files);

    if (files.length > 0) {
        const file = files[0];
        if (file.type.startsWith('audio/')) {
            console.log('Audio file selected:', file.name);
            handleFileSelect(file);
        } else {
            alert('Please drop an audio file');
        }
    }
}

function handleUpload(event) {
    event.preventDefault();

    const formData = {
        title: event.target.querySelector('input[placeholder*="Midnight"]').value,
        description: event.target.querySelector('textarea').value,
        category: event.target.querySelector('select').value
    };

    if (formData.title && formData.description) {
        console.log('Content uploaded:', formData);
        alert('Content published successfully!');
        switchTab('feed');
    }
}

function handleFileSelect(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
        console.log('File loaded:', file.name, 'Size:', file.size, 'bytes');
    };
    reader.readAsArrayBuffer(file);
}

// Playback Controls
function setupPlaybackControls() {
    const playButtons = document.querySelectorAll('.btn-play, .btn-play-small, .control-btn');

    playButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();

            const isPlaying = this.textContent.includes('⏸');

            if (isPlaying) {
                this.textContent = '▶';
                this.parentElement.closest('[class*="card"]')?.style.opacity = '0.7';
            } else {
                this.textContent = '⏸';
                this.parentElement.closest('[class*="card"]')?.style.opacity = '1';
            }

            console.log('Playback toggled');
        });
    });
}

// Search Functionality
function setupSearch() {
    const searchInput = document.querySelector('.search-input');

    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            const query = e.target.value.toLowerCase();
            console.log('Searching for:', query);

            // In a real app, this would filter results
            if (query) {
                // Simulate search results
                updateSearchResults(query);
            }
        });
    }
}

function updateSearchResults(query) {
    const resultsContainer = document.querySelector('.search-results');

    if (resultsContainer) {
        // Clear existing results
        resultsContainer.innerHTML = `
            <div class="search-result-item">
                <div class="result-image"></div>
                <div class="result-info">
                    <h4>Result: ${query}</h4>
                    <p>Audio Story</p>
                </div>
                <button class="btn-play-small">▶</button>
            </div>
        `;
    }
}

// Initialize App
function initializeApp() {
    // Show login screen by default
    showScreen('login-screen');

    // Setup event listeners
    setupPlaybackControls();
    setupSearch();

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && appState.currentScreen !== 'login-screen') {
            switchTab('feed');
        }
    });

    console.log('AudioQuest app initialized');
}

// Run on page load
document.addEventListener('DOMContentLoaded', initializeApp);