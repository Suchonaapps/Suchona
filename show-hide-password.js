document.addEventListener('DOMContentLoaded', () => {
    // পাসওয়ার্ড ইনপুট এবং চোখের আইকনটি সিলেক্ট করা
    const passwordInput = document.querySelector('input[type="password"]');
    
    // আপনার আইকনের ক্লাসের নাম অনুযায়ী সিলেক্টর (প্রয়োজনে ক্লাস নেম পরিবর্তন করবেন)
    const toggleEyeIcon = document.querySelector('.fa-eye') || 
                          document.querySelector('img[src*="eye"]') || 
                          document.querySelector('.toggle-password');

    if (toggleEyeIcon && passwordInput) {
        toggleEyeIcon.addEventListener('click', () => {
            // টাইপ 'password' থাকলে 'text' হবে, অন্যথায় আবার 'password' হবে
            const isPassword = passwordInput.type === 'password';
            passwordInput.type = isPassword ? 'text' : 'password';

            // প্রয়োজন হলে আইকনের রূপ পরিবর্তন (যেমন: খোলা চোখ / বন্ধ চোখ)
            toggleEyeIcon.classList.toggle('active');
        });
    }
});