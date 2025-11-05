    function showContactInfo() {
        document.getElementById('contactFormCard').classList.remove('active');
        document.getElementById('btnForm').classList.remove('active');
        
        document.getElementById('contactInfo').classList.add('active');
        document.getElementById('btnInfo').classList.add('active');
        
    
        document.querySelector('.toggle-slider').style.transform = 'translateX(0)';
    }

    function showContactForm() {
        document.getElementById('contactInfo').classList.remove('active');
        document.getElementById('btnInfo').classList.remove('active');
        
        document.getElementById('contactFormCard').classList.add('active');
        document.getElementById('btnForm').classList.add('active');

        const slider = document.querySelector('.toggle-slider');
        const btnWidth = document.querySelector('.btn-toggle').offsetWidth;
        slider.style.transform = `translateX(${btnWidth + 5}px)`;
    }

    document.addEventListener('DOMContentLoaded', function() {
        const form = document.getElementById("messageForm");
        const alert = document.getElementById("alert");
        
        if (form) {
            form.addEventListener("submit", function (e) {
                e.preventDefault();
                
                let firstName = document.getElementById("firstName").value;
                let lastName = document.getElementById("lastName").value;
                let email = document.getElementById("email").value;
                let comment = document.getElementById("comment").value;
                
                // Reset alert
                alert.className = "alert";
                
                // Validation
                if (firstName === "" || lastName === "" || email === "" || comment === "") {
                    showAlert("Please fill all the fields!", "alert-danger");
                    return;
                }
                
                if (!/^[a-zA-Z\s]+$/.test(firstName) || !/^[a-zA-Z\s]+$/.test(lastName)) {
                    showAlert("Name should contain only letters!", "alert-danger");
                    return;
                }
                
                // Success
                showAlert("Thank you " + firstName + " " + lastName + "! We'll get back to you soon.", "alert-success");
                
                // Clear form after 2 seconds
                setTimeout(() => {
                    form.reset();
                }, 2000);
            });
        }
        
        function showAlert(message, className) {
            alert.textContent = message;
            alert.className = "alert " + className;
            alert.style.display = "block";
            
            // Auto-hide after 5 seconds
            setTimeout(() => {
                alert.style.display = "none";
            }, 5000);
        }
    });
