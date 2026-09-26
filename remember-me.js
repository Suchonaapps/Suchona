document.addEventListener('DOMContentLoaded', () => {
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const rememberCheckbox = document.getElementById('rememberMe');
    const loginForm = document.querySelector('.login-form');

    // নির্দিষ্ট সময় নির্ধারণ (উদাহরণস্বরূপ: ১ ঘন্টা = ৩৬০০০০০ মিলিসেকেন্ড)
    // আপনি চাইলে এটি ১ দিন করতে পারেন: (24 * 60 * 60 * 1000)
    const EXPIRATION_TIME = 60 * 60 * 1000; 

    // ১. পেজ লোড হওয়ার সময় লোকাল স্টোরেজ চেক করা
    function checkSavedCredentials() {
        const savedData = localStorage.getItem('userLoginData');

        if (savedData) {
            const data = JSON.parse(savedData);
            const currentTime = new Date().getTime();

            // যদি নির্দিষ্ট সময় পার না হয়ে থাকে
            if (currentTime - data.savedAt < EXPIRATION_TIME) {
                if (emailInput) emailInput.value = data.email || '';
                if (passwordInput) passwordInput.value = data.password || '';
                if (rememberCheckbox) rememberCheckbox.checked = true;
            } else {
                // সময় পার হয়ে গেলে মেমোরি থেকে মুছে দেওয়া হবে
                localStorage.removeItem('userLoginData');
            }
        }
    }

    // ২. ফর্ম সাবমিট করার সময় লোকাল স্টোরেজে তথ্য সেভ করা
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            // যদি "Remember this Password" চেকবক্সে টিক দেওয়া থাকে
            if (rememberCheckbox && rememberCheckbox.checked) {
                const loginData = {
                    email: emailInput ? emailInput.value : '',
                    password: passwordInput ? passwordInput.value : '',
                    savedAt: new Date().getTime() // বর্তমানে সেভ করার সময়
                };
                localStorage.setItem('userLoginData', JSON.stringify(loginData));
            } else {
                // টিক না দিলে আগের জমানো ডাটা মুছে যাবে
                localStorage.removeItem('userLoginData');
            }
        });
    }

    // পেজ লোডের সময় ফাংশনটি রান করা
    checkSavedCredentials();
});