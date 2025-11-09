document.addEventListener('DOMContentLoaded', function () {
    const urlParams = new URLSearchParams(window.location.search);
    const price = urlParams.get('price'); // Get price from the URL

    if (price) {
        const priceInput = document.getElementById('price');
        if (priceInput) {
            priceInput.value = `₹${price}`;
        }
    }

    // Add event listener to the form
    document.getElementById('registrationForm').addEventListener('submit', async function (e) {
        e.preventDefault();  // Prevent the default form submission

        const formData = new FormData(this);
        const user = Object.fromEntries(formData.entries());

        console.log('User data to be sent:', user);

        // Get the price value from the form (assuming it's from the 'price' field)
        const priceValue = document.getElementById('price').value.replace('₹', '').trim();

        console.log('Price value:', priceValue);

        try {
            const response = await fetch('/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(user)
            });

            if (response.ok) {
                console.log('Event Booked Successfully!');
                alert('Event Booked Successfully!');
                this.reset();  // Reset the form
                
                // Redirect to the payment page with the price parameter in the URL
                window.location.href = `payment.html?price=${encodeURIComponent(priceValue)}`;
            } else {
                const error = await response.text();
                console.error('Registration failed:', error);
                alert('Failed to register user.');
            }
        } catch (error) {
            console.error('Error during registration:', error);
            alert('An error occurred. Please try again.');
        }
    });
});
