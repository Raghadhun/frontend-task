document.addEventListener("DOMContentLoaded", () => {
    

    const indicator = document.getElementById("scrollIndicator");
    if (indicator) {
        window.addEventListener("scroll", () => {
            const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (winScroll / height) * 100;
            indicator.style.width = scrolled + "%";
        });
    }

    
    const themeBtn = document.getElementById("themeToggle");
    const themeIcon = document.getElementById("themeIcon");

    if (themeBtn && themeIcon) {
        
        if (localStorage.getItem("theme") === "dark") {
            document.body.classList.add("dark-mode");
            themeIcon.classList.replace("bi-moon-fill", "bi-sun-fill");
        }

        themeBtn.addEventListener("click", () => {
            document.body.classList.toggle("dark-mode");
            const isDark = document.body.classList.contains("dark-mode");

            if (isDark) {
                localStorage.setItem("theme", "dark");
                themeIcon.classList.replace("bi-moon-fill", "bi-sun-fill");
            } else {
                localStorage.setItem("theme", "light");
                themeIcon.classList.replace("bi-sun-fill", "bi-moon-fill");
            }
        });
    }

    
    const typewriterElement = document.getElementById("typewriter");
    
    if (typewriterElement) {
        
        const words = ["Backend Developer", "Laravel Specialist", "Software Engineer", "Web Applications"];
        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        function typeEffect() {
            const currentWord = words[wordIndex];
            
            if (isDeleting) {
                typewriterElement.textContent = currentWord.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typewriterElement.textContent = currentWord.substring(0, charIndex + 1);
                charIndex++;
            }

           
            let typeSpeed = isDeleting ? 40 : 80;

            if (!isDeleting && charIndex === currentWord.length) {
                typeSpeed = 2000;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                typeSpeed = 400; 
            }

            setTimeout(typeEffect, typeSpeed);
        }

        typeEffect();
    }
});