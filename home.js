(function () {
    /* ===== Footer year ===== */
    var year = document.getElementById("year");
    if (year) year.textContent = new Date().getFullYear();

    /* ===== Mobile menu ===== */
    var menuToggle = document.getElementById("menu-toggle");
    var siteNav = document.getElementById("site-nav");

    function closeMenu() {
        siteNav.classList.remove("open");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    }

    menuToggle.addEventListener("click", function () {
        var isOpen = siteNav.classList.toggle("open");
        menuToggle.classList.toggle("active", isOpen);
        menuToggle.setAttribute("aria-expanded", isOpen);
    });

    siteNav.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", closeMenu);
    });

    window.addEventListener("resize", function () {
        if (window.innerWidth > 768) closeMenu();
    });

    /* ===== Product filter and search ===== */
    var searchForm = document.getElementById("product-search");
    var searchInput = document.getElementById("search-input");
    var searchStatus = document.getElementById("search-status");
    var cards = document.querySelectorAll(".product-card");
    var pills = document.querySelectorAll(".pill");
    var activeCat = "all";

    function filterProducts() {
        var q = searchInput.value.trim().toLowerCase();
        var shown = 0;
        cards.forEach(function (card) {
            var cat = card.querySelector("span").textContent.trim().toLowerCase();
            var match = (activeCat === "all" || cat === activeCat) && card.textContent.toLowerCase().indexOf(q) !== -1;
            card.hidden = !match;
            if (match) shown++;
        });
        searchStatus.textContent = shown ? (q ? shown + (shown === 1 ? " product found." : " products found.") : "")
            : "No products match. Ask us in the enquiry form.";
    }

    pills.forEach(function (pill) {
        pill.addEventListener("click", function () {
            activeCat = pill.dataset.filter;
            pills.forEach(function (p) { p.setAttribute("aria-pressed", p === pill ? "true" : "false"); });
            filterProducts();
        });
    });
    searchForm.addEventListener("submit", function (e) { e.preventDefault(); filterProducts(); });
    searchInput.addEventListener("input", filterProducts);

    /* ===== Enquiry form ===== */
    var form = document.getElementById("enquiry-form");
    var status = document.getElementById("form-status");
    var message = document.getElementById("message");
    var hints = {
        product: "Tell us what you need to pack, dimensions, quantity and intended use.",
        partnership: "Tell us about your organization, what you supply and the collaboration you propose."
    };

    // buttons with data-type pre-select the enquiry type
    document.querySelectorAll("[data-type]").forEach(function (link) {
        link.addEventListener("click", function () {
            var radio = document.getElementById("type-" + link.dataset.type);
            if (radio) {
                radio.checked = true;
                message.placeholder = hints[radio.value];
            }
        });
    });

    form.addEventListener("change", function (e) {
        if (e.target.name === "enquiry-type") message.placeholder = hints[e.target.value];
    });

    function check(id, text, test) {
        var el = document.getElementById(id);
        var err = document.getElementById(id + "-error");
        var value = el.value.trim();
        var ok = test ? test(value) : value !== "";
        el.setAttribute("aria-invalid", ok ? "false" : "true");
        err.textContent = ok ? "" : text;
        return ok;
    }

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        var results = [
            check("full-name", "Enter your full name."),
            check("email", "Enter an email address we can reply to, like name@example.com.", function (v) {
                return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
            }),
            check("message", "Tell us what you need so we can reply usefully.")
        ];

        if (results.every(Boolean)) {
            status.textContent = "Thank you. This is a design example, so your enquiry was not sent.";
            form.reset();
            message.placeholder = hints.product;
        } else {
            status.textContent = "Please fix the highlighted fields and try again.";
            var first = form.querySelector('[aria-invalid="true"]');
            if (first) first.focus();
        }
    });
})();