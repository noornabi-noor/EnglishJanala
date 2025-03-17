document.addEventListener("DOMContentLoaded", function () {
    document.querySelector('a[href="#FAQ"]').addEventListener("click", function (event) {
        event.preventDefault(); 

        const target = document.querySelector("#FAQ");
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 50, 
                behavior: "smooth"
            });
        }
    });
});


document.addEventListener("DOMContentLoaded", function () {
    document.querySelector('a[href="#Learn"]').addEventListener("click", function (event) {
        event.preventDefault(); 

        const target = document.querySelector("#Learn");
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 50, 
                behavior: "smooth"
            });
        }
    });
});