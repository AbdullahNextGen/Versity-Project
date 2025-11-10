document.addEventListener('DOMContentLoaded', () => {
    
    console.log('Welcome to the Section 61F Website Project!');

    // --- Back to Top Button Logic ---

    // 1. বাটনটিকে সিলেক্ট করুন
    const backToTopButton = document.querySelector('.back-to-top');

    // 2. স্ক্রল ইভেন্টটি শুনুন
    window.addEventListener('scroll', () => {
        // 3. ইউজার যদি 300px এর বেশি নিচে স্ক্রল করে
        if (window.scrollY > 300) {
            // তাহলে বাটনটিকে 'show' ক্লাসটি দিন
            backToTopButton.classList.add('show');
        } else {
            // না হলে 'show' ক্লাসটি সরিয়ে ফেলুন
            backToTopButton.classList.remove('show');
        }
    });

});