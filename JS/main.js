
// register page 
function validatedata() {
    var user = document.getElementById("user").value.trim();
    var email = document.getElementById("email").value.trim();
    var pass = document.getElementById("pass").value;
    var confirm = document.getElementById("confirm").value;
    var result = document.getElementById("result");

    // Clear previous messages
    result.className = "";
    result.innerHTML = "";

    // All fields empty check
    if (user === "" && email === "" && pass === "" && confirm === "") {
        result.innerHTML = "Enter info buddy";
        result.className = "error";
        return false;
    }

    // Name validation (5-15 chars, letters only)
    if (user.length < 5 || user.length > 15 || !/^[a-zA-Z\s]+$/.test(user)) {
        result.innerHTML = "Name: 5-15 letters only amigo";
        result.className = "error";
        return false;
    }

    // Email validation
    if (!email.includes('@') || !email.includes('.') || email.indexOf("@") < 2) {
        result.innerHTML = "Valid email needed @?";
        result.className = "error";
        return false;
    }

    // Password length
    if (pass.length < 8) {
        result.innerHTML = "Password needs 8+ chars";
        result.className = "error";
        return false;
    }

    // Password match
    if (pass !== confirm) {
        result.innerHTML = "Passwords must match buddy";
        result.className = "error";
        return false;
    }

    // Success
    result.innerHTML = "Welcome Elite! Redirecting...";
    result.style.color = "#51cf66";
    result.style.background = "rgba(81, 207, 102, 0.2)";
    
    // Redirect after delay
    setTimeout(() => {
        window.location.href = "homepage.html";
    }, 1500);
    
    return false;
}

// Social login handlers
function socialLogin(provider) {
    const result = document.getElementById("result");
    
    result.innerHTML = `Redirecting to ${provider.toUpperCase()}...`;
    result.style.color = "#51cf66";
    result.style.background = "rgba(81, 207, 102, 0.2)";
    
    // Simulate social login redirect
    setTimeout(() => {
        switch(provider) {
            case 'google':
                window.location.href = "https://accounts.google.com/signin/oauth/oauthchooseaccount?flowName=WebLiteSignIn&flowEntry=ServiceLogin";
                break;
            case 'facebook':
                window.location.href = "https://www.facebook.com/v18.0/dialog/oauth?client_id=YOUR_APP_ID&redirect_uri=YOUR_REDIRECT&scope=email";
                break;
            case 'linkedin':
                window.location.href = "https://www.linkedin.com/oauth/v2/authorization?response_type=code&client_id=YOUR_CLIENT_ID&redirect_uri=YOUR_REDIRECT&scope=r_liteprofile%20r_emailaddress";
                break;
        }
    }, 1000);
}

// Real-time form validation feedback
document.addEventListener('DOMContentLoaded', function() {
    const inputs = document.querySelectorAll('.form-control');
    
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.value.trim() === '') {
                this.style.borderColor = 'rgba(255, 107, 107, 0.5)';
            } else {
                this.style.borderColor = 'rgba(255, 238, 0, 0.5)';
            }
        });
    });
});

// aboutus page 

document.addEventListener('DOMContentLoaded', function() {
    // Staggered animation for cards
    const cards = document.querySelectorAll('.testimonial-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        setTimeout(() => {
            card.style.transition = 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 150);
    });

    // Auto-rotate carousel every 8 seconds
    const carousel = new bootstrap.Carousel(document.getElementById('testimonialCarousel'), {
        interval: 8000,
        wrap: true,
        pause: 'hover'
    });

    // Pause on hover
    const carouselElement = document.getElementById('testimonialCarousel');
    carouselElement.addEventListener('mouseenter', () => carousel.pause());
    carouselElement.addEventListener('mouseleave', () => carousel.cycle());
});


// community page 

function joinPlan(plan) {
    const plans = {
        premium: { name: 'Premium', price: '$99/year' },
        vip: { name: 'VIP', price: '$299/year' },
        platinum: { name: 'Platinum', price: '$999/year' }
    };

    const selectedPlan = plans[plan];
    
    // Create modal-like notification
    const notification = document.createElement('div');
    notification.className = 'join-notification';
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-check-circle"></i>
            <h3>Excellent Choice!</h3>
            <p>You're joining the <strong>${selectedPlan.name}</strong> Circle</p>
            <p class="price">${selectedPlan.price}</p>
            <div class="notification-actions">
                <button onclick="processPayment('${plan}')" class="confirm-btn">Confirm & Pay</button>
                <button onclick="closeNotification()" class="cancel-btn">Cancel</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => notification.classList.add('show'), 100);
}

function processPayment(plan) {
    // Simulate payment processing
    const notification = document.querySelector('.join-notification');
    notification.innerHTML = `
        <div class="notification-content">
            <div class="spinner"></div>
            <h3>Processing Payment...</h3>
            <p>Redirecting to secure checkout</p>
        </div>
    `;
    
    setTimeout(() => {
        alert(`Congratulations! You've joined the ${plan.toUpperCase()} community!`);
        closeNotification();
        // In production: window.location.href = '/checkout?plan=' + plan;
    }, 2000);
}

function closeNotification() {
    const notification = document.querySelector('.join-notification');
    if (notification) {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }
}

// Add hover effects to cards
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.plan-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});
