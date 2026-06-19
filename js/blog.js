document.addEventListener("DOMContentLoaded", () => {
    
    
    const filterButtons = document.querySelectorAll(".filter-btn");
    const blogCards = document.querySelectorAll(".blog-post-card");

    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
        
            filterButtons.forEach(btn => {
                btn.classList.remove("btn-primary", "active");
                btn.classList.add("btn-outline-primary");
            });
            button.classList.remove("btn-outline-primary");
            button.classList.add("btn-primary", "active");

            const filterValue = button.getAttribute("data-filter");

            
            blogCards.forEach(card => {
                if (filterValue === "all" || card.getAttribute("data-category") === filterValue) {
                    card.classList.remove("hide");
                } else {
                    card.classList.add("hide");
                }
            });
        });
    });


    const readMoreButtons = document.querySelectorAll(".read-more-btn");
    const articleModalElement = document.getElementById("articleModal");
    const modalTitle = document.getElementById("articleModalLabel");
    const modalBody = document.getElementById("modalBodyContent");
    const modalBadge = document.getElementById("modalBadge");
    const modalDate = document.getElementById("modalDate");

    const bootstrapModal = new bootstrap.Modal(articleModalElement);

    readMoreButtons.forEach(button => {
        button.addEventListener("click", (event) => {
            event.preventDefault();

            const postCard = button.closest(".card-body");
            
            const title = postCard.querySelector(".blog-title").textContent;
            const fullContentHtml = postCard.querySelector(".full-article-content").innerHTML;
            const badgeElement = postCard.querySelector(".badge");
            const dateText = postCard.querySelector(".text-muted").innerHTML;

            
            modalTitle.textContent = title;
            modalBody.innerHTML = fullContentHtml;
            modalDate.innerHTML = dateText;
            modalBadge.textContent = badgeElement.textContent;
            modalBadge.className = badgeElement.className;

            bootstrapModal.show();
        });
    });

    
    const likeButtons = document.querySelectorAll(".like-btn");

    likeButtons.forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation(); 
            const countElement = btn.querySelector(".likes-count");
            const heartIcon = btn.querySelector("i");
            let currentLikes = parseInt(countElement.textContent);

            if (btn.classList.contains("liked")) {
                btn.classList.remove("liked");
                heartIcon.classList.remove("bi-heart-fill");
                heartIcon.classList.add("bi-heart");
                countElement.textContent = currentLikes - 1;
            } else {
                btn.classList.add("liked");
                heartIcon.classList.remove("bi-heart");
                heartIcon.classList.add("bi-heart-fill");
                countElement.textContent = currentLikes + 1;
            }
        });
    });
});