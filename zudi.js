document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function() {
        // Mobil qurilmalarda kichik tebranish
        if (navigator.vibrate) {
            navigator.vibrate(50);
        }
        
        // Bosish effekti
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 100);
    });
});

console.log("Zudi Cosmetic sayti tayyor!");