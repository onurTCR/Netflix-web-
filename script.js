// ===== FILMDATA =====
// Vul hier je films in
const movies = [
    {
        id: 1,
        title: "Dark Future",
        image: "images/movie1.jpg",
        video: "videos/trailer1.mp4",
        category: "popular",
        genre: "actie",
        description: "Een held vecht in een duistere toekomst tegen een corrupt regime."
    },
    {
        id: 2,
        title: "City Dreams",
        image: "images/movie2.jpg",
        video: "videos/trailer2.mp4",
        category: "popular",
        genre: "drama",
        description: "Liefde en ambities botsen in een grote stad."
    },
    {
        id: 3,
        title: "Night Hunt",
        image: "images/movie3.jpg",
        video: "",
        category: "action",
        genre: "actie",
        description: "Een team jagers gaat achter een gevaarlijke crimineel aan."
    },
    {
        id: 4,
        title: "Broken Hearts",
        image: "images/movie4.jpg",
        video: "",
        category: "drama",
        genre: "drama",
        description: "Een familie probeert bij elkaar te blijven in moeilijke tijden."
    },
    {
        id: 5,
        title: "Laugh City",
        image: "images/movie5.jpg",
        video: "",
        category: "popular",
        genre: "comedy",
        description: "Komische chaos in een drukke stad."
    }
];

// ===== KAART MAKEN =====
function createMovieCard(movie) {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.id = movie.id;
    card.dataset.genre = movie.genre;
    card.dataset.category = movie.category;

    card.innerHTML = `
        <img src="${movie.image}" alt="${movie.title}" class="card-thumb">
        ${movie.video ? `
        <video class="card-video" muted loop preload="none">
            <source src="${movie.video}" type="video/mp4">
        </video>` : ""}
        <div class="card-info">
            <h3>${movie.title}</h3>
            <p>${movie.description}</p>
        </div>
    `;

    return card;
}

// ===== RIJEN VULLEN =====
function fillRows() {
    const rowPopular = document.getElementById("row-popular");
    const rowAction = document.getElementById("row-action");
    const rowDrama = document.getElementById("row-drama");

    movies.forEach(movie => {
        const card = createMovieCard(movie);
        if (movie.category === "popular" && rowPopular) rowPopular.appendChild(card);

        const card2 = createMovieCard(movie);
        if (movie.category === "action" && rowAction) rowAction.appendChild(card2);

        const card3 = createMovieCard(movie);
        if (movie.category === "drama" && rowDrama) rowDrama.appendChild(card3);
    });
}

// ===== SLIDERS =====
function initSliders() {
    const arrows = document.querySelectorAll(".row-arrow");

    arrows.forEach(arrow => {
        const rowId = arrow.getAttribute("data-row");
        const row = document.getElementById(rowId);
        if (!row) return;

        arrow.addEventListener("click", () => {
            const scrollAmount = 300;
            if (arrow.classList.contains("row-arrow-left")) {
                row.scrollBy({ left: -scrollAmount, behavior: "smooth" });
            } else {
                row.scrollBy({ left: scrollAmount, behavior: "smooth" });
            }
        });
    });

    const rows = document.querySelectorAll(".row");
    rows.forEach(row => {
        row.addEventListener("wheel", (e) => {
            if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
                e.preventDefault();
                row.scrollLeft += e.deltaY;
            }
        }, { passive: false });
    });
}

// ===== HOVER-VIDEO =====
function initHoverVideo() {
    document.addEventListener("mouseover", (e) => {
        const card = e.target.closest(".card");
        if (!card) return;

        const video = card.querySelector(".card-video");
        if (!video) return;

        card.classList.add("hover-video-active");
        video.play().catch(() => {});
    });

    document.addEventListener("mouseout", (e) => {
        const card = e.target.closest(".card");
        if (!card) return;

        const video = card.querySelector(".card-video");
        if (!video) return;

        card.classList.remove("hover-video-active");
        video.pause();
        video.currentTime = 0;
    });
}

// ===== DROPDOWN =====
function initDropdown() {
    const dropdown = document.querySelector(".nav-dropdown");
    if (!dropdown) return;

    const toggle = dropdown.querySelector(".dropdown-toggle");
    const menu = dropdown.querySelector(".dropdown-menu");

    toggle.addEventListener("click", (e) => {
        e.stopPropagation();
        menu.style.display = menu.style.display === "block" ? "none" : "block";
    });

    document.addEventListener("click", () => {
        menu.style.display = "none";
    });

    menu.querySelectorAll("a[data-genre]").forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            const genre = link.getAttribute("data-genre");
            filterByGenre(genre);
        });
    });
}

// ===== GENRE FILTER =====
function filterByGenre(genre) {
    const cards = document.querySelectorAll(".card");
    cards.forEach(card => {
        if (!genre || card.dataset.genre === genre) {
            card.style.display = "";
        } else {
            card.style.display = "none";
        }
    });
}

// ===== HERO INVULLEN OP BASIS VAN EERSTE POPULAIRE FILM =====
function initHero() {
    const heroTitle = document.getElementById("hero-title");
    const heroBadge = document.getElementById("hero-badge");
    const heroDesc = document.getElementById("hero-description");

    const firstPopular = movies.find(m => m.category === "popular");
    if (!firstPopular) return;

    heroTitle.textContent = firstPopular.title;
    heroBadge.textContent = "#1 in " + (firstPopular.genre || "vandaag");
    heroDesc.textContent = firstPopular.description;
}

// ===== ZOEKEN =====
function initSearch() {
    const input = document.getElementById("searchInput");
    if (!input) return;

    input.addEventListener("input", () => {
        const value = input.value.toLowerCase();
        const cards = document.querySelectorAll(".card");
        cards.forEach(card => {
            const title = card.querySelector("h3").textContent.toLowerCase();
            const match = title.includes(value);
            card.style.display = match ? "" : "none";
        });
    });
}

// ===== INIT =====
document.addEventListener("DOMContentLoaded", () => {
    fillRows();
    initSliders();
    initHoverVideo();
    initDropdown();
    initHero();
    initSearch();
});
