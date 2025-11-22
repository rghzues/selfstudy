
document.addEventListener("DOMContentLoaded", () => {
    let goPage2 = document.getElementById("goPage2");
    let backBtn = document.getElementById("backBtn");

    if (goPage2) {
        goPage2.addEventListener("click", () => {
            window.location.href = "page2.html";
        });
    }

    if (backBtn) {
        backBtn.addEventListener("click", () => {
            window.location.href = "index.html";
        });
    }

    
    let form = document.getElementById("contactForm");
    if (form) {
        form.addEventListener("submit", function(e){
            e.preventDefault();

            let name = document.getElementById("name").value.trim();
            let email = document.getElementById("email").value.trim();
            let message = document.getElementById("message").value.trim();
            let error = document.getElementById("errorMsg");

            if (!name || !email || !message) {
                error.textContent = "Please fill out all fields!";
                return;
            }

            let emailFormat = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!email.match(emailFormat)) {
                error.textContent = "Invalid email format!";
                return;
            }

            error.style.color = "green";
            error.textContent = "Form submitted successfully!";
        });
    }

   
    let addBtn = document.getElementById("addArticle");
    if (addBtn) {
        addBtn.addEventListener("click", () => {
            let main = document.querySelector("main");
            let firstArticle = document.getElementById("article1");

            let newArticle = firstArticle.cloneNode(true);

            let newId = "article" + (document.querySelectorAll("article").length + 1);
            newArticle.id = newId;

            newArticle.querySelector("h1").textContent = "New Article " + newId;
            newArticle.querySelectorAll("p")[0].textContent = "This is dynamically added content.";

            main.appendChild(newArticle);
        });
    }
});
