// 1. Initialize with your Public Key
(function() {
    // Replace with your actual Public Key from Account > API Keys
    emailjs.init("BEEn4AkDeKDv9XVn-"); 
})();

window.onload = function() {
    const form = document.getElementById('contact-form');
    const btn = document.getElementById('submit-btn');

    if (form) {
        form.addEventListener('submit', function(event) {
            event.preventDefault();

            // Change button state to "Sending"
            btn.innerText = 'Sending...';
            btn.disabled = true;

            // 2. Send the form
            // Replace with your Service ID and Template ID
            const serviceID = 'service_1e3d9bo';
            const templateID = 'template_kqk47r5';

            emailjs.sendForm(serviceID, templateID, this)
                .then(() => {
                    btn.innerText = 'Send Message';
                    btn.disabled = false;
                    alert('Sent Successfully! I will get back to you soon.');
                    form.reset(); // Clears the form inputs
                }, (err) => {
                    btn.innerText = 'Send Message';
                    btn.disabled = false;
                    alert('Send failed. Please check your connection.');
                    console.error("EmailJS Error:", err);
                });
        });
    }
}