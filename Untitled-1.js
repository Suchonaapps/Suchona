// 🔑 লগইন হ্যান্ডলার ফাংশন
  const handleLogin = async () => {
    if (!email.trim() || !password) {
      showAlert('ভুল ইনপুট', 'দয়া করে ইমেইল এবং পাসওয়ার্ড দুটিই পূরণ করুন।');
      return;
    }

    try {
      setIsLoading(true);

      const response = await fetch(`${API_BASE_URL}/api/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          emailOrMobile: email.trim(),
          password: password
        })
      });

      const data = await response.json();

      if (response.ok) {
        showAlert('সফল হয়েছে', 'লগইন সফল হয়েছে!');
        router.replace('/profile'); 
      } else {
        showAlert('লগইন ব্যর্থ', data.message || 'ইমেইল বা পাসওয়ার্ড সঠিক নয়।');
      }
    } catch (error) {
      console.error(error);
      showAlert('নেটওয়ার্ক এরর', 'সার্ভারে যোগাযোগ করা যাচ্ছে না।');
    } finally {
      setIsLoading(false);
    }
  };
// 🔑 লগইন হ্যান্ডলার ফাংশন
const handleLogin = async () => {
  if (!email.trim() || !password) {
    showAlert('ভুল ইনপুট', 'দয়া করে ইমেইল এবং পাসওয়ার্ড দুটিই পূরণ করুন।');
    return;
  }

  try {
    setIsLoading(true);

    const response = await fetch(`${API_BASE_URL}/api/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        emailOrMobile: email.trim(),
        password: password
      })
    });

    const data = await response.json();

    if (response.ok) {
      // ❌ showAlert বাদ দিয়ে সরাসরি কাস্টম মেসেজ স্টেট সেট করা হয়েছে
      setSuccessMessage('লগইন সফল হয়েছে!'); 

      // ⏱️ ১.৫ সেকেন্ড পর কোনো ক্লিক ছাড়াই স্বয়ংক্রিয়ভাবে প্রফাইলে নিয়ে যাবে
      setTimeout(() => {
        setSuccessMessage('');
        router.replace('/profile'); 
      }, 1500);

    } else {
      showAlert('লগইন ব্যর্থ', data.message || 'ইমেইল বা পাসওয়ার্ড সঠিক নয়।');
    }
  } catch (error) {
    console.error(error);
    showAlert('নেটওয়ার্ক এরর', 'সার্ভারে যোগাযোগ করা যাচ্ছে না।');
  } finally {
    setIsLoading(false);
  }
};