document.addEventListener("DOMContentLoaded", () => {
    const consultForm = document.getElementById("consultationForm");
    const formContent = document.getElementById("formContent");
    const successCard = document.getElementById("successCard");
    const displayName = document.getElementById("displayName");

    consultForm.addEventListener("submit", (e) => {
        e.preventDefault();

        
        const name = document.getElementById("userName");
        const email = document.getElementById("userEmail");
        const brief = document.getElementById("projectBrief");
        
        
        document.querySelectorAll('.invalid-feedback-custom').forEach(el => el.style.display = 'none');

        let isValid = true;

        
        if (name.value.trim() === "") {
            document.getElementById("nameError").style.display = "flex";
            isValid = false;
        }

        
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email.value.trim())) {
            document.getElementById("emailError").style.display = "flex";
            isValid = false;
        }

        
        if (brief.value.trim().length < 10) {
            document.getElementById("briefError").style.display = "flex";
            isValid = false;
        }

        
        if (isValid) {
            
            formContent.style.display = "none";
            successCard.style.display = "block";
            
            
            displayName.textContent = name.value.split(" ")[0]; 
            
            
            console.log("Form data sent:", {
                name: name.value,
                email: email.value,
                brief: brief.value
            });
        }
    });
});