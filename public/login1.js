function login() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    const storedusername = localStorage.getItem('username');
    const storedpassword = localStorage.getItem('password');

    if (username == storedusername && password == storedpassword) {
        alert("You have successfully logged in");
        open("/index")
    }
    else {
        document.getElementById("error").innerHTML = "Invalid username or password";
    }
}
async function login1() {
    const username1 = document.getElementById("username1").value.trim();
    const password1 = document.getElementById("password1").value.trim();

    if (!username1 || !password1) {
        document.getElementById("error1").innerHTML = "Please fill in all fields.";
        return;
    }

    try {
        const response = await fetch('/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ username1, password1 })
        });

        if (response.ok) {
            // ✅ Login successful, redirect to tevents page
            window.location.href = "/tevents";
        } else {
            const errorText = await response.text();
            document.getElementById("error1").innerHTML = errorText;
        }
    } catch (err) {
        console.error("Error during login:", err);
        document.getElementById("error1").innerHTML = "Something went wrong. Please try again.";
    }
}
