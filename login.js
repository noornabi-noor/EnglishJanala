document.getElementById("login").addEventListener("click", function() {
    const nameInput = document.querySelector("input[placeholder='Enter Your Name']").value.trim();
    const loginId = document.getElementById("loginId").value.trim();
    const correctCode = "123456";

    if (nameInput === "") {
        alert("Please enter your name.");
        return;
    }

    if (loginId === "") {
        alert("Please enter the login code.");
        return;
    }

    if (loginId === correctCode) {
        document.getElementById("navBar").style.display = ""; 
        document.getElementById("Learn").style.display = "";
        document.getElementById("FAQ").style.display = "";

        const bannerSection = document.querySelector(".banner");
        bannerSection.style.display = "none";

        document.getElementById("notFound").classList.add("hidden");
        
    } else {
        alert("Incorrect code. Please enter the correct code: 123456");
    }
});
