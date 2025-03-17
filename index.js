function loadCategories() {
    document.getElementById("loadingSpinner").classList.remove("hidden");

    fetch("https://openapi.programming-hero.com/api/levels/all")
        .then((res) => res.json())
        .then((item) => {
            displayCategories(item.data);

            const selectLesson = document.querySelector(".selectLesson");
            if (selectLesson) {
                selectLesson.style.display = ""; 
            }

            document.getElementById("loadingSpinner").classList.add("hidden");
        });
}

function displayCategories(categories) {
    const categoryContainer = document.getElementById("category-container");
    categoryContainer.innerHTML = ""; 

    for (let cat of categories) {
        const categoryDiv = document.createElement("div");
        categoryDiv.innerHTML = `
            <button class="btn sort border w-auto font-semibold bg-white px-2 py-2 
                border-[rgb(66,42,213)] text-[rgb(66,42,213)] rounded-lg flex 
                justify-center items-center gap-2 hover:bg-[rgb(66,42,213)] hover:text-white group transition duration-300"
                data-level="${cat.level_no}">
                <img src="assets/fa-book-open.png" alt="" class="w-4 h-4 group-hover:brightness-0 group-hover:invert">
                Lesson-${cat.level_no}
            </button>
        `;
        categoryContainer.append(categoryDiv);
    }

    document.querySelectorAll("#category-container button").forEach(button => {
        button.addEventListener("click", function () {
            document.querySelectorAll("#category-container button").forEach(btn => {
                btn.classList.remove("bg-[rgb(66,42,213)]", "text-white");
                btn.classList.add("bg-white", "text-[rgb(66,42,213)]");
            });

            this.classList.add("bg-[rgb(66,42,213)]", "text-white");
            this.classList.remove("bg-white", "text-[rgb(66,42,213)]");

            loadWords(this.getAttribute("data-level"));
        });
    });
}



function loadWords(level) {
    document.getElementById("loadingSpinner").classList.remove("hidden");

    const selectLesson = document.querySelector(".selectLesson");
    if (selectLesson) {
        selectLesson.style.display = "none"; 
    }

    fetch(`https://openapi.programming-hero.com/api/level/${level}`)
        .then((res) => res.json())
        .then((word) => {
            document.getElementById("loadingSpinner").classList.add("hidden");

            const categoryWord = document.getElementById("category-word");
            categoryWord.innerHTML = ""; 

            if (word.status && Array.isArray(word.data) && word.data.length > 0) {
                displayWords(word.data);
            } else {
                displayNoWordsMessage();
                
            }
        })
}


function displayWords(words) {
    const categoryWord = document.getElementById("category-word");
    categoryWord.innerHTML = ""; 

    if (words.length === 0) {
        displayNoWordsMessage();
        
    }

    document.getElementById("notFound").classList.add("hidden");

    words.forEach(word => {
        const categoryDiv = document.createElement("div");
        categoryDiv.classList.add("flex", "flex-col", "justify-center", "items-center", "w-[350px]", "h-[250px]", "bg-[rgb(248,248,248)]", "rounded-lg", "p-4");


        categoryDiv.innerHTML = `
            <p class="font-bold">${word.word}</p>

            <p>Meaning: ${word.meaning ? word.meaning : "অর্থ পাওয়া যায়নি"}</p>

            <p>Pronunciation: ${word.pronunciation}</p>
            <div class="flex justify-between w-64 mt-[55px]">
                <button class="word-btn border border-gray-400 rounded p-2 cursor-pointer hover:bg-gray-200" data-word-id="${word.id}">
                    <i class="fa-solid fa-circle-info"></i>
                </button>
                <button class="word-btn border border-gray-400 rounded p-2 cursor-pointer hover:bg-gray-200">
                    <i class="fa-solid fa-volume-high"></i>
                </button>
            </div>
        `;

        categoryWord.append(categoryDiv);

        const infoButton = categoryDiv.querySelector(".fa-circle-info");
        infoButton.addEventListener("click", () => {
            fetchWordDetails(word.id); 
        });
    });
}


function fetchWordDetails(wordId) {
    fetch(`https://openapi.programming-hero.com/api/word/${wordId}`)  
        .then(response => response.json())
        .then(data => {
            if (data.status) {
                displayWordDetails(data.data); 
                 
            } 
        })
}


function displayWordDetails(wordData) {

    document.getElementById("modalWord").textContent = wordData.word;
    document.getElementById("modalMeaning").innerHTML = `
    <span class="text-lg font-semibold">Meaning: </span> <br> 
    ${wordData.meaning ? wordData.meaning : "অর্থ পাওয়া যায়নি"}
`;

    document.getElementById("modalPronunciation").innerHTML = 
    `( <i class="fa-solid fa-microphone"></i>  :  ${wordData.pronunciation} )`;
    document.getElementById("modalSentence").innerHTML = 
    `<span class="text-lg font-semibold">Example: </span> <br>${wordData.sentence}`;


    const modalSynonyms = document.getElementById("modalSynonyms");
    const synonymsArray = Array.isArray(wordData.synonyms) ? wordData.synonyms : wordData.synonyms.split(',');
    const synonymsHTML = synonymsArray.map(synonym => 
        `<span class="border bg-[rgb(237,247,255)] px-5 py-2 rounded-md inline-block m-1">
            ${synonym.trim()}
        </span>`
    ).join('');
    modalSynonyms.innerHTML = `<span class="text-lg font-semibold">সমার্থক শব্দগুলো </span> <br> ${synonymsHTML}`;

    const modal = document.getElementById("wordDetailsModal");
    modal.style.display = "flex";

    const closeModalButton = document.getElementById("closeModal");
    closeModalButton.addEventListener("click", () => {
        modal.style.display = "none"; 
    });
}


function displayNoWordsMessage() {
    document.getElementById("notFound").classList.remove("hidden");   
}



loadCategories();

loadWords();