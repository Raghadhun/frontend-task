document.addEventListener("DOMContentLoaded", () => {
    
    const cartCounter = document.getElementById("cartCounter");
    const cartWrapper = document.querySelector(".cart-wrapper");
    const addToCartButtons = document.querySelectorAll(".add-to-cart-btn");
    
    const toastElement = document.getElementById("cartToast");
    const bootstrapToast = new bootstrap.Toast(toastElement, { delay: 2000 });

    let currentCartCount = 0;

    addToCartButtons.forEach(button => {
        button.addEventListener("click", () => {
            
            currentCartCount++;
            cartCounter.textContent = currentCartCount;

        
            cartCounter.style.transform = "scale(1.4)";
            setTimeout(() => {
                cartCounter.style.transform = "scale(1)";
            }, 200);

            
            cartWrapper.style.transform = "translateY(-4px)";
            setTimeout(() => {
                cartWrapper.style.transform = "translateY(0)";
            }, 150);

        
            bootstrapToast.show();
        });
    });
});