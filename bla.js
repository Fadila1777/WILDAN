        // Navbar mobile toggle
        const menuToggle = document.getElementById("menu-toggle");
        const mobileMenu = document.getElementById("mobile-menu");

        if (menuToggle && mobileMenu) {
        menuToggle.addEventListener("click", () => {
            mobileMenu.classList.toggle("hidden");
        });
        }

        // Back to Top button
        const backToTop = document.getElementById("backToTop");
        window.addEventListener("scroll", () => {
        if (window.scrollY > 300) {
            backToTop.classList.remove("opacity-0", "invisible");
            backToTop.classList.add("opacity-100", "visible");
        } else {
            backToTop.classList.add("opacity-0", "invisible");
            backToTop.classList.remove("opacity-100", "visible");
        }
        });
        if (backToTop) {
        backToTop.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
        }

        // Scroll reveal animation
        document.addEventListener("scroll", function () {
        const reveals = document.querySelectorAll(".reveal, .fade-left, .fade-right");
        const windowHeight = window.innerHeight;

        reveals.forEach((el) => {
            const elementTop = el.getBoundingClientRect().top;
            const elementVisible = 100;

            if (elementTop < windowHeight - elementVisible) {
            el.classList.add("active");
            }
        });
        });
    // 3D tilt effect
    document.querySelectorAll(".tilt").forEach(card => {
    card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * 10;
        const rotateY = ((x - centerX) / centerX) * -10;

        card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "rotateX(0) rotateY(0) scale(1)";
    });
    });

    // Highlight link aktif berdasarkan scroll
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("section[id]");

    // Saat klik, tandai sebagai aktif
    navLinks.forEach(link => {
    link.addEventListener("click", () => {
        navLinks.forEach(l => l.classList.remove("active"));
        link.classList.add("active");
    });
    });

    // Saat scroll, update highlight otomatis
    window.addEventListener("scroll", () => {
    let scrollY = window.pageYOffset;

    sections.forEach(sec => {
        const sectionTop = sec.offsetTop - 120;
        const sectionHeight = sec.offsetHeight;
        const sectionId = sec.getAttribute("id");

        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach(l => l.classList.remove("active"));
        document.querySelector(`.nav-link[href="#${sectionId}"]`)?.classList.add("active");
        }
    });
    });


    // Scroll reveal untuk skills
    document.addEventListener("scroll", function () {
    const reveals = document.querySelectorAll(".reveal");
    const windowHeight = window.innerHeight;

    reveals.forEach((el) => {
        const elementTop = el.getBoundingClientRect().top;
        const elementVisible = 100;

        if (elementTop < windowHeight - elementVisible) {
        el.classList.add("active");
        }
    });
    });

    // Efek tilt di desktop + bounce di mobile
    document.querySelectorAll(".tilt").forEach(card => {
    const canHover = window.matchMedia("(hover: hover)").matches;

    if (canHover) {
        // Desktop → tilt 3D
        card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * 10;
        const rotateY = ((x - centerX) / centerX) * -10;

        card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
        });

        card.addEventListener("mouseleave", () => {
        card.style.transform = "rotateX(0) rotateY(0) scale(1)";
        });
    } else {
        // Mobile → efek bounce saat tap
        card.addEventListener("touchstart", () => {
        card.style.transform = "scale(0.97)";
        });
        card.addEventListener("touchend", () => {
        card.style.transform = "scale(1)";
        });
    }
    });

// Scroll reveal untuk projects
    document.addEventListener("scroll", function () {
    const reveals = document.querySelectorAll(".reveal");
    const windowHeight = window.innerHeight;

    reveals.forEach((el) => {
        const elementTop = el.getBoundingClientRect().top;
        const elementVisible = 100;

        if (elementTop < windowHeight - elementVisible) {
        el.classList.add("active");
        }
    });
    });

    // Efek tilt di desktop + bounce di mobile
    document.querySelectorAll(".tilt").forEach(card => {
    const canHover = window.matchMedia("(hover: hover)").matches;

    if (canHover) {
        // Desktop → tilt 3D
        card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * 10;
        const rotateY = ((x - centerX) / centerX) * -10;

        card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
        });

        card.addEventListener("mouseleave", () => {
        card.style.transform = "rotateX(0) rotateY(0) scale(1)";
        });
    } else {
        // Mobile → efek bounce saat tap
        card.addEventListener("touchstart", () => {
        card.style.transform = "scale(0.97)";
        });
        card.addEventListener("touchend", () => {
        card.style.transform = "scale(1)";
        });
    }
    });

        // Scroll reveal untuk fade-up
    document.addEventListener("scroll", function () {
    const reveals = document.querySelectorAll(".fade-up");
    const windowHeight = window.innerHeight;

    reveals.forEach((el) => {
        const elementTop = el.getBoundingClientRect().top;
        const elementVisible = 100;

        if (elementTop < windowHeight - elementVisible) {
        el.classList.add("active");
        }
    });
    });

        // Footer scroll reveal
    document.addEventListener("scroll", function () {
    const footer = document.querySelector("footer");
    const windowHeight = window.innerHeight;
    const elementTop = footer.getBoundingClientRect().top;
    const elementVisible = 100;

    if (elementTop < windowHeight - elementVisible) {
        footer.classList.add("active");
    }
    });

