const loginForm = document.querySelector("#login-form");
const loginSection = document.querySelector("#admin-login");
const dashboard = document.querySelector("#admin-dashboard");
const loginStatus = document.querySelector("#login-status");
const messagesList = document.querySelector("#messages-list");
const logoutButton = document.querySelector("#logout-button");



async function checkAuth() {
    try {
        const response = await fetch("/api/auth/status");
        const result = await response.json();

        if (result.isAdmin) {
            showDashboard();
            loadMessages();
        } else {
            showLogin();
        }

    } catch (error) {
        console.error("Auth check error:", error);
        showLogin();
        loginStatus.textContent = "Не удалось проверить авторизацию";
    }
}



function showLogin() {
    loginSection.hidden = false;
    dashboard.hidden = true;
}

function showDashboard() {
    loginSection.hidden = true;
    dashboard.hidden = false;
}



loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const username = document.querySelector("#username").value;
    const password = document.querySelector("#password").value;

    try {
        loginStatus.textContent = "Выполняется вход...";

        const response = await fetch("/api/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ username, password })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message);
        }

        loginStatus.textContent = result.message;
        loginForm.reset();

        showDashboard();
        loadMessages();

    } catch (error) {
        loginStatus.textContent = error.message;
    }
});



async function loadMessages() {
    try {
        const response = await fetch("/api/messages");
        const result = await response.json();

        if (!response.ok) {
            throw new Error(
                result.message || "Не удалось загрузить сообщения"
            );
        }

        messagesList.innerHTML = "";

        if (result.messages.length === 0) {
            messagesList.textContent = "Сообщений пока нет.";
            return;
        }

        result.messages.forEach((message) => {

            const messageElement = document.createElement("article");

            const nameElement = document.createElement("h3");
            nameElement.textContent = message.name;

            const emailElement = document.createElement("p");
            emailElement.textContent = message.email;

            const textElement = document.createElement("p");
            textElement.textContent = message.message;

            const dateElement = document.createElement("small");
            dateElement.textContent = message.created_at;

            const deleteButton = document.createElement("button");
            deleteButton.classList.add("delete-button");
            deleteButton.dataset.id = message.id;
            deleteButton.textContent = "$ delete";

            messageElement.append(
                nameElement,
                emailElement,
                textElement,
                dateElement,
                deleteButton
            );

            messagesList.appendChild(messageElement);
        });

    } catch (error) {
        messagesList.textContent = error.message;
    }
}



messagesList.addEventListener("click", async (event) => {

    if (!event.target.classList.contains("delete-button")) {
        return;
    }

    const messageId = event.target.dataset.id;

    try {
        const response = await fetch(`/api/messages/${messageId}`, {
            method: "DELETE"
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message);
        }

        loadMessages();

    } catch (error) {
        alert(error.message);
    }
});



logoutButton.addEventListener("click", async () => {
    try {
        const response = await fetch("/api/auth/logout", {
            method: "POST"
        });

        if (!response.ok) {
            throw new Error("Не удалось выйти из системы");
        }

        showLogin();

    } catch (error) {
        alert(error.message);
    }
});



checkAuth();
