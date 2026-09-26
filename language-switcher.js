document.addEventListener('DOMContentLoaded', () => {
    // ভাষার ডাটা ডিকশনারি (Dictionary)
    const translations = {
        en: {
            title: "Suchona",
            subtitle: "Log in your account",
            emailPlaceholder: "Enter your email",
            passwordPlaceholder: "Password",
            remember: "Remember this Password",
            loginBtn: "Log In",
            forgotPassword: "Forgot-Password",
            createNewAccount: "Create new account"
        },
        bn: {
            title: "সূচনা",
            subtitle: "আপনার অ্যাকাউন্টে লগইন করুন",
            emailPlaceholder: "আপনার ইমেইল দিন",
            passwordPlaceholder: "পাসওয়ার্ড",
            remember: "পাসওয়ার্ড মনে রাখুন",
            loginBtn: "লগইন করুন",
            forgotPassword: "পাসওয়ার্ড ভুলে গেছেন?",
            createNewAccount: "নতুন অ্যাকাউন্ট তৈরি করুন"
        }
    };

    const languageSelect = document.getElementById('languageSelect');

    // ভাষা পরিবর্তন করার ফাংশন
    function changeLanguage(lang) {
        // ১. সাধারণ টেক্সট পরিবর্তন
        const elementsToTranslate = document.querySelectorAll('[data-key]');
        elementsToTranslate.forEach(element => {
            const key = element.getAttribute('data-key');
            if (translations[lang] && translations[lang][key]) {
                element.innerText = translations[lang][key];
            }
        });

        // ২. ইনপুট বক্সের প্লেসহোল্ডার (Placeholder) পরিবর্তন
        const placeholdersToTranslate = document.querySelectorAll('[data-key-placeholder]');
        placeholdersToTranslate.forEach(element => {
            const key = element.getAttribute('data-key-placeholder');
            if (translations[lang] && translations[lang][key]) {
                element.placeholder = translations[lang][key];
            }
        });

        // ৩. ইউজারের পছন্দ মেমোরিতে (localStorage) সেভ করে রাখা
        localStorage.setItem('selectedLanguage', lang);
    }

    // ড্রপডাউনে পরিবর্তন হলে ভাষা চেঞ্জ হবে
    if (languageSelect) {
        languageSelect.addEventListener('change', (e) => {
            changeLanguage(e.target.value);
        });

        // পেজ লোড হওয়ার সময় আগের সেভ করা ভাষা চেক করা
        const savedLanguage = localStorage.getItem('selectedLanguage') || 'bn';
        languageSelect.value = savedLanguage;
        changeLanguage(savedLanguage);
    }
});