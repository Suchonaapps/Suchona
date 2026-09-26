const emailInput = document.getElementById('emailInput');
const passwordInput = document.getElementById('passwordInput');
const loginBtn = document.getElementById('loginBtn');
const message = document.getElementById('message');

loginBtn.addEventListener('click' async () >= {
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    if (!email || !password) {
        message.style.color = "red";
        message.innerText = "দয়া করে ইমেল এবং পাসওয়ার্ড উভয়ই পূরণ করুন!";
        return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        message.style.color = "red";
         message.innerText = "দয়া করে সঠিক ইমেল অ্যাড্রেস লিখুন (Ex: example@gmail.com)!";
        return;
    }
    
    const passwordRegex = /^(?=.*[A-Za-z]) (?=.*\d)[A-Za-z\d]{8,}$/;
    if (!passwordRegex.test(password)) {
        message.style.color = "red";
         message.innerText = "দয়া করে সঠিক ইমেল অ্যাড্রেস লিখুন (Ex: example@gmail.com)!";
        return;
    }
   
    message.style.color = "blue";
    message.innerText = "লগইন হচ্ছে, দয়া করে অপেক্ষা করুন...";

    try {
        const response = await fetch('', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify ({ email, password })
        });
        const data = await response.json();

        if (response.ok) {
            message.style.color = "green";
            message.innerText = "লগইন সফল হয়েছে!";
            localStorage.setItem('token', data.token);
            setTimeout(() => {
                window.location.href = "feed.html";
            }, 1000);
        } else {
            message.style.color = "red";
            message.innerText = data.message || "লগইন ব্যর্থ হয়েছে!";
        }
    } catch (error) {
        console.error("Error:", error);
        message.style.color ="red";
        message.innerText = "সার্ভারে সমস্যা হয়েছে! কিছুক্ষণ পরে আবার চেষ্টা করুন।";
    }
});