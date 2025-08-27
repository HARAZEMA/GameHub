document.addEventListener("DOMContentLoaded", function () {
    const loginForm = document.getElementById("loginForm");
    const registerForm = document.getElementById("registerForm");
    const profileInfo = document.getElementById("profileInfo");
    const logoutBtn = document.getElementById("logoutBtn");
    const deleteBtn = document.getElementById("deleteAccountBtn");
    const loginLink = document.getElementById("login-link");
    const registerLink = document.getElementById("register-link");
    const userInfo = document.getElementById("user-info");
    const usernameDisplay = document.getElementById("username-display");

    let users = JSON.parse(localStorage.getItem("users")) || [];
    let currentUser = JSON.parse(localStorage.getItem("currentUser")) || null;

    // ✅ Update navbar based on login status
    if (currentUser) {
        loginLink.style.display = "none";
        registerLink.style.display = "none";
        usernameDisplay.textContent = currentUser.username;
        userInfo.style.display = "flex";
    } else {
        loginLink.style.display = "inline-block";
        registerLink.style.display = "inline-block";
        userInfo.style.display = "none";
    }

    // ✅ Register logic
    if (registerForm) {
        registerForm.addEventListener("submit", function (e) {
            e.preventDefault();
            const username = document.getElementById("regUsername").value.trim();
            const email = document.getElementById("regEmail").value.trim();
            const password = document.getElementById("regPassword").value.trim();

            if (users.find(u => u.username === username || u.email === email)) {
                alert("Username or Email already exists!");
                return;
            }

            const newUser = {
                username,
                email,
                password,
                plan: "Free",
                games: [],
                likes: 0,
                transactions: []
            };

            users.push(newUser);
            localStorage.setItem("users", JSON.stringify(users));
            alert("Account created successfully!");
            window.location.href = "login.html";
        });
    }

    // ✅ Login logic
    if (loginForm) {
        loginForm.addEventListener("submit", function (e) {
            e.preventDefault();
            const username = document.getElementById("loginUsername").value.trim();
            const password = document.getElementById("loginPassword").value.trim();

            let user = users.find(u => (u.username === username || u.email === username) && u.password === password);

            if (user) {
                localStorage.setItem("currentUser", JSON.stringify(user));
                alert("Login successful!");
                window.location.href = "profile.html";
            } else {
                alert("Invalid username/email or password.");
            }
        });
    }

    // ✅ Show profile details
    if (profileInfo) {
        if (!currentUser) {
            profileInfo.innerHTML = `<p>You are not logged in. <a href="login.html">Login here</a></p>`;
            if (logoutBtn) logoutBtn.style.display = "none";
            if (deleteBtn) deleteBtn.style.display = "none";
        } else {
            profileInfo.innerHTML = `
                <p><strong>Username:</strong> ${currentUser.username}</p>
                <p><strong>Email:</strong> ${currentUser.email}</p>
                <p><strong>Plan:</strong> ${currentUser.plan}</p>
                <p><strong>Games Uploaded:</strong> ${currentUser.games.length}</p>
                <p><strong>Total Likes:</strong> ${currentUser.likes}</p>
            `;
        }
    }

    // ✅ Logout
    if (logoutBtn) {
        logoutBtn.addEventListener("click", function () {
            localStorage.removeItem("currentUser");
            alert("Logged out successfully!");
            window.location.href = "index.html";
        });
    }

    // ✅ Delete account
    if (deleteBtn) {
        deleteBtn.addEventListener("click", function () {
            if (!currentUser) return;
            if (confirm("Are you sure you want to delete your account?")) {
                users = users.filter(u => u.username !== currentUser.username);
                localStorage.setItem("users", JSON.stringify(users));
                localStorage.removeItem("currentUser");
                alert("Account deleted successfully.");
                window.location.href = "index.html";
            }
        });
    }
});
