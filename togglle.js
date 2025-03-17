function toggleAnswer(button) {
    let answer = button.nextElementSibling; 
    let icon = button.querySelector(".toggle-icon");

    if (answer.classList.contains("hidden")) {
        answer.classList.remove("hidden"); 
        icon.textContent = "−"; 
    } else {
        answer.classList.add("hidden"); 
        icon.textContent = "+"; 
    }
}