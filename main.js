// Main JavaScript file for Portfolio

document.addEventListener('DOMContentLoaded', () => {

    // --- Theme Toggle Logic ---
    // Check for saved theme preference or system preference
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.documentElement.classList.add('dark');
    } else {
        document.documentElement.classList.remove('dark');
    }

    const themeToggleBtn = document.getElementById('themeToggle');
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            document.documentElement.classList.toggle('dark');

            if (document.documentElement.classList.contains('dark')) {
                localStorage.theme = 'dark';
            } else {
                localStorage.theme = 'light';
            }
        });
    }

    // --- Mobile Menu Logic ---
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // --- Contact Form Logic ---
    const contactForm = document.getElementById('contactForm');
    const successMessage = document.getElementById('successMessage');

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const btn = this.querySelector('button');
            const originalBtnContent = btn.innerHTML;

            // Show loading state
            btn.innerHTML = `
                <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white dark:text-slate-950 inline" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg> Sending...
            `;
            btn.disabled = true;

            // Collect form data for potential API usage
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData.entries());
            console.log('Form data to send:', data);

            // ------------------------------------------------------------------
            // FUTURE DEVELOPMENT:
            // Insert your backend API fetch or AJAX code here.
            // ------------------------------------------------------------------

            // Simulate network delay
            setTimeout(() => {
                this.style.display = 'none';
                if (successMessage) {
                    successMessage.classList.remove('hidden');
                }
                // Reset button (though form is hidden, good practice)
                btn.innerHTML = originalBtnContent;
                btn.disabled = false;
            }, 1200);
        });
    }
});
