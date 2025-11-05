// Main script for StudyBolt AI Tutor
document.addEventListener('DOMContentLoaded', () => {
    const sidebar = document.getElementById('sidebar');
    const sidebarToggle = document.getElementById('sidebar-toggle');
    const mainContent = document.getElementById('main-content');
    const navLinks = document.querySelectorAll('#sidebar a');

    // Sidebar toggle
    sidebarToggle.addEventListener('click', () => {
        sidebar.classList.toggle('-translate-x-full');
    });

    // Sidebar close button
    const sidebarClose = document.getElementById('sidebar-close');
    sidebarClose.addEventListener('click', () => {
        sidebar.classList.add('-translate-x-full');
    });

    // Navigation scroll buttons
    const navUp = document.getElementById('nav-up');
    const navDown = document.getElementById('nav-down');
    const navMenu = document.getElementById('nav-menu');

    navUp.addEventListener('click', () => {
        navMenu.scrollBy({ top: -50, behavior: 'smooth' });
    });

    navDown.addEventListener('click', () => {
        navMenu.scrollBy({ top: 50, behavior: 'smooth' });
    });

    // Navigation
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const page = e.target.getAttribute('data-page');
            const href = e.target.getAttribute('href');

            // If it's a direct link (like 3d-demo.html), allow normal navigation
            if (href && href !== '#') {
                return; // Allow default browser navigation
            }

            // Otherwise, prevent default and load dynamic page
            e.preventDefault();
            loadPage(page);
            // Close sidebar on mobile after selection
            if (window.innerWidth < 768) {
                sidebar.classList.add('-translate-x-full');
            }
        });
    });

    // Load page function
    function loadPage(page) {
        mainContent.innerHTML = '<div class="text-center">Loading...</div>';
        // Import page modules dynamically
        import(`./pages/${page}.js`).then(module => {
            mainContent.innerHTML = module.render();
            if (module.init) module.init();
        }).catch(err => {
            console.error('Error loading page:', err);
            mainContent.innerHTML = '<div class="text-center text-red-500">Page not found</div>';
        });
    }

    // Load default page
    loadPage('ai-chat');
});

// Utility functions
window.utils = {
    createElement: (tag, attrs = {}, children = []) => {
        const el = document.createElement(tag);
        Object.keys(attrs).forEach(attr => el.setAttribute(attr, attrs[attr]));
        children.forEach(child => {
            if (typeof child === 'string') {
                el.appendChild(document.createTextNode(child));
            } else {
                el.appendChild(child);
            }
        });
        return el;
    },
    // Placeholder AI function
    aiResponse: (input) => {
        return `AI Response to: "${input}"`;
    },
    // Local storage helpers
    saveToStorage: (key, data) => localStorage.setItem(key, JSON.stringify(data)),
    loadFromStorage: (key) => JSON.parse(localStorage.getItem(key) || 'null')
};
