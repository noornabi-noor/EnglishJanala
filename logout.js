document.getElementById("logout").addEventListener("click", function() {
    const nameInput = document.querySelector("input[placeholder='Enter Your Name']");
    const loginId = document.getElementById("loginId");

    document.getElementById("navBar").style.display = "none"; 
    document.getElementById("Learn").style.display = "none";
    document.getElementById("FAQ").style.display = "none";

    const bannerSection = document.querySelector(".banner");
    if (bannerSection) {
        bannerSection.style.display = ""; 
    } 

    nameInput.value = ""; 
    loginId.value = "";  
      
});