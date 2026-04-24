document.addEventListener('DOMContentLoaded', () => {
    // Dynamic Greeting based on time of day
    const greetingEl = document.getElementById('dynamic-greeting');
    const hour = new Date().getHours();
    let greeting = 'Good Evening';

    if (hour < 12) {
        greeting = 'Good Morning';
    } else if (hour < 18) {
        greeting = 'Good Afternoon';
    }

    if (greetingEl) {
        greetingEl.textContent = `${greeting}, Alex!`;
    }

    // Animate circular progress bars
    const animateCircle = (id, percentage) => {
        const circle = document.getElementById(id);
        if (circle) {
            // Circle circumference = 2 * pi * r (r=16, C ~ 100.5)
            const circumference = 100.5;
            const offset = circumference - (percentage / 100) * circumference;
            // Add a slight delay for aesthetic effect
            setTimeout(() => {
                circle.style.strokeDasharray = `${circumference} ${circumference}`;
                circle.style.strokeDashoffset = offset;
            }, 300);
        }
    };

    // Simulate loading user data
    animateCircle('cal-circle', 75); // 75% calories
    animateCircle('pro-circle', 60); // 60% protein
    animateCircle('car-circle', 45); // 45% carbs
    animateCircle('fat-circle', 80); // 80% fat
});
