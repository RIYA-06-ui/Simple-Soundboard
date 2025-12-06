// 1. Select Elements
const volumeSlider = document.getElementById('volumeSlider');
const buttons = document.querySelectorAll('.sound-btn');

// 2. Loop through each button
buttons.forEach(button => {
    button.addEventListener('click', () => {
        
        // HTML se file ka naam uthao (e.g., "fail.mp3")
        const soundName = button.getAttribute('data-sound');
        
        // Audio Object banao
        const audio = new Audio(soundName);
        
        // Volume set karo slider ke hisaab se
        audio.volume = volumeSlider.value;
        
        // Sound Play karo
        audio.play().catch(error => {
            console.error("Sound Error:", error);
            // Agar file play na ho toh alert dega (testing ke liye)
            alert(`Error: '${soundName}' nahi chala. Check karo file folder mein hai ya nahi.`);
        });

        // 3. Button Animation (Visual Click Effect)
        button.style.transform = "scale(0.9)";
        button.style.borderColor = "#6c5ce7"; // Purple border on click
        
        setTimeout(() => {
            button.style.transform = "scale(1)";
            button.style.borderColor = "#dfe6e9"; // Reset border
        }, 150);
    });
});