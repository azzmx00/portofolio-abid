document.addEventListener("DOMContentLoaded", function () {

    // Navbar berubah warna/bayangan saat halaman discroll
    const navbar = document.querySelector(".navbar");
    if (navbar) {
        window.addEventListener("scroll", function () {
            if (window.scrollY > 20) {
                navbar.classList.add("shadow-lg");
            } else {
                navbar.classList.remove("shadow-lg");
            }
        });
    }

    // Tombol Back to Top
    const backToTop = document.createElement("button");
    backToTop.innerHTML = '<i class="bi bi-arrow-up"></i>';
    backToTop.className = "btn back-to-top";
    backToTop.setAttribute("aria-label", "Kembali ke atas");
    document.body.appendChild(backToTop);

    window.addEventListener("scroll", function () {
        if (window.scrollY > 300) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }
    });

    backToTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Animasi fade-in untuk section saat muncul di layar
    const fadeEls = document.querySelectorAll(".tampilan, .tentang-item, .pengalaman-item, #tentangsaya");
    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("fade-in-visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    fadeEls.forEach(function (el) {
        el.classList.add("fade-in");
        observer.observe(el);
    });

});
