document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const price = urlParams.get('price');

    const validPrices = ['5000', '10000', '15000', '20000', '50000', '90000'];

    if (price) {
        document.getElementById('displayAmount').textContent = price;
        document.getElementById('amount').value = price;

        const qrImage = document.getElementById('qrImage');

        if (validPrices.includes(price)) {
            qrImage.src = `/photos/${price}.png`;
        } else {
            qrImage.src = '/photos/default.png';  // fallback
        }

        // Optional: handle image loading error
        qrImage.onerror = () => {
            qrImage.src = '/photos/default.png';
        };
    }

    // Submit handler for payment form
    document.getElementById('paymentForm').addEventListener('submit', async function (e) {
        e.preventDefault();

        const formData = new FormData(this);
        const payment = Object.fromEntries(formData.entries());

        console.log('Submitting payment:', payment);  // Added log here

        try {
            const response = await fetch('/payment', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payment)
            });

            if (response.ok) {
                console.log('Payment saved successfully');
                alert('Payment successful!');
                window.location.href = 'thankyou.html';
            } else {
                const error = await response.text();
                console.error('Payment failed:', error);
                alert('Payment failed.');
            }
        } catch (err) {
            console.error('Error:', err);
            alert('Error saving payment. Please try again.');
        }
    });
});
