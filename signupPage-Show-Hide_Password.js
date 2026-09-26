document.addEventListener('DOMContentLoaded', () => {

    // ১. পাসওয়ার্ড ফিল্ড ও আইকন
    const togglePassword = document.getElementById('togglePassword');
    const password = document.getElementById('password');

    if (togglePassword && password) {
        togglePassword.addEventListener('click', function () {
            const type = password.getAttribute('type') === 'password' ? 'text' : 'password';
            password.setAttribute('type', type);
            
            // আইকন চেঞ্জ (চোখ খোলা / বন্ধ)
            this.classList.toggle('fa-eye');
            this.classList.toggle('fa-eye-slash');
        });
    }

    // ২. কনফার্ম পাসওয়ার্ড ফিল্ড ও আইকন
    const toggleConfirmPassword = document.getElementById('toggleConfirmPassword');
    const confirmpassword = document.getElementById('confirmpassword'); // HTML এর id "confirmpassword"-এর সাথে মিলিয়ে লেখা হয়েছে

    if (toggleConfirmPassword && confirmpassword) {
        toggleConfirmPassword.addEventListener('click', function () {
            const type = confirmpassword.getAttribute('type') === 'password' ? 'text' : 'password';
            confirmpassword.setAttribute('type', type);
            
            // আইকন চেঞ্জ (চোখ খোলা / বন্ধ)
            this.classList.toggle('fa-eye');
            this.classList.toggle('fa-eye-slash');
        });
    }

});