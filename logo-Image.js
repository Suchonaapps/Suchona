window.addEventListener('DOMContentLoaded', async () => {
    try {
        const userId = localStorage.getItem('userId');
        
        // ইউজার আইডি না থাকলে লগইন পেজে পাঠিয়ে দেওয়া ভালো
        if (!userId) {
            console.warn('User ID not found in localStorage');
            return;
        }

        // ১. এপিআই কল (Template literal ব্যাকটিক দিয়ে ঠিক করা হয়েছে)
        const response = await fetch(`https://your-backend-url.com/api/users/${userId}`);
        const result = await response.json();

        if (result.success && result.data) {
            const userData = result.data;

            // ২. সকল প্রোফাইল পিকচার আপডেট করা
            const profileImages = document.querySelectorAll('.user-profile-pic, .Profile-Image img');
            profileImages.forEach(img => {
                if (userData.profilePic) {
                    img.src = userData.profilePic;
                } else {
                    img.src = 'https://via.placeholder.com/150'; // ডিফল্ট ছবি
                }
            });

            // ৩. কভার ফটো আপডেট করা
            const coverImages = document.querySelectorAll('.coverWrapper img.cover');
            coverImages.forEach(img => {
                if (userData.coverPic) {
                    img.src = userData.coverPic;
                } else {
                    img.src = 'https://via.placeholder.com/800x200'; // ডিফল্ট কভার
                }
            });

            // ৪. সকল ইউজার নেম আপডেট করা
            const userNames = document.querySelectorAll('.user-name, .profilename');
            userNames.forEach(nameSpan => {
                if (userData.name) {
                    nameSpan.innerText = userData.userData.name || userData.name;
                }
            });

            // ৫. বায়ো/ইনফো টেক্সট আপডেট করা (যদি থাকে)
            const infoElements = document.querySelectorAll('.info');
            infoElements.forEach(info => {
                if (userData.bio || userData.info) {
                    info.innerText = userData.bio || userData.info;
                }
            });

            console.log('User profile loaded successfully');
        } else {
            console.error('Failed to fetch user data:', result.message);
        }

    } catch (error) {
        console.error('Error fetching user profile:', error);
    }
});