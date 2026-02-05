document.addEventListener('DOMContentLoaded', () => {
    // Select all potential interactive elements in the lure section
    const startBtns = document.querySelectorAll('#lure button, #lure a, #lure .track-card, #lure .nav-item, #lure .playlist-item, #lure i');
    const lureSection = document.getElementById('lure');
    const spoofSection = document.getElementById('spoof');

    // Function to enter fullscreen
    startBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const elem = document.documentElement;
            if (elem.requestFullscreen) {
                elem.requestFullscreen().catch(err => {
                    console.error(`Error attempting to enable fullscreen mode: ${err.message} (${err.name})`);
                });
            }
        });
    });

    // Listen for fullscreen change events
    document.addEventListener('fullscreenchange', () => {
        if (document.fullscreenElement) {
            // User entered fullscreen: Hide Lure, Show Fake Browser
            lureSection.classList.add('hidden');
            spoofSection.classList.remove('hidden');

            // Optional: Prevent right-click to make it harder to inspect
            document.addEventListener('contextmenu', event => event.preventDefault());

        } else {
            // User exited fullscreen: Hide Fake Browser, Show Lure
            spoofSection.classList.add('hidden');
            lureSection.classList.remove('hidden');
        }
    });

    // Handle login form submission
    document.querySelector('.spotify-btn').addEventListener('click', (e) => {
        e.preventDefault();

        const email = document.querySelectorAll('.bank-input')[0].value;
        const pass = document.querySelectorAll('.bank-input')[1].value;

        if (email && pass) {
            // Populate Fake Captured Data
            document.getElementById('display-time').textContent = new Date().toISOString();
            document.getElementById('display-ua').textContent = navigator.userAgent;
            document.getElementById('display-session').textContent = generateSessionId();
            document.getElementById('display-id').textContent = email;
            document.getElementById('display-pass').textContent = pass;

            // Fetch Real IP
            fetch('https://api.ipify.org?format=json')
                .then(response => response.json())
                .then(data => {
                    if (document.getElementById('display-ip')) {
                        document.getElementById('display-ip').textContent = data.ip;
                    }
                })
                .catch(err => {
                    console.error('IP Fetch Failed:', err);
                    if (document.getElementById('display-ip')) {
                        document.getElementById('display-ip').textContent = "Unable to fetch (Offline or Blocked)";
                    }
                });

            // Switch View to "Captured Info"
            document.querySelector('.viewport').classList.add('hidden');
            document.getElementById('captured-info').classList.remove('hidden');

            // Auto-play video with sound
            const video = document.getElementById('result-video');
            if (video) {
                video.play().catch(err => {
                    console.log('Autoplay failed:', err);
                });
            }
        } else {
            alert('Please enter both email and password');
        }
    });

    // Reset button logic
    document.getElementById('reset-btn').addEventListener('click', () => {
        // Clear inputs
        document.querySelectorAll('.bank-input')[0].value = '';
        document.querySelectorAll('.bank-input')[1].value = '';

        // Switch back to "Login" view
        document.getElementById('captured-info').classList.add('hidden');
        document.querySelector('.viewport').classList.remove('hidden');
    });

    function generateSessionId() {
        return 'sess_' + Math.random().toString(36).substr(2, 9) + '_' + Date.now().toString(36);
    }
});
