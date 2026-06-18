document.addEventListener("DOMContentLoaded", () => {
    const themeToggleBtn = document.querySelector(".btn-theme-toggle");
    const savedTheme = localStorage.getItem("theme") || "light";

    if (savedTheme === "dark") {
        document.body.classList.add("dark");
    } else {
        document.body.classList.remove("dark");
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener("click", () => {
            document.body.classList.toggle("dark");
            localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
        });
    }

    const searchInput = document.querySelector(".search-box input");
    const courseCards = document.querySelectorAll(".course-card");
    const filterButtons = document.querySelectorAll(".filter-btn");
    let activeCategory = "todos";

    const categoryFromUrl = new URLSearchParams(window.location.search).get("categoria");
    if (categoryFromUrl) {
        activeCategory = categoryFromUrl.toLowerCase();
    }

    function applyFilters() {
        const searchTerm = searchInput
            ? searchInput.value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim()
            : "";

        courseCards.forEach((card) => {
            const title = card.querySelector(".course-body h3").textContent
                .toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
            const category = (card.dataset.category || "").toLowerCase();

            const matchesSearch = !searchTerm || title.includes(searchTerm);
            const matchesCategory = activeCategory === "todos" || category === activeCategory;

            card.style.display = matchesSearch && matchesCategory ? "flex" : "none";
        });

        const emptyMsg = document.querySelector(".no-results-msg");
        const visibleCards = [...courseCards].filter((c) => c.style.display !== "none");

        if (emptyMsg) {
            emptyMsg.style.display = visibleCards.length === 0 ? "block" : "none";
        }
    }

    function setActiveFilter(category) {
        activeCategory = category;
        filterButtons.forEach((btn) => {
            btn.classList.toggle("active", btn.dataset.filter === category);
        });
        applyFilters();
    }

    filterButtons.forEach((btn) => {
        if (btn.dataset.filter === activeCategory) {
            btn.classList.add("active");
        } else if (categoryFromUrl) {
            btn.classList.remove("active");
        }

        btn.addEventListener("click", () => {
            setActiveFilter(btn.dataset.filter);
        });
    });

    if (searchInput && courseCards.length > 0) {
        searchInput.addEventListener("input", applyFilters);
    }

    if (categoryFromUrl && filterButtons.length > 0) {
        setActiveFilter(activeCategory);
    }

    const favoriteButtons = document.querySelectorAll(".btn-favorite");
    favoriteButtons.forEach((btn) => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            e.stopPropagation();

            if (typeof isLoggedIn === "function" && isLoggedIn()) {
                btn.classList.toggle("favorited");
                const icon = btn.querySelector("i");
                if (icon) {
                    icon.classList.toggle("fa-regular");
                    icon.classList.toggle("fa-solid");
                }
            } else {
                window.location.href = "cadastro.html?origem=favoritos";
            }
        });
    });
});
