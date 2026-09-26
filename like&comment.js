// পুরো HTML লোড শেষ হওয়ার পর JS সক্রিয় হবে
document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // ১. লাইক (Like) ক্লিক লজিক
    // ==========================================
    const likeButtons = document.querySelectorAll('.like-btn');

    likeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const icon = this.querySelector('i');
            const countSpan = this.querySelector('.like-count');
            let currentCount = parseInt(countSpan.textContent);

            // লাইক টগল করা (একবার ক্লিকে লাইক, পুনরায় ক্লিকে আনলাইক)
            if (this.classList.contains('liked')) {
                this.classList.remove('liked');
                icon.classList.replace('fa-solid', 'fa-regular');
                countSpan.textContent = currentCount - 1;
                this.style.color = '#65676b'; // স্বাভাবিক কালার
            } else {
                this.classList.add('liked');
                icon.classList.replace('fa-regular', 'fa-solid');
                countSpan.textContent = currentCount + 1;
                this.style.color = '#1877f2'; // নীল কালার
            }
        });
    });


    // ==========================================
    // ২. কমেন্ট (Comment) টগল এবং নতুন কমেন্ট পোস্ট
    // ==========================================
    const commentButtons = document.querySelectorAll('.comment-btn');

    commentButtons.forEach(button => {
        button.addEventListener('click', function() {
            const postCard = this.closest('.post-card');
            const commentSection = postCard.querySelector('.comment-section');

            // কমেন্ট বক্স খোলা বা বন্ধ করা
            if (commentSection.style.display === 'none' || commentSection.style.display === '') {
                commentSection.style.display = 'block';
            } else {
                commentSection.style.display = 'none';
            }
        });
    });

    // নতুন কমেন্ট যোগ করা
    const commentForms = document.querySelectorAll('.comment-form');

    commentForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const input = this.querySelector('input');
            const text = input.value.trim();

            if (text !== '') {
                const postCard = this.closest('.post-card');
                const commentList = postCard.querySelector('.comment-list');

                // ডাইনামিক কমেন্ট তৈরি
                const commentDiv = document.createElement('div');
                commentDiv.style.cssText = 'background: #f0f2f5; padding: 8px 12px; border-radius: 12px; margin: 5px 0; font-size: 13px;';
                commentDiv.innerHTML = `<strong>You:</strong> ${text}`;

                commentList.appendChild(commentDiv);
                input.value = ''; // ইনপুট বক্স খালি করা
            }
        });
    });


    // ==========================================
    // ৩. শেয়ার (Share) লজিক
    // ==========================================
    const shareButtons = document.querySelectorAll('.share-btn');

    shareButtons.forEach(button => {
        button.addEventListener('click', function() {
            // পোস্টের লিঙ্ক ক্লিপবোর্ডে কপি হবে
            navigator.clipboard.writeText(window.location.href);
            alert('পোস্টের লিঙ্ক কপি হয়েছে! আপনি এখন যেকোনো জায়গায় পেস্ট করে শেয়ার করতে পারেন।');
        });
    });

});