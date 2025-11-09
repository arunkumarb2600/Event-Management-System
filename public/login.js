document.getElementById('loginForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const formData = new FormData(this);
    const user = Object.fromEntries(formData.entries());
    console.log('User logged in:', user);
    alert('User logged in successfully!');
    // Set user session
    sessionStorage.setItem('user', JSON.stringify(user));
    // Redirect to events page
    window.location.href = 'event.html';
});