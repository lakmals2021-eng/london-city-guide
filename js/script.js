// ---------- Find things on the page ----------
const favButtons = document.querySelectorAll(".card .fav-btn");
const favCount = document.getElementById("fav-count");
const filterButtons = document.querySelectorAll(".filter-btn");
const searchBox = document.getElementById("search-box");
const cards = document.querySelectorAll(".card");
const favouritesList = document.getElementById("favourites-list");
const emptyMessage = document.getElementById("empty-message");

let currentFilter = "all";

// ---------- Favourites saved in the browser (localStorage) ----------
function getFavourites() {
    const saved = localStorage.getItem("favourites");
    if (saved) {
        return JSON.parse(saved);
    }
    return [];
}

function saveFavourites(list) {
    localStorage.setItem("favourites", JSON.stringify(list));
}

function updateCount() {
    if (favCount) {
        favCount.textContent = getFavourites().length;
    }
}

function setButton(button, isFavourite) {
    if (isFavourite) {
        button.classList.add("added");
        button.textContent = "Remove from favourites";
    } else {
        button.classList.remove("added");
        button.textContent = "Add to favourites";
    }
}

// ---------- Add / remove favourites on the Attractions page ----------
favButtons.forEach(function (button) {
    const card = button.closest(".card");
    const name = card.querySelector("h3").textContent;
    const description = card.querySelector("p").textContent;
    const category = card.dataset.category;

    const alreadySaved = getFavourites().some(function (item) {
        return item.name === name;
    });
    setButton(button, alreadySaved);

    button.addEventListener("click", function () {
        let list = getFavourites();
        const exists = list.some(function (item) {
            return item.name === name;
        });

        if (exists) {
            list = list.filter(function (item) {
                return item.name !== name;
            });
        } else {
            list.push({ name: name, description: description, category: category });
        }

        saveFavourites(list);
        setButton(button, !exists);
        updateCount();
    });
});

// ---------- Filter and search ----------
function showCards() {
    const text = searchBox ? searchBox.value.trim().toLowerCase() : "";

    cards.forEach(function (card) {
        const name = card.querySelector("h3").textContent.toLowerCase();
        const matchesFilter = currentFilter === "all" || card.dataset.category === currentFilter;
        const matchesSearch = name.includes(text);

        if (matchesFilter && matchesSearch) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        currentFilter = button.dataset.filter;
        showCards();
    });
});

if (searchBox) {
    searchBox.addEventListener("input", showCards);
}

// ---------- Favourites page ----------
function showFavourites() {
    if (!favouritesList) {
        return;
    }

    const list = getFavourites();
    favouritesList.innerHTML = "";

    if (emptyMessage) {
        emptyMessage.style.display = list.length === 0 ? "block" : "none";
    }

    list.forEach(function (item) {
        const card = document.createElement("article");
        card.className = "card";

        const title = document.createElement("h3");
        title.textContent = item.name;

        const text = document.createElement("p");
        text.textContent = item.description;

        const removeButton = document.createElement("button");
        removeButton.className = "fav-btn";
        removeButton.textContent = "Remove from favourites";

        removeButton.addEventListener("click", function () {
            const updated = getFavourites().filter(function (fav) {
                return fav.name !== item.name;
            });
            saveFavourites(updated);
            updateCount();
            showFavourites();
        });

        card.appendChild(title);
        card.appendChild(text);
        card.appendChild(removeButton);
        favouritesList.appendChild(card);
    });
}

// ---------- Contact form checks ----------
const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        const nameError = document.getElementById("name-error");
        const emailError = document.getElementById("email-error");
        const messageError = document.getElementById("message-error");
        const success = document.getElementById("form-success");

        nameError.textContent = "";
        emailError.textContent = "";
        messageError.textContent = "";
        success.textContent = "";

        let allGood = true;

        if (name === "") {
            nameError.textContent = "Please enter your name.";
            allGood = false;
        }

        if (!email.includes("@") || !email.includes(".")) {
            emailError.textContent = "Please enter a real email address.";
            allGood = false;
        }

        if (message.length < 10) {
            messageError.textContent = "Your message must be at least 10 letters.";
            allGood = false;
        }

        if (allGood) {
            success.textContent = "Thank you! Your message has been sent.";
            contactForm.reset();
        }
    });
}

// ---------- Run when the page opens ----------
updateCount();
showFavourites();


// ---------- Burger menu (phones) ----------
const mainNav = document.querySelector("header nav");

if (mainNav) {
    const burger = document.createElement("button");
    burger.className = "burger";
    burger.textContent = "\u2630 Menu";
    burger.setAttribute("aria-expanded", "false");
    mainNav.before(burger);

    burger.addEventListener("click", function () {
        const isOpen = mainNav.classList.toggle("open");
        burger.setAttribute("aria-expanded", isOpen);
    });
}