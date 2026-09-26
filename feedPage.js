// পুরো HTML DOM লোড হওয়ার পর JS সক্রিয় হবে
document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // ১. নতুন পোস্ট তৈরি এবং ইমেজ/মিডিয়া প্রিভিউ লজিক
    // ==========================================
    const createPostForm = document.querySelector('.create-post-card');
    const postInput = createPostForm ? createPostForm.querySelector('input[type="text"]') : null;
    const mediaInput = document.getElementById('post-media-input'); // HTML-এ <input type="file" id="post-media-input" style="display:none"> লাগবেন
    const mainFeed = document.querySelector('.main-feed');

    let selectedMediaUrl = '';

    // ফাইল সিলেক্ট করলে প্রিভিউ নেওয়ার লজিক (ছবি/ভিডিও)
    if (mediaInput) {
        mediaInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                selectedMediaUrl = URL.createObjectURL(file);
                alert('মিডিয়া ফাইল সিলেক্ট করা হয়েছে!');
            }
        });
    }

    // ফটো/ভিডিও বাটনে ক্লিক করলে ফাইল ইনপুট ট্রিগার হবে
    const photoVideoBtn = document.querySelector('.post-action-btn');
    if (photoVideoBtn && mediaInput) {
        photoVideoBtn.addEventListener('click', () => {
            mediaInput.click();
        });
    }

    // নতুন পোস্ট রেন্ডার করার ফাংশন
    function createNewPost(text, mediaUrl = '') {
        const postCard = document.createElement('div');
        postCard.classList.add('post-card');

        let mediaHtml = '';
        if (mediaUrl) {
            mediaHtml = `<img src="${mediaUrl}" class="post-media" alt="Post attachment">`;
        }

        postCard.innerHTML = `
            <div class="post-header">
                <img src="https://via.placeholder.com/40" class="user-profile-pic" alt="User Profile">
                <div class="post-info">
                    <h4 class="user-name">You</h4>
                    <span class="post-time">Just now</span>
                </div>
            </div>
            <div class="post-content">
                <p>${text}</p>
                ${mediaHtml}
            </div>
            <div class="post-actions">
                <button class="like-btn">
                    <i class="fa-regular fa-thumbs-up"></i>
                    <span class="like-count">0</span>
                </button>
                <button class="comment-btn">
                    <i class="fa-regular fa-comment"></i> Comment
                </button>
                <button class="share-btn">
                    <i class="fa-regular fa-share-from-square"></i> Share
                </button>
            </div>
            <div class="comment-section" style="display: none;">
                <hr>
                <div class="comment-list"></div>
                <form class="comment-form">
                    <input type="text" placeholder="Write a comment..." required>
                    <button type="submit">Post</button>
                </form>
            </div>
        `;

        // পোস্টটি ডাইনামিকালি ফিডের একদম উপরে যুক্ত করা
        if (createPostForm) {
            createPostForm.after(postCard);
        } else {
            mainFeed.prepend(postCard);
        }
    }

    // ইনপুট ফিল্ডে Enter চাপলে নতুন পোস্ট হবে
    if (postInput) {
        postInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                const text = postInput.value.trim();
                if (text !== '' || selectedMediaUrl !== '') {
                    createNewPost(text, selectedMediaUrl);
                    postInput.value = '';
                    selectedMediaUrl = '';
                    if (mediaInput) mediaInput.value = '';
                }
            }
        });
    }

    // ==========================================
    // ২. ইভেন্ট ডেলিগেশন (Event Delegation)
    // ডাইনামিকালি যোগ করা নতুন পোস্টেও লাইক, কমেন্ট ও শেয়ার কাজ করবে
    // ==========================================
    document.addEventListener('click', (e) => {
        
        // --- ২.১ লাইক বাটন লজিক ---
        const likeBtn = e.target.closest('.like-btn');
        if (likeBtn) {
            const icon = likeBtn.querySelector('i');
            const countSpan = likeBtn.querySelector('.like-count');
            let currentCount = parseInt(countSpan.textContent) || 0;

            if (likeBtn.classList.contains('liked')) {
                likeBtn.classList.remove('liked');
                if (icon) icon.classList.replace('fa-solid', 'fa-regular');
                countSpan.textContent = currentCount - 1;
                likeBtn.style.color = '#65676b';
            } else {
                likeBtn.classList.add('liked');
                if (icon) icon.classList.replace('fa-regular', 'fa-solid');
                countSpan.textContent = currentCount + 1;
                likeBtn.style.color = '#1877f2';
            }
            return;
        }

        // --- ২.২ কমেন্ট বাটন টগল লজিক ---
        const commentBtn = e.target.closest('.comment-btn');
        if (commentBtn) {
            const postCard = commentBtn.closest('.post-card');
            const commentSection = postCard.querySelector('.comment-section');

            if (commentSection) {
                if (commentSection.style.display === 'none' || commentSection.style.display === '') {
                    commentSection.style.display = 'block';
                } else {
                    commentSection.style.display = 'none';
                }
            }
            return;
        }

        // --- ২.৩ শেয়ার বাটন লজিক (ক্লিপবোর্ড কপি ও নোটিফিকেশন) ---
        const shareBtn = e.target.closest('.share-btn');
        if (shareBtn) {
            navigator.clipboard.writeText(window.location.href).then(() => {
                alert('পোস্টের লিঙ্ক কপি হয়েছে! আপনি এখন যেকোনো জায়গায় শেয়ার করতে পারেন।');
            }).catch(err => {
                console.error('কপি করতে সমস্যা হয়েছে: ', err);
            });
            return;
        }
    });

    // ==========================================
    // ৩. কমেন্ট সাবমিট লজিক (ইভেন্ট ডেলিগেশন)
    // ==========================================
    document.addEventListener('submit', (e) => {
        if (e.target.classList.contains('comment-form')) {
            e.preventDefault();
            const form = e.target;
            const input = form.querySelector('input');
            const text = input.value.trim();

            if (text !== '') {
                const postCard = form.closest('.post-card');
                const commentList = postCard.querySelector('.comment-list');

                const commentDiv = document.createElement('div');
                commentDiv.style.cssText = 'background: #f0f2f5; padding: 8px 12px; border-radius: 12px; margin: 5px 0; font-size: 13px;';
                commentDiv.innerHTML = `<strong>You:</strong> ${text}`;

                commentList.appendChild(commentDiv);
                input.value = ''; // ইনপুট বক্স খালি করা
            }
        }
    });

    // ==========================================
    // ৪. প্রোফাইল এবং কভার ফটো আপলোড প্রিভিউ
    // ==========================================
    const profileUploadBtn = document.querySelector('.profile-upload-btn');
    const coverUploadBtn = document.querySelector('.cover-upload-btn');

    // প্রোফাইল ফটো চেঞ্জ
    if (profileUploadBtn) {
        profileUploadBtn.addEventListener('click', () => {
            const fileInput = document.createElement('input');
            fileInput.type = 'file';
            fileInput.accept = 'image/*';
            fileInput.click();

            fileInput.onchange = (e) => {
                const file = e.target.files[0];
                if (file) {
                    const profileImg = document.querySelector('.Profile-Image img');
                    if (profileImg) profileImg.src = URL.createObjectURL(file);
                }
            };
        });
    }

    // কভার ফটো চেঞ্জ
    if (coverUploadBtn) {
        coverUploadBtn.addEventListener('click', () => {
            const fileInput = document.createElement('input');
            fileInput.type = 'file';
            fileInput.accept = 'image/*';
            fileInput.click();

            fileInput.onchange = (e) => {
                const file = e.target.files[0];
                if (file) {
                    const coverImg = document.querySelector('.coverWrapper img.cover');
                    if (coverImg) coverImg.src = URL.createObjectURL(file);
                }
            };
        });
    }
});