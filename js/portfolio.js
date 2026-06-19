document.addEventListener("DOMContentLoaded", () => {
    

    const myElement = document.getElementById("portfolioCustomTypewriter");
    
    if (myElement) {

        const wordsArray = ["Backend Developer", "Laravel Specialist", "Software Engineer"];
        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        function runPortfolioTypewriter() {
            const currentWord = wordsArray[wordIndex];
            
            if (isDeleting) {
                
                myElement.textContent = currentWord.substring(0, charIndex - 1);
                charIndex--;
            } else {
                
                myElement.textContent = currentWord.substring(0, charIndex + 1);
                charIndex++;
            }

            
            let typeSpeed = isDeleting ? 40 : 80;

            
            if (!isDeleting && charIndex === currentWord.length) {
                typeSpeed = 2000; 
                isDeleting = true; 
            } 
            
            else if (isDeleting && charIndex === 0) {
                isDeleting = false; 
                wordIndex = (wordIndex + 1) % wordsArray.length; 
                typeSpeed = 400; 
            }

            
            setTimeout(runPortfolioTypewriter, typeSpeed);
        }
        
        
        runPortfolioTypewriter();
    }

    
    window.addEventListener("scroll", () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        const indicator = document.getElementById("scrollIndicator");
        if (indicator) {
            indicator.style.width = scrolled + "%";
        }
    });


const tiltElements = document.querySelectorAll('.card, .glass-photo-frame');

tiltElements.forEach(element => {
    element.addEventListener('mousemove', (e) => {
        const rect = element.getBoundingClientRect();
        const x = e.clientX - rect.left; 
        const y = e.clientY - rect.top;  
        
        
        const xc = rect.width / 2;
        const yc = rect.height / 2;
        const angleX = (yc - y) / 10; 
        const angleY = (x - xc) / 10; 
        
        element.style.transform = `perspective(1000px) rotateX(${angleX}deg) rotateY(${angleY}deg) scale(1.03)`;
    });
    
    
    element.addEventListener('mouseleave', () => {
        element.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
        element.style.transition = 'all 0.5s ease';
    });
});

});