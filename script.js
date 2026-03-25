// 1. Зберігання даних у браузері
const osData = navigator.platform || "Невідома ОС";
const browserData = navigator.userAgent || "Невідомий браузер";

localStorage.setItem("userOS", osData);
localStorage.setItem("userBrowser", browserData);

const storageInfoElement = document.getElementById("storage-info");
storageInfoElement.innerHTML = `
    <strong>Операційна система:</strong> ${localStorage.getItem("userOS")} <br>
    <strong>Браузер:</strong> ${localStorage.getItem("userBrowser")}
`;

// 2. Відображення динамічного вмісту отриманого із серверу
const variantNumber = 16;
const apiUrl = `https://jsonplaceholder.typicode.com/posts/${variantNumber}/comments`;

fetch(apiUrl)
    .then(response => response.json())
    .then(comments => {
        const commentsContainer = document.getElementById("comments-section");
        commentsContainer.innerHTML = "";

        comments.forEach(comment => {
            const commentBlock = document.createElement("div");
            commentBlock.className = "comment";
            commentBlock.innerHTML = `
                <h4>${comment.name} (${comment.email})</h4>
                <p>${comment.body}</p>
            `;
            commentsContainer.appendChild(commentBlock);
        });
    })
    .catch(error => {
        console.error("Помилка при завантаженні коментарів:", error);
        document.getElementById("comments-section").innerHTML =
            "<p>Не вдалося завантажити коментарі.</p>";
    });

// 3. Модальне вікно та форма зворотного зв'язку
const modal = document.getElementById("feedbackModal");
const closeModalBtn = document.getElementById("closeModal");

setTimeout(() => {
    modal.style.display = "block";
}, 3000);

closeModalBtn.onclick = function () {
    modal.style.display = "none";
};

window.onclick = function (event) {
    if (event.target === modal) {
        modal.style.display = "none";
    }
};

// 4. Денна/нічна тема
const themeToggleBtn = document.getElementById("theme-toggle");
const bodyElement = document.body;

function setAutoTheme() {
    const currentHour = new Date().getHours();

    if (currentHour >= 7 && currentHour < 21) {
        bodyElement.classList.remove("dark-theme");
        themeToggleBtn.innerText = "🌙 Нічна тема";
    } else {
        bodyElement.classList.add("dark-theme");
        themeToggleBtn.innerText = "☀️ Денна тема";
    }
}

setAutoTheme();

themeToggleBtn.addEventListener("click", () => {
    bodyElement.classList.toggle("dark-theme");

    if (bodyElement.classList.contains("dark-theme")) {
        themeToggleBtn.innerText = "☀️ Денна тема";
    } else {
        themeToggleBtn.innerText = "🌙 Нічна тема";
    }
});