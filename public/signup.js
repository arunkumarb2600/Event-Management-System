document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector(".form-box"); // Make sure this matches your <form class="form-box">

    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        const username = document.querySelector("#Newusername1").value.trim();
        const password = document.querySelector("#Newpassword1").value.trim();

        // ✅ Frontend validation
        if (!username || !password) {
            alert("Please fill in both username and password.");
            return;
        }

        if (password.length < 6) {
            alert("Password must be at least 6 characters long.");
            return;
        }

        try {
            const response = await fetch('/signup', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ username1: username, password1: password })
            });

            if (response.ok) {
                alert("Signup successful!...");
                window.location.href = '/log'; // ✅ Redirect to log.html
            } else {
                const msg = await response.text();
                alert("Signup failed: " + msg);
            }
        } catch (error) {
            console.error("Signup error:", error);
            alert("Something went wrong during signup.");
        }
    });
});
